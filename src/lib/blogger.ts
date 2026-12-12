import { readFileSync, writeFileSync } from "fs";
import path from "path";
import importedPosts from "@/data/blogger-posts.json";
import {
  hasGitHubStorageConfig,
  isVercelServerless,
  readRepoFileFromGitHub,
  writeRepoFileToGitHub,
} from "./github-storage";

export interface ImportedBloggerPost {
  slug: string;
  title: string;
  published: string;
  updated: string;
  labels: string[];
  thumbnail: string;
  excerpt: string;
  originalUrl: string;
  contentHtml: string;
}

const POSTS_FILE_PATH = path.join(process.cwd(), "src", "data", "blogger-posts.json");
const GITHUB_POSTS_PATH = "src/data/blogger-posts.json";

const globalPostsCache = globalThis as unknown as {
  __irfansbePostsCache?: { posts: ImportedBloggerPost[]; timestamp: number };
};

function normalizeThumbnail(url: string): string {
  if (!url) return "https://i.ytimg.com/vi/O3kosX93ODo/hqdefault.jpg";
  if (url.includes("blogger.googleusercontent.com")) {
    return url.replace(/\/s72[^/]*\//i, "/w800/");
  }
  return url;
}

function normalizePostsList(raw: ImportedBloggerPost[]): ImportedBloggerPost[] {
  return raw.map((post) => ({
    ...post,
    thumbnail: normalizeThumbnail(post.thumbnail),
  }));
}

export function getBloggerPosts(): ImportedBloggerPost[] {
  let raw: ImportedBloggerPost[];
  try {
    const fileContent = readFileSync(POSTS_FILE_PATH, "utf8");
    raw = JSON.parse(fileContent) as ImportedBloggerPost[];
  } catch {
    raw = importedPosts as ImportedBloggerPost[];
  }
  return normalizePostsList(raw);
}

export async function getBloggerPostsAsync(): Promise<ImportedBloggerPost[]> {
  if (isVercelServerless() && hasGitHubStorageConfig()) {
    const cached = globalPostsCache.__irfansbePostsCache;
    if (cached && Date.now() - cached.timestamp < 30_000) {
      return normalizePostsList(cached.posts);
    }
    try {
      const { content } = await readRepoFileFromGitHub(GITHUB_POSTS_PATH);
      const parsed = JSON.parse(content) as ImportedBloggerPost[];
      globalPostsCache.__irfansbePostsCache = { posts: parsed, timestamp: Date.now() };
      return normalizePostsList(parsed);
    } catch {
      return getBloggerPosts();
    }
  }
  return getBloggerPosts();
}

export function saveBloggerPosts(posts: ImportedBloggerPost[]): void {
  writeFileSync(POSTS_FILE_PATH, `${JSON.stringify(posts, null, 2)}\n`, "utf8");
}

export async function saveBloggerPostsAsync(
  posts: ImportedBloggerPost[],
  commitMessage = "Update posts via Admin Editor"
): Promise<void> {
  if (isVercelServerless()) {
    if (!hasGitHubStorageConfig()) {
      throw new Error(
        "Saving or updating posts on Vercel requires GITHUB_TOKEN in Vercel Environment Variables (Settings → Environment Variables)."
      );
    }
    const serialized = `${JSON.stringify(posts, null, 2)}\n`;
    await writeRepoFileToGitHub(
      GITHUB_POSTS_PATH,
      Buffer.from(serialized, "utf8"),
      commitMessage
    );
    globalPostsCache.__irfansbePostsCache = { posts, timestamp: Date.now() };
    return;
  }

  saveBloggerPosts(posts);
}

export function slugifyPostTitle(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 90);
}

