import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, Layers } from "lucide-react";
import { BLOG_ARTICLES, BlogArticle } from "@/lib/articles";
import { getBloggerPostsAsync } from "@/lib/blogger";
import { CanalCrossSectionPlotter } from "@/components/CanalCrossSectionPlotter";
import { SidebarWidgets } from "@/components/SidebarWidgets";
import { WhatsAppCommunityBanner } from "@/components/CommunityEngagement";

export const dynamic = "force-dynamic";

function CategorySectionHeader({
  title,
  viewAllHref,
}: {
  title: string;
  viewAllHref: string;
}) {
  return (
    <div className="mb-4 flex items-center justify-between border-b-2 border-slate-900 pb-2 dark:border-sky-500">
      <h2 className="inline-flex items-center gap-2 text-lg font-extrabold uppercase tracking-tight text-slate-900 dark:text-white">
        <Layers className="h-4 w-4 text-sky-600 dark:text-sky-400" />
        {title}
      </h2>
      <Link
        href={viewAllHref}
        className="text-xs font-bold uppercase tracking-wider text-sky-700 hover:underline dark:text-sky-400"
      >
        View All →
      </Link>
    </div>
  );
}

function ArticleCard({ article }: { article: BlogArticle }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:border-sky-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
      <Link href={article.href} className="relative block aspect-video overflow-hidden bg-slate-900">
        <Image
          src={article.thumbnail}
          alt={article.shortTitle}
          fill
          sizes="(max-width: 768px) 100vw, 400px"
          className="object-cover transition duration-300 group-hover:scale-[1.03]"
        />
        <span className="absolute left-2.5 top-2.5 rounded bg-sky-700/95 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
          {article.category}
        </span>
      </Link>
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {article.date}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {article.readTime}
            </span>
          </div>
          <h3 className="mt-2 text-base font-bold leading-snug text-slate-900 group-hover:text-sky-700 dark:text-white dark:group-hover:text-sky-400">
            <Link href={article.href}>{article.shortTitle}</Link>
          </h3>
          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            {article.excerpt}
          </p>
        </div>
        <Link
          href={article.href}
          className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-sky-700 dark:text-sky-400"
        >
          Read Full Guide <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}

