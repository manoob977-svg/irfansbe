import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { BLOG_ARTICLES, BLOG_CATEGORIES } from "@/lib/articles";
import { getBloggerPostsAsync } from "@/lib/blogger";
import { SidebarWidgets } from "@/components/SidebarWidgets";
import { buildGuideMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = buildGuideMetadata({
  title: "Search Engineering Guides & Categories",
  description:
    "Browse and search civil & irrigation engineering tutorials, Excel canal cross-section templates, level book sheets, and migrated Blogger posts.",
  path: "/search",
});

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const params = await searchParams;
  const q = (params.q ?? "").trim().toLowerCase();
  const category = (params.category ?? "").trim();

  const coreMatches = BLOG_ARTICLES.filter((article) => {
    const matchesCat = !category || article.category.toLowerCase() === category.toLowerCase();
    const matchesQ =
      !q ||
      article.title.toLowerCase().includes(q) ||
      article.excerpt.toLowerCase().includes(q) ||
      article.category.toLowerCase().includes(q);
    return matchesCat && matchesQ;
  });

  const allBloggerPosts = await getBloggerPostsAsync();
  const archiveMatches = !category
    ? allBloggerPosts.filter(
        (p) =>
          !q ||
          p.title.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q) ||
          p.labels.some((l) => l.toLowerCase().includes(q))
      )
    : [];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h1 className="flex items-center gap-2 text-2xl font-extrabold text-slate-900 dark:text-white">
              <Search className="h-5 w-5 text-sky-600" />
              {category
                ? `Category: ${category}`
                : q
                ? `Search Results for "${params.q}"`
                : "All Civil & Irrigation Engineering Articles"}
            </h1>

            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                href="/search"
                className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                  !category
                    ? "bg-sky-700 text-white"
                    : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                }`}
              >
                All Featured ({BLOG_ARTICLES.length})
              </Link>
              {BLOG_CATEGORIES.map((cat) => (
                <Link
                  key={cat.name}
                  href={`/search?category=${encodeURIComponent(cat.name)}`}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                    category.toLowerCase() === cat.name.toLowerCase()
                      ? "bg-sky-700 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                  }`}
                >
                  {cat.name}
                </Link>
              ))}
              <Link
                href="/archive"
                className="rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950/60 dark:text-emerald-300"
              >
                Full Archive ({allBloggerPosts.length})
              </Link>
            </div>
          </div>

          <div className="mt-6 space-y-5">
            {coreMatches.map((article) => (
              <article
                key={article.slug}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-sky-300 sm:flex-row dark:border-slate-800 dark:bg-slate-900"
              >
                <Link
                  href={article.href}
                  className="relative aspect-video w-full shrink-0 overflow-hidden bg-slate-900 sm:w-64"
                >
                  <Image
                    src={article.thumbnail}
                    alt={article.shortTitle}
                    fill
                    sizes="260px"
                    className="object-cover transition duration-300 group-hover:scale-105"
                  />
                </Link>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <span className="rounded bg-sky-50 px-2 py-0.5 text-[10px] font-bold uppercase text-sky-700 dark:bg-sky-950/70 dark:text-sky-300">
                      {article.category}
                    </span>
                    <h2 className="mt-2 text-lg font-bold text-slate-900 group-hover:text-sky-700 dark:text-white dark:group-hover:text-sky-400">
                      <Link href={article.href}>{article.title}</Link>
                    </h2>
                    <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                      {article.excerpt}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                    <span>
                      {article.date} • {article.readTime}
                    </span>
                    <Link
                      href={article.href}
                      className="inline-flex items-center gap-1 font-bold text-sky-700 dark:text-sky-400"
                    >
                      Read Guide <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}

            {archiveMatches.length > 0 && (
              <div className="pt-4">
                <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                  Migrated Blog Archive Matches ({archiveMatches.length})
                </h2>
                <div className="space-y-3">
                  {archiveMatches.slice(0, 20).map((post) => (
                    <article
                      key={post.slug}
                      className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:border-sky-300 sm:flex-row dark:border-slate-800 dark:bg-slate-900"
                    >
                      <Link
                        href={`/posts/${post.slug}`}
                        className="relative aspect-video w-full shrink-0 overflow-hidden bg-slate-900 sm:w-48"
                      >
                        <Image
                          src={post.thumbnail}
                          alt={post.title}
                          fill
                          unoptimized
                          sizes="192px"
                          className="object-cover transition duration-300 group-hover:scale-105"
                        />
                      </Link>
                      <div className="min-w-0 flex-1 p-4">
                        <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                          {post.labels[0]}
                        </span>
                        <h3 className="mt-1.5 text-base font-bold text-slate-900 group-hover:text-sky-700 dark:text-white dark:group-hover:text-sky-400">
                          <Link href={`/posts/${post.slug}`}>{post.title}</Link>
                        </h3>
                        <p className="mt-1 line-clamp-2 text-xs text-slate-600 dark:text-slate-400">
                          {post.excerpt}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {coreMatches.length === 0 && archiveMatches.length === 0 && (
              <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
                <p className="text-base font-semibold text-slate-800 dark:text-slate-200">
                  No matching guides found.
                </p>
                <Link
                  href="/search"
                  className="mt-3 inline-block text-sm font-bold text-sky-700 underline dark:text-sky-400"
                >
                  View all articles
                </Link>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-4">
          <SidebarWidgets currentPath="/search" />
        </div>
      </div>
    </div>
  );
}
