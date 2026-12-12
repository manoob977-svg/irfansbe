import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { Calendar, ChevronRight, Download, ExternalLink, FileSpreadsheet, Tag } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { SidebarWidgets } from "@/components/SidebarWidgets";
import { StickySocialShareBar, WhatsAppCommunityBanner } from "@/components/CommunityEngagement";
import { ArticleComments } from "@/components/ArticleComments";
import { extractPostCtas, getBloggerPostBySlugAsync } from "@/lib/blogger";
import { buildBreadcrumbSchema, buildGuideMetadata, buildTechArticleSchema } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBloggerPostBySlugAsync(slug);
  if (!post) return {};

  return buildGuideMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/posts/${post.slug}`,
    keywords: post.labels,
    ogImage: post.thumbnail,
  });
}

export default async function ImportedPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === "httpsexplore-top-10-building-materials-construction") {
    permanentRedirect("/posts/explore-top-10-building-materials-construction");
  }
  const post = await getBloggerPostBySlugAsync(slug);
  if (!post) notFound();

  const pagePath = `/posts/${post.slug}`;
  const { cleanHtml, downloads } = extractPostCtas(post.contentHtml);
  const formattedDate = new Date(post.published).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  const schemas = [
    buildTechArticleSchema({
      headline: post.title,
      description: post.excerpt,
      path: pagePath,
      datePublished: post.published,
      dateModified: post.updated,
      image: post.thumbnail,
    }),
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Blog Archive", path: "/archive" },
      { name: post.title, path: pagePath },
    ]),
  ];

  return (
    <>
      <JsonLd data={schemas} />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400"
        >
          <Link href="/" className="hover:text-sky-700 dark:hover:text-sky-400">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/archive" className="hover:text-sky-700 dark:hover:text-sky-400">
            Blog Archive
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="truncate font-medium text-slate-800 dark:text-slate-200">
            {post.title}
          </span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-12">
          <article className="min-w-0 lg:col-span-8">
            <header className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-center gap-2">
                {post.labels.map((label) => (
                  <Link
                    key={label}
                    href={`/archive?label=${encodeURIComponent(label)}`}
                    className="inline-flex items-center gap-1 rounded-full bg-sky-50 px-3 py-1 text-xs font-bold text-sky-700 hover:bg-sky-100 dark:bg-sky-950/60 dark:text-sky-300"
                  >
                    <Tag className="h-3 w-3" />
                    {label}
                  </Link>
                ))}
              </div>

              <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                {post.title}
              </h1>

              <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" />
                  Published {formattedDate}
                </span>
                {post.originalUrl && (
                  <a
                    href={post.originalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sky-700 hover:underline dark:text-sky-400"
                  >
                    Original Blogger Source
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </header>

            <StickySocialShareBar title={post.title} path={pagePath} />

            {/* Clean Sanitized Blogger HTML Content */}
            <div
              className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 text-base leading-relaxed text-slate-800 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 sm:p-8
              [&_h1]:mt-6 [&_h1]:text-2xl [&_h1]:font-extrabold [&_h1]:text-slate-900 dark:[&_h1]:text-white
              [&_h2]:mt-7 [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-slate-900 dark:[&_h2]:text-white
              [&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-slate-900 dark:[&_h3]:text-white
              [&_h4]:mt-5 [&_h4]:mb-2 [&_h4]:text-base [&_h4]:font-bold [&_h4]:text-slate-900 dark:[&_h4]:text-white
              [&_p]:my-3 [&_ul]:my-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:my-3 [&_ol]:list-decimal [&_ol]:pl-6
              [&_li]:my-1.5 [&_a]:font-semibold [&_a]:text-sky-700 [&_a]:underline dark:[&_a]:text-sky-400
              [&_table]:my-5 [&_table]:w-full [&_table]:border-collapse [&_th]:border [&_th]:border-slate-300 [&_th]:bg-slate-100 [&_th]:px-3 [&_th]:py-2 dark:[&_th]:border-slate-700 dark:[&_th]:bg-slate-800
              [&_td]:border [&_td]:border-slate-200 [&_td]:px-3 [&_td]:py-2 dark:[&_td]:border-slate-700"
              dangerouslySetInnerHTML={{ __html: cleanHtml }}
            />

            {downloads.length > 0 && (
              <section
                aria-label="Downloadable Engineering Files"
                className="mt-8 rounded-2xl border border-sky-200 bg-gradient-to-br from-sky-50 via-white to-emerald-50/70 p-6 shadow-sm dark:border-sky-900/50 dark:from-sky-950/40 dark:via-slate-900 dark:to-emerald-950/25"
              >
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-700 text-white shadow-sm">
                      <FileSpreadsheet className="h-5 w-5" />
                    </span>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                        Free Project Resource
                      </span>
                      <h2 className="mt-0.5 text-lg font-extrabold text-slate-900 dark:text-white">
                        Download Practical Sheet &amp; Working Files
                      </h2>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        Ready-to-use template from this tutorial. Click below to open or save the
                        file.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-3">
                  {downloads.map((dl) => (
                    <a
                      key={dl.href}
                      href={dl.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 rounded-xl bg-sky-700 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-sky-800"
                    >
                      <Download className="h-4 w-4" />
                      <span>{dl.label}</span>
                      <span className="rounded bg-white/20 px-1.5 py-0.5 text-[10px] font-extrabold tracking-wide">
                        {dl.badge}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                    </a>
                  ))}
                </div>
              </section>
            )}

            <WhatsAppCommunityBanner />

            <ArticleComments />
          </article>

          <div className="min-w-0 lg:col-span-4">
            <div className="lg:sticky lg:top-20">
              <SidebarWidgets currentPath={pagePath} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
