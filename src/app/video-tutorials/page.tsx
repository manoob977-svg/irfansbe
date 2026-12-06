import Link from "next/link";
import { Youtube } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { LazyYouTubeEmbed } from "@/components/LazyYouTubeEmbed";
import { WhatsAppCommunityBanner } from "@/components/CommunityEngagement";
import { buildGuideMetadata, buildVideoObjectSchema } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata = buildGuideMetadata({
  title: "YouTube Canal Cross Section & Survey Video Tutorials",
  description:
    "Watch step-by-step civil engineering video tutorials on canal cross section plotting in Excel and AutoCAD, RD level books, and earthwork.",
  path: "/video-tutorials",
});

export default function VideoTutorialsPage() {
  const schemas = [
    buildVideoObjectSchema({
      name: SITE_CONFIG.youtubeVideos.excelGuide.title,
      description: SITE_CONFIG.youtubeVideos.excelGuide.description,
      videoId: SITE_CONFIG.youtubeVideos.excelGuide.id,
      duration: SITE_CONFIG.youtubeVideos.excelGuide.duration,
      uploadDate: SITE_CONFIG.youtubeVideos.excelGuide.uploadDate,
    }),
    buildVideoObjectSchema({
      name: SITE_CONFIG.youtubeVideos.autocadGuide.title,
      description: SITE_CONFIG.youtubeVideos.autocadGuide.description,
      videoId: SITE_CONFIG.youtubeVideos.autocadGuide.id,
      duration: SITE_CONFIG.youtubeVideos.autocadGuide.duration,
      uploadDate: SITE_CONFIG.youtubeVideos.autocadGuide.uploadDate,
    }),
  ];

  return (
    <>
      <JsonLd data={schemas} />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
              <Youtube className="h-3.5 w-3.5" />
              Practical Video Lessons
            </span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Civil &amp; Irrigation Engineering YouTube Tutorials
            </h1>
            <p className="mt-2 text-base text-slate-700 dark:text-slate-300">
              Click any video card to stream directly. Every video pairs with our free downloadable
              Excel sheets and AutoCAD LISP files.
            </p>
          </div>
          <a
            href={SITE_CONFIG.author.youtubeSubscribe}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-rose-700"
          >
            <Youtube className="h-4 w-4" />
            Subscribe to Channel
          </a>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <LazyYouTubeEmbed
              videoId={SITE_CONFIG.youtubeVideos.excelGuide.id}
              title={SITE_CONFIG.youtubeVideos.excelGuide.title}
            />
            <h2 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
              {SITE_CONFIG.youtubeVideos.excelGuide.title}
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              {SITE_CONFIG.youtubeVideos.excelGuide.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold">
              <Link
                href="/guides/canal-cross-section-excel"
                className="text-sky-700 hover:underline dark:text-sky-400"
              >
                Read Companion Excel Guide →
              </Link>
              <a
                href="/downloads/HydroCross-Canal-Cross-Section-Template.xlsx"
                download
                className="text-emerald-700 hover:underline dark:text-emerald-400"
              >
                Download .XLSX Sheet
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <LazyYouTubeEmbed
              videoId={SITE_CONFIG.youtubeVideos.autocadGuide.id}
              title={SITE_CONFIG.youtubeVideos.autocadGuide.title}
            />
            <h2 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
              {SITE_CONFIG.youtubeVideos.autocadGuide.title}
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              {SITE_CONFIG.youtubeVideos.autocadGuide.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold">
              <Link
                href="/guides/canal-cross-section-autocad"
                className="text-sky-700 hover:underline dark:text-sky-400"
              >
                Read AutoCAD &amp; LISP Guide →
              </Link>
              <a
                href="/downloads/HydroCross-Draw-Canal-XSection.lsp"
                download
                className="text-emerald-700 hover:underline dark:text-emerald-400"
              >
                Download HCXSEC .LSP
              </a>
            </div>
          </div>
        </div>

        <WhatsAppCommunityBanner />
      </div>
    </>
  );
}