export default async function HomePage() {
  const leadFeatured = BLOG_ARTICLES[0];
  const sideFeatured = BLOG_ARTICLES.slice(1, 4);
  const latestBlogPosts = (await getBloggerPostsAsync()).slice(0, 4);

  const crossSectionPosts = BLOG_ARTICLES.filter(
    (a) => a.category === "Cross Section" || a.category === "Irrigation Engineering"
  );
  const surveyAndEstimatePosts = BLOG_ARTICLES.filter(
    (a) =>
      a.category === "Level Book" ||
      a.category === "Estimate & BOQ" ||
      a.category === "MCQs" ||
      a.category === "Free Tools"
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      {/* 1. Magazine Hero Featured Mosaic (just like top engineering portals) */}
      <section aria-label="Featured Engineering Guides">
        <div className="grid gap-4 lg:grid-cols-12">
          {/* Primary Hero Story */}
          <Link
            href={leadFeatured.href}
            className="group relative flex min-h-[300px] min-w-0 items-end overflow-hidden rounded-2xl bg-slate-900 lg:col-span-7 lg:min-h-[380px]"
          >
            <Image
              src={leadFeatured.thumbnail}
              alt={leadFeatured.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover transition duration-300 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
            <div className="relative z-10 p-6 text-white">
              <span className="inline-block rounded bg-sky-600 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider">
                {leadFeatured.category}
              </span>
              <h1 className="mt-2.5 text-2xl font-extrabold leading-tight sm:text-3xl">
                {leadFeatured.title}
              </h1>
              <p className="mt-2 line-clamp-2 max-w-xl text-sm text-slate-200">
                {leadFeatured.excerpt}
              </p>
              <div className="mt-3 flex items-center gap-4 text-xs text-slate-300">
                <span>Engr. Irfan</span>
                <span>•</span>
                <span>{leadFeatured.date}</span>
                <span>•</span>
                <span>{leadFeatured.readTime}</span>
              </div>
            </div>
          </Link>

          {/* 3 Side Featured Cards */}
          <div className="grid min-w-0 gap-4 lg:col-span-5">
            {sideFeatured.map((post) => (
              <Link
                key={post.slug}
                href={post.href}
                className="group flex items-center gap-3.5 overflow-hidden rounded-xl border border-slate-200 bg-white p-2.5 shadow-sm transition hover:border-sky-300 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="relative h-24 w-36 shrink-0 overflow-hidden rounded-lg bg-slate-900">
                  <Image
                    src={post.thumbnail}
                    alt={post.shortTitle}
                    fill
                    sizes="160px"
                    className="object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0">
                  <span className="inline-block rounded bg-sky-50 px-2 py-0.5 text-[10px] font-bold uppercase text-sky-700 dark:bg-sky-950/70 dark:text-sky-300">
                    {post.category}
                  </span>
                  <h2 className="mt-1 line-clamp-2 text-sm font-bold leading-snug text-slate-900 group-hover:text-sky-700 dark:text-white dark:group-hover:text-sky-400">
                    {post.shortTitle}
                  </h2>
                  <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                    {post.date} • {post.readTime}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Main 2-Column Blog Layout (8-Col Editorial + 4-Col Sticky Sidebar) */}
      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="min-w-0 space-y-10 lg:col-span-8">
          {/* Category 1: Irrigation & Cross Section */}
          <section>
            <CategorySectionHeader
              title="Irrigation Engineering & Cross Sections"
              viewAllHref="/search?category=Cross+Section"
            />
            <div className="grid gap-5 sm:grid-cols-2">
              {crossSectionPosts.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          </section>

          {/* Category 2: Level Book, Estimate, MCQs & Tools */}
          <section>
            <CategorySectionHeader
              title="Level Book, Estimate BOQ & MCQs"
              viewAllHref="/search"
            />
            <div className="grid gap-5 sm:grid-cols-2">
              {surveyAndEstimatePosts.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          </section>

          {/* Latest Blog Posts (Live from Admin / Archive) */}
          <section>
            <CategorySectionHeader
              title="Latest Blog Posts"
              viewAllHref="/archive"
            />
            <div className="grid gap-5 sm:grid-cols-2">
              {latestBlogPosts.map((post) => (
                <article
                  key={post.slug}
                  className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:border-sky-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
                >
                  <Link
                    href={`/posts/${post.slug}`}
                    className="relative block aspect-video overflow-hidden bg-slate-900"
                  >
                    <Image
                      src={post.thumbnail}
                      alt={post.title}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="object-cover transition duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute left-2.5 top-2.5 rounded bg-sky-700/95 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                      {post.labels[0] ?? "Engineering"}
                    </span>
                  </Link>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                        <Calendar className="h-3 w-3" />
                        <span>
                          {new Date(post.published).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })}
                        </span>
                      </div>
                      <h3 className="mt-2 line-clamp-2 text-base font-bold leading-snug text-slate-900 group-hover:text-sky-700 dark:text-white dark:group-hover:text-sky-400">
                        <Link href={`/posts/${post.slug}`}>{post.title}</Link>
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {post.excerpt}
                      </p>
                    </div>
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
          </section>

          {/* Interactive Tool Block Integrated Cleanly inside Blog */}
          <section>
            <CategorySectionHeader
              title="Interactive Canal Cross-Section Plotter"
              viewAllHref="/tools"
            />
            <CanalCrossSectionPlotter compact />
          </section>

          <WhatsAppCommunityBanner />
        </div>

        {/* Sticky Blog Sidebar */}
        <div className="min-w-0 lg:col-span-4">
          <div className="lg:sticky lg:top-16">
            <SidebarWidgets currentPath="/" />
          </div>
        </div>
      </div>
    </div>
  );
}
