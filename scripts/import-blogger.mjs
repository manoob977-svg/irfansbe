import fs from "node:fs";
import path from "node:path";

const OUT_PATH = path.join(process.cwd(), "src", "data", "blogger-posts.json");
fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });

function decodeHtmlEntities(str) {
  return str
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ");
}

function sanitizeBloggerHtml(rawHtml) {
  if (!rawHtml) return "";
  let html = rawHtml;

  // Remove scripts, styles, and inline event handlers
  html = html.replace(/<script[\s\S]*?<\/script>/gi, "");
  html = html.replace(/<style[\s\S]*?<\/style>/gi, "");
  html = html.replace(/\son\w+=(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "");

  // Strip messy inline styles, font faces, and legacy attributes so site theme controls readability
  html = html.replace(/\s(?:style|face|color|size|bgcolor|border|cellpadding|cellspacing)=(?:"[^"]*"|'[^']*')/gi, "");

  // Clean empty spans / divs / paragraphs
  html = html.replace(/<span>\s*([\s\S]*?)\s*<\/span>/gi, "$1");
  html = html.replace(/<p>\s*<\/p>/gi, "");

  // Make external links open safely in new tab
  html = html.replace(/<a\s+([^>]*?)href=/gi, (match, attrs) => {
    if (/target=/i.test(attrs)) return match;
    return `<a target="_blank" rel="noopener noreferrer" ${attrs}href=`;
  });

  // Make YouTube embeds direct thumbnail links to YouTube in a new tab
  html = html.replace(
    /<iframe([^>]*?)src="https?:\/\/(?:www\.)?youtube(?:-nocookie)?\.com\/embed\/([a-zA-Z0-9_-]{6,})[^"]*"([^>]*?)><\/iframe>/gi,
    '<a href="https://www.youtube.com/watch?v=$2" target="_blank" rel="noopener noreferrer" class="my-5 block aspect-video w-full overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700"><img loading="lazy" class="h-full w-full object-cover" src="https://i.ytimg.com/vi/$2/hqdefault.jpg" alt="Watch Video on YouTube" /></a>'
  );

  // Clean images
  html = html.replace(/<img([^>]*?)>/gi, '<img loading="lazy" class="my-4 h-auto max-w-full rounded-xl border border-slate-200 dark:border-slate-700"$1>');

  return html.trim();
}

function stripTags(html) {
  return decodeHtmlEntities(html.replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

function slugFromUrl(url, fallbackTitle) {
  if (url) {
    const clean = url.split("?")[0].replace(/\.html$/i, "");
    const seg = clean.split("/").filter(Boolean).pop();
    if (seg) return seg.toLowerCase().replace(/[^a-z0-9-]+/g, "-");
  }
  return fallbackTitle
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function upgradeThumbnail(url) {
  if (!url) return "https://i.ytimg.com/vi/O3kosX93ODo/hqdefault.jpg";
  if (url.includes("img.youtube.com/vi/") || url.includes("i.ytimg.com/vi/")) {
    return url.replace(/\/default\.jpg$/i, "/hqdefault.jpg");
  }
  return url.replace(/\/s72[^/]*\//i, "/w800/");
}

function parseBloggerXml(xmlText) {
  const entries = [...xmlText.matchAll(/<entry>([\s\S]*?)<\/entry>/gi)];
  const posts = [];

  for (const [, block] of entries) {
    const kindMatch = block.match(/term=['"][^'"]*#kind['"]|scheme=['"][^'"]*kind['"][^>]*term=['"][^'"]*#(\w+)['"]/i);
    // Keep only actual blog posts (skip settings/templates/pages if marked as non-post)
    if (block.includes("#template") || block.includes("#settings") || block.includes("#comment")) {
      continue;
    }
    if (!block.includes("#post")) continue;

    const title = decodeHtmlEntities(block.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || "Untitled").trim();
    const published = block.match(/<published>([\s\S]*?)<\/published>/i)?.[1]?.trim() || new Date().toISOString();
    const updated = block.match(/<updated>([\s\S]*?)<\/updated>/i)?.[1]?.trim() || published;
    const rawContent = decodeHtmlEntities(block.match(/<content[^>]*>([\s\S]*?)<\/content>/i)?.[1] || "");
    const altLink =
      block.match(/<link[^>]*rel=['"]alternate['"][^>]*href=['"]([^'"]+)['"]/i)?.[1] ||
      block.match(/<link[^>]*href=['"]([^'"]+)['"][^>]*rel=['"]alternate['"]/i)?.[1] ||
      "";
    const labels = [...block.matchAll(/<category[^>]*scheme=['"]http:\/\/www\.blogger\.com\/atom\/ns#['"][^>]*term=['"]([^'"]+)['"]/gi)].map(
      (m) => decodeHtmlEntities(m[1])
    );

    const imgMatch = rawContent.match(/<img[^>]*src=['"]([^'"]+)['"]/i)?.[1];
    const ytMatch = rawContent.match(/youtube\.com\/embed\/([A-Za-z0-9_-]+)/i)?.[1];
    const thumb = upgradeThumbnail(
      imgMatch || (ytMatch ? `https://i.ytimg.com/vi/${ytMatch}/hqdefault.jpg` : "")
    );

    const cleanHtml = sanitizeBloggerHtml(rawContent);
    const plain = stripTags(cleanHtml);
    if (!plain && !cleanHtml) continue;

    posts.push({
      slug: slugFromUrl(altLink, title),
      title,
      published,
      updated,
      labels: labels.length > 0 ? labels : ["Civil Engineering"],
      thumbnail: thumb,
      excerpt: plain.slice(0, 175) + (plain.length > 175 ? "..." : ""),
      originalUrl: altLink,
      contentHtml: cleanHtml,
    });
  }

  return posts;
}

async function fetchBloggerJsonFeed(feedUrl) {
  const res = await fetch(feedUrl);
  if (!res.ok) {
    throw new Error(`Failed to fetch Blogger feed (${res.status}): ${feedUrl}`);
  }
  const data = await res.json();
  const entries = data.feed?.entry || [];

  return entries.map((e) => {
    const title = (e.title?.$t || "Untitled").trim();
    const published = e.published?.$t || new Date().toISOString();
    const updated = e.updated?.$t || published;
    const rawContent = e.content?.$t || e.summary?.$t || "";
    const altLink = (e.link || []).find((l) => l.rel === "alternate")?.href || "";
    const labels = (e.category || []).map((c) => c.term).filter(Boolean);
    const thumb = upgradeThumbnail(e.media$thumbnail?.url || "");
    const cleanHtml = sanitizeBloggerHtml(rawContent);
    const plain = stripTags(cleanHtml);

    return {
      slug: slugFromUrl(altLink, title),
      title,
      published,
      updated,
      labels: labels.length > 0 ? labels : ["Civil Engineering"],
      thumbnail: thumb,
      excerpt: plain.slice(0, 175) + (plain.length > 175 ? "..." : ""),
      originalUrl: altLink,
      contentHtml: cleanHtml,
    };
  });
}

async function main() {
  const arg = process.argv[2];
  let posts = [];

  if (arg && fs.existsSync(arg)) {
    console.log(`Reading Blogger XML backup from: ${arg}`);
    const xml = fs.readFileSync(arg, "utf8");
    posts = parseBloggerXml(xml);
  } else {
    const feedUrl =
      arg && arg.startsWith("http")
        ? arg
        : "https://irfansbe.blogspot.com/feeds/posts/default?alt=json&max-results=500";
    console.log(`Fetching Blogger public JSON feed: ${feedUrl}`);
    posts = await fetchBloggerJsonFeed(feedUrl);
  }

  // Deduplicate slugs cleanly
  const seen = new Set();
  const uniquePosts = posts.map((p) => {
    let slug = p.slug;
    let n = 2;
    while (seen.has(slug)) {
      slug = `${p.slug}-${n++}`;
    }
    seen.add(slug);
    return { ...p, slug };
  });

  fs.writeFileSync(OUT_PATH, JSON.stringify(uniquePosts, null, 2), "utf8");
  console.log(`Imported ${uniquePosts.length} posts into ${OUT_PATH}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
