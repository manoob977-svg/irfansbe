import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";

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
const MAX_VIDEO_BYTES = 50 * 1024 * 1024; // 50MB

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

    const uploadDir = path.join(process.cwd(), "public", subFolder, "uploads");
    await mkdir(uploadDir, { recursive: true });

    const baseName = file.name
      .replace(/\.[^/.]+$/, "")
      .toLowerCase()
      .replace(/[^a-z0-9-_]/g, "-")
      .replace(/-+/g, "-")
      .slice(0, 50);

    const fileName = `${Date.now()}-${baseName || (isVideo ? "video" : "image")}.${ext}`;
    const targetPath = path.join(uploadDir, fileName);

    const arrayBuffer = await file.arrayBuffer();
    await writeFile(targetPath, Buffer.from(arrayBuffer));

    return NextResponse.json(
      { ok: true, kind: isVideo ? "video" : "image", url: `/${subFolder}/uploads/${fileName}` },
      { status: 201 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Upload failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
