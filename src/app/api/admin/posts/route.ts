import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
import {
  extractExcerptFromHtml,
  extractFirstImageSrc,
  getBloggerPostsAsync,
  ImportedBloggerPost,
  saveBloggerPostsAsync,
  slugifyPostTitle,
} from "@/lib/blogger";

export async function GET() {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const posts = (await getBloggerPostsAsync()).map((post) => ({
    slug: post.slug,
    title: post.title,
    published: post.published,
    updated: post.updated,
    labels: post.labels,
    thumbnail: post.thumbnail,
    excerpt: post.excerpt,
  }));

  return NextResponse.json({ posts });
}

interface PublishPostPayload {
  title?: string;
  slug?: string;
  contentHtml?: string;
  labels?: string[] | string;
  excerpt?: string;
  thumbnail?: string;
  published?: string;
}

export async function POST(request: NextRequest) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as PublishPostPayload;
    const title = (body.title ?? "").trim();
    const contentHtml = (body.contentHtml ?? "").trim();

    if (!title) {
      return NextResponse.json({ error: "Post title is required." }, { status: 400 });
    }
    if (!contentHtml || contentHtml === "<br>" || contentHtml === "<p><br></p>") {
      return NextResponse.json({ error: "Post content cannot be empty." }, { status: 400 });
    }

    const posts = await getBloggerPostsAsync();
    const baseSlug = slugifyPostTitle(body.slug?.trim() || title) || `post-${Date.now()}`;
    let finalSlug = baseSlug;
    let counter = 2;
    while (posts.some((p) => p.slug === finalSlug)) {
      finalSlug = `${baseSlug}-${counter}`;
      counter += 1;
    }

    const parsedLabels = Array.isArray(body.labels)
      ? body.labels.map((l) => l.trim()).filter(Boolean)
      : String(body.labels ?? "")
          .split(",")
          .map((l) => l.trim())
          .filter(Boolean);

    const nowIso = new Date().toISOString();
    const publishedIso = body.published ? new Date(body.published).toISOString() : nowIso;
    const excerpt = (body.excerpt ?? "").trim() || extractExcerptFromHtml(contentHtml);
    const thumbnail =
      (body.thumbnail ?? "").trim() ||
      extractFirstImageSrc(contentHtml) ||
      "https://i.ytimg.com/vi/O3kosX93ODo/hqdefault.jpg";

    const newPost: ImportedBloggerPost = {
      slug: finalSlug,
      title,
      published: Number.isNaN(Date.parse(publishedIso)) ? nowIso : publishedIso,
      updated: nowIso,
      labels: parsedLabels.length > 0 ? parsedLabels : ["Irrigation Engineering"],
      thumbnail,
      excerpt,
      originalUrl: "",
      contentHtml,
    };

    const updatedPosts = [newPost, ...posts];
    await saveBloggerPostsAsync(updatedPosts, `Publish post: ${newPost.title}`);

    revalidatePath("/");
    revalidatePath("/archive");
    revalidatePath("/search");
    revalidatePath("/sitemap.xml");
    revalidatePath(`/posts/${newPost.slug}`);

    return NextResponse.json({ ok: true, post: newPost }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to publish post.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
