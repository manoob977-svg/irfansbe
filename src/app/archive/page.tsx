import Image from "next/image";
import Link from "next/link";
import { Archive, ArrowRight, Calendar, Tag } from "lucide-react";
import { getAllBloggerLabelsAsync, getBloggerPostsAsync } from "@/lib/blogger";
import { SidebarWidgets } from "@/components/SidebarWidgets";
import { buildGuideMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = buildGuideMetadata({
  title: "Complete Civil & Irrigation Blog Archive (Migrated Posts)",
  description:
    "Browse all engineering articles, canal cross-section tutorials, level book guides, and civil MCQs from Irfan SBE.",
  path: "/archive",
});

export default async function ArchivePage({
  searchParams,
}: {
  searchParams: Promise<{ label?: string }>;
}) {
  const { label } = await searchParams;
  const activeLabel = (label ?? "").trim();
  const labels = await getAllBloggerLabelsAsync();
  const allPosts = await getBloggerPostsAsync();

  const posts = activeLabel
    ? allPosts.filter((p) =>
        p.labels.some((l) => l.toLowerCase() === activeLabel.toLowerCase())
      )
    : allPosts;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2 text-sky-700 dark:text-sky-400">
              <Archive className="h-5 w-5" />
              <span className="text-xs font-bold uppercase tracking-wider">
                Migrated from irfansbe.blogspot.com
              </span>
            </div>
            <h1 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
              {activeLabel
                ? `Archive Label: ${activeLabel} (${posts.length})`
                : `Complete Engineering Blog Archive (${allPosts.length} Posts)`}
            </h1>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Every published post imported cleanly into Next.js. Filter by Blogger label below:
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                href="/archive"
                className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                  !activeLabel
                    ? "bg-sky-700 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                }`}
              >
                All ({allPosts.length})
              </Link>
              {labels.map((item) => (
                <Link
                  key={item.label}
                  href={`/archive?label=${encodeURIComponent(item.label)}`}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                    activeLabel.toLowerCase() === item.label.toLowerCase()
                      ? "bg-sky-700 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                  }`}
                >
                  {item.label} ({item.count})
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-6 space-y-4">
            {posts.map((post) => (
              <article
                key={post.slug}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-sky-300 sm:flex-row dark:border-slate-800 dark:bg-slate-900"
              >
                <Link
                  href={`/posts/${post.slug}`}
                  className="relative aspect-video w-full shrink-0 overflow-hidden bg-slate-900 sm:w-56"
                >
                  <Image
                    src={post.thumbnail}
                    alt={post.title}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 100vw, 224px"
                    className="object-cover transition duration-300 group-hover:scale-105"
                  />
                </Link>
                <div className="min-w-0 flex-1 p-5">
                  <div className="flex flex-wrap items-center gap-2 text-[11px]">
                    {post.labels.map((lbl) => (
                      <span
                        key={lbl}
                        className="inline-flex items-center gap-1 rounded bg-sky-50 px-2 py-0.5 font-bold text-sky-700 dark:bg-sky-950/60 dark:text-sky-300"
                      >
                        <Tag className="h-2.5 w-2.5" />
                        {lbl}
                      </span>
                    ))}
                    <span className="inline-flex items-center gap-1 text-slate-500">
                      <Calendar className="h-3 w-3" />
                      {new Date(post.published).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                  </div>

                  <h2 className="mt-2 text-lg font-bold text-slate-900 group-hover:text-sky-700 dark:text-white dark:group-hover:text-sky-400">
                    <Link href={`/posts/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p className="mt-1 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">
                    {post.excerpt}
                  </p>
                  <Link
                    href={`/posts/${post.slug}`}
                    className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-sky-700 dark:text-sky-400"
                  >
                    Read Full Post <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4">
          <SidebarWidgets currentPath="/archive" />
        </div>
      </div>
    </div>
  );
}