export function extractExcerptFromHtml(html: string, maxLength = 180): string {
  const text = html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength).trimEnd()}...`;
}

export function extractFirstImageSrc(html: string): string {
  const match = html.match(/<img\b[^>]*\bsrc=["']([^"']+)["']/i);
  return match?.[1]?.trim() || "";
}

export const BLOGGER_POSTS: ImportedBloggerPost[] = getBloggerPosts();

export interface PostDownloadLink {
  label: string;
  href: string;
  badge: string;
}

function inferDownloadMeta(href: string, nearbyText: string): { label: string; badge: string } {
  const ctx = `${nearbyText} ${href}`.toLowerCase();
  if (ctx.includes("lsp")) {
    return { label: "Download AutoLISP (.LSP) Script", badge: "LISP" };
  }
  if (ctx.includes("cad") || ctx.includes("dwg")) {
    return { label: "Download AutoCAD Drawing File", badge: "CAD" };
  }
  if (href.includes("docs.google.com/spreadsheets")) {
    return { label: "Open Google Sheets Template", badge: "SHEET" };
  }
  return { label: "Download Excel Template File", badge: "EXCEL" };
}

/**
 * Extracts legacy Blogger download links and strips repetitive emoji/glossy-icon
 * download & WhatsApp blocks so they can be rendered as clean UI cards.
 */
export function extractPostCtas(rawHtml: string): {
  cleanHtml: string;
  downloads: PostDownloadLink[];
} {
  const downloads: PostDownloadLink[] = [];
  const seenHrefs = new Set<string>();

  // 1. Extract download links wrapped around legacy glossy button images
  const downloadAnchorRegex =
    /<a\b[^>]*href="([^"]+)"[^>]*>\s*<img\b[^>]*src="[^"]*(?:R\.png|WhatsApphhgg\.jpg)[^"]*"[^>]*>\s*<\/a>/gi;

  let cleanHtml = rawHtml.replace(downloadAnchorRegex, (match, href: string, offset: number) => {
    const cleanHref = href.trim();
    const isFileUrl =
      /mega\.nz\/file\//i.test(cleanHref) ||
      /docs\.google\.com\/spreadsheets/i.test(cleanHref) ||
      /drive\.google\.com/i.test(cleanHref) ||
      /mediafire\.com/i.test(cleanHref);

    if (isFileUrl && !seenHrefs.has(cleanHref)) {
      seenHrefs.add(cleanHref);
      const preceding = rawHtml.slice(Math.max(0, offset - 260), offset).replace(/<[^>]+>/g, " ");
      const meta = inferDownloadMeta(cleanHref, preceding);
      downloads.push({
        label: meta.label,
        href: cleanHref,
        badge: meta.badge,
      });
    }
    return "";
  });

  // 2. Remove legacy glossy WhatsApp icon anchors and empty WhatsApp anchors
  cleanHtml = cleanHtml.replace(
    /<a\b[^>]*href="https:\/\/chat\.whatsapp\.com[^"]*"[^>]*>(?:\s*<img\b[^>]*>|\s*<br\s*\/?>|\s|&nbsp;)*<\/a>/gi,
    ""
  );

  // 3. Remove legacy "👇👇👇 Please Click on this link..." / "...join my WhatsApp group" prompt lines
  cleanHtml = cleanHtml.replace(
    /👇+(?:\s|&nbsp;|<[^>]+>)*(?:Please\s+Click\s+on\s+this\s+link[^<\n]*|Download\s+the\s+(?:Excel|CAD|LSP)\s+file\.?|For\s+any\s+questions\s+or\s+problems\s+please[^<\n]*)(?:&nbsp;|\s)*/gi,
    ""
  );
  cleanHtml = cleanHtml.replace(/👇+/g, "");

  // Convert embedded YouTube iframes into direct YouTube links so clicks open in a new tab and count views
  const renderYouTubeCard = (videoId: string) =>
    `<a href="https://www.youtube.com/watch?v=${videoId}" target="_blank" rel="noopener noreferrer" aria-label="Watch video on YouTube" class="group relative my-5 block aspect-video w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-900 !text-white !no-underline shadow-sm dark:border-slate-700"><img loading="lazy" src="https://i.ytimg.com/vi/${videoId}/hqdefault.jpg" alt="YouTube Video Tutorial" class="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]" /><span class="absolute inset-0 bg-slate-950/35 transition group-hover:bg-slate-950/20"></span><span class="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4"><span class="flex h-16 w-16 items-center justify-center rounded-full bg-rose-600 text-white shadow-lg transition group-hover:scale-110 group-hover:bg-rose-500"><svg viewBox="0 0 24 24" class="ml-1 h-7 w-7 fill-current" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span><span class="rounded-full bg-slate-950/85 px-4 py-1.5 text-xs font-semibold text-white">Watch Video on YouTube &rarr;</span></span></a>`;

  cleanHtml = cleanHtml.replace(
    /<div\b[^>]*>\s*<iframe\b[^>]*src="https?:\/\/(?:www\.)?youtube(?:-nocookie)?\.com\/embed\/([a-zA-Z0-9_-]{6,})[^"]*"[^>]*>\s*<\/iframe>\s*<\/div>/gi,
    (_, videoId: string) => renderYouTubeCard(videoId)
  );
  cleanHtml = cleanHtml.replace(
    /<iframe\b[^>]*src="https?:\/\/(?:www\.)?youtube(?:-nocookie)?\.com\/embed\/([a-zA-Z0-9_-]{6,})[^"]*"[^>]*>\s*<\/iframe>/gi,
    (_, videoId: string) => renderYouTubeCard(videoId)
  );

  // 4. Clean up empty wrapper tags & trailing blank breaks left behind
  for (let i = 0; i < 4; i++) {
    cleanHtml = cleanHtml.replace(
      /<(?:div|p|span|b|strong)\b[^>]*>(?:\s|&nbsp;|<br\s*\/?>)*<\/(?:div|p|span|b|strong)>/gi,
      ""
    );
  }
  cleanHtml = cleanHtml.replace(/(?:\s*<br\s*\/?>\s*){3,}/gi, "<br />");
  cleanHtml = cleanHtml.replace(/(?:\s*<br\s*\/?>\s*)+$/gi, "").trim();

  return { cleanHtml, downloads };
}

export function getBloggerPostBySlug(slug: string): ImportedBloggerPost | undefined {
  return getBloggerPosts().find((p) => p.slug === slug);
}

export async function getBloggerPostBySlugAsync(
  slug: string
): Promise<ImportedBloggerPost | undefined> {
  const posts = await getBloggerPostsAsync();
  return posts.find((p) => p.slug === slug);
}

function buildLabelsSummary(posts: ImportedBloggerPost[]): { label: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const post of posts) {
    for (const label of post.labels) {
      counts.set(label, (counts.get(label) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count);
}

export function getAllBloggerLabels(): { label: string; count: number }[] {
  return buildLabelsSummary(getBloggerPosts());
}

export async function getAllBloggerLabelsAsync(): Promise<{ label: string; count: number }[]> {
  return buildLabelsSummary(await getBloggerPostsAsync());
}
