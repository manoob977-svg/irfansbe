import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
import {
  extractExcerptFromHtml,
  extractFirstImageSrc,
  getBloggerPostsAsync,
  saveBloggerPostsAsync,
} from "@/lib/blogger";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { slug } = await context.params;
  const post = (await getBloggerPostsAsync()).find((p) => p.slug === slug);
  if (!post) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }

  return NextResponse.json({ post });
}

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { slug } = await context.params;
    const body = (await request.json()) as {
      title?: string;
      contentHtml?: string;
      labels?: string[] | string;
      excerpt?: string;
      thumbnail?: string;
      published?: string;
    };

    const posts = await getBloggerPostsAsync();
    const idx = posts.findIndex((p) => p.slug === slug);
    if (idx === -1) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }

    const existing = posts[idx];
    const title = (body.title ?? existing.title).trim();
    const contentHtml = (body.contentHtml ?? existing.contentHtml).trim();
    if (!title || !contentHtml) {
      return NextResponse.json(
        { error: "Title and content are required." },
        { status: 400 }
      );
    }

    const parsedLabels =
      body.labels !== undefined
        ? Array.isArray(body.labels)
          ? body.labels.map((l) => l.trim()).filter(Boolean)
          : String(body.labels)
              .split(",")
              .map((l) => l.trim())
              .filter(Boolean)
        : existing.labels;

    const updatedPost = {
      ...existing,
      title,
      contentHtml,
      labels: parsedLabels.length > 0 ? parsedLabels : existing.labels,
      excerpt:
        body.excerpt !== undefined
          ? body.excerpt.trim() || extractExcerptFromHtml(contentHtml)
          : existing.excerpt,
      thumbnail:
        body.thumbnail !== undefined
          ? body.thumbnail.trim() || extractFirstImageSrc(contentHtml) || existing.thumbnail
          : existing.thumbnail,
      published: body.published
        ? new Date(body.published).toISOString()
        : existing.published,
      updated: new Date().toISOString(),
    };

    posts[idx] = updatedPost;
    await saveBloggerPostsAsync(posts, `Update post: ${updatedPost.title}`);

    revalidatePath("/");
    revalidatePath("/archive");
    revalidatePath("/search");
    revalidatePath("/sitemap.xml");
    revalidatePath(`/posts/${slug}`);

    return NextResponse.json({ ok: true, post: updatedPost });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to update post.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { slug } = await context.params;
    const posts = await getBloggerPostsAsync();
    const nextPosts = posts.filter((p) => p.slug !== slug);
    if (nextPosts.length === posts.length) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }

    await saveBloggerPostsAsync(nextPosts, `Delete post: ${slug}`);

    revalidatePath("/");
    revalidatePath("/archive");
    revalidatePath("/search");
    revalidatePath("/sitemap.xml");
    revalidatePath(`/posts/${slug}`);

    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to delete post.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
