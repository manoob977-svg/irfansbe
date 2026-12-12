import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
import {
  hasGitHubStorageConfig,
  isVercelServerless,
  writeRepoFileToGitHub,
} from "@/lib/github-storage";

const IMAGE_TYPES = new Map<string, string>([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
  ["image/gif", "gif"],
]);

const VIDEO_TYPES = new Map<string, string>([
  ["video/mp4", "mp4"],
  ["video/webm", "webm"],
  ["video/quicktime", "mov"],
]);

const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5MB
const MAX_INLINE_IMAGE_BYTES = 2 * 1024 * 1024; // 2MB inline base64 fallback on read-only hosts
const MAX_VIDEO_BYTES = 50 * 1024 * 1024; // 50MB

function isReadOnlyFsError(err: unknown): boolean {
  const code = (err as NodeJS.ErrnoException | undefined)?.code;
  return code === "ENOENT" || code === "EROFS" || code === "EACCES" || code === "EPERM";
}

export async function POST(request: NextRequest) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file provided." }, { status: 400 });
    }

    const imageExt = IMAGE_TYPES.get(file.type);
    const videoExt = VIDEO_TYPES.get(file.type);

    if (!imageExt && !videoExt) {
      return NextResponse.json(
        { error: "Only JPG, PNG, WebP, GIF images or MP4, WebM, MOV videos are allowed." },
        { status: 400 }
      );
    }

    if (imageExt && file.size > MAX_IMAGE_BYTES) {
      return NextResponse.json(
        { error: "Image size must be 5MB or smaller." },
        { status: 400 }
      );
    }

    if (videoExt && file.size > MAX_VIDEO_BYTES) {
      return NextResponse.json(
        { error: "Video size must be 50MB or smaller." },
        { status: 400 }
      );
    }

    const isVideo = Boolean(videoExt);
    const ext = (imageExt || videoExt) as string;
    const subFolder = isVideo ? "videos" : "images";

    const baseName = file.name
      .replace(/\.[^/.]+$/, "")
      .toLowerCase()
      .replace(/[^a-z0-9-_]/g, "-")
      .replace(/-+/g, "-")
      .slice(0, 50);

    const fileName = `${Date.now()}-${baseName || (isVideo ? "video" : "image")}.${ext}`;
    const buffer = Buffer.from(await file.arrayBuffer());

    // 1. On Vercel with GITHUB_TOKEN configured, store media directly in GitHub repo
    if (isVercelServerless() && hasGitHubStorageConfig()) {
      const repoPath = `public/${subFolder}/uploads/${fileName}`;
      const { rawUrl } = await writeRepoFileToGitHub(
        repoPath,
        buffer,
        `Upload ${isVideo ? "video" : "image"} via Admin Editor: ${fileName}`
      );
      return NextResponse.json(
        { ok: true, kind: isVideo ? "video" : "image", url: rawUrl },
        { status: 201 }
      );
    }

    // 2. Local filesystem write (works in local dev & self-hosted Node)
    if (!isVercelServerless()) {
      try {
        const uploadDir = path.join(process.cwd(), "public", subFolder, "uploads");
        await mkdir(uploadDir, { recursive: true });
        await writeFile(path.join(uploadDir, fileName), buffer);

        return NextResponse.json(
          { ok: true, kind: isVideo ? "video" : "image", url: `/${subFolder}/uploads/${fileName}` },
          { status: 201 }
        );
      } catch (fsErr) {
        if (!isReadOnlyFsError(fsErr)) {
          throw fsErr;
        }
      }
    }

    // 3. Read-only Vercel fallback without GITHUB_TOKEN: embed images <= 2MB as data URLs
    if (!isVideo) {
      if (file.size > MAX_INLINE_IMAGE_BYTES) {
        return NextResponse.json(
          {
            error:
              "Image exceeds 2MB limit for direct upload on Vercel. Compress it under 2MB, paste an image URL, or add GITHUB_TOKEN in Vercel Environment Variables.",
          },
          { status: 400 }
        );
      }
      const dataUrl = `data:${file.type};base64,${buffer.toString("base64")}`;
      return NextResponse.json(
        { ok: true, kind: "image", url: dataUrl },
        { status: 201 }
      );
    }

    return NextResponse.json(
      {
        error:
          "Video file uploads on Vercel require GITHUB_TOKEN in Vercel Environment Variables, or embed a YouTube video link instead.",
      },
      { status: 400 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Upload failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
