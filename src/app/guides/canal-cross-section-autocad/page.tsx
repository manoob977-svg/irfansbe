import Link from "next/link";
import { ChevronRight, Download, FileCode2 } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { LazyYouTubeEmbed } from "@/components/LazyYouTubeEmbed";
import { SidebarWidgets } from "@/components/SidebarWidgets";
import { StickySocialShareBar, WhatsAppCommunityBanner } from "@/components/CommunityEngagement";
import { FaqAccordion, FaqItem } from "@/components/FaqAccordion";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildGuideMetadata,
  buildTechArticleSchema,
  buildVideoObjectSchema,
} from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";

const PAGE_PATH = "/guides/canal-cross-section-autocad";

export const metadata = buildGuideMetadata({
  title: "How to Draw Canal Cross Section in AutoCAD",
  description:
    "Plot reduced levels (RL) & canal side slopes in AutoCAD using offsets, PLINE coordinates & free HCXSEC AutoLISP script. Watch video & download.",
  path: PAGE_PATH,
  keywords: [
    "how to plot reduced level RL for canal side slope in autocad",
    "canal cross section in autocad",
    "autocad lisp canal cross section",
    "irrigation canal drawing",
  ],
});

const FAQS: FaqItem[] = [
  {
    question: "How do I load the HydroCross AutoLISP (.lsp) file in AutoCAD?",
    answer:
      "Type APPLOAD in the AutoCAD command bar, browse to HydroCross-Draw-Canal-XSection.lsp, click Load, and close the dialog. Then type HCXSEC and enter your Bed Width, Bed Level, FSL, CBL, side slope, berm width, and bank top width.",
  },
  {
    question: "Can I plot existing NSL ground lines from Excel into AutoCAD?",
    answer:
      "Yes. In Excel, combine your Offset (X) and NSL (Y) columns using =B7&\",\"&C7. Copy the generated X,Y column, type PLINE in AutoCAD, and paste directly into the command prompt (not the drawing canvas).",
  },
];

export default function CanalCrossSectionAutoCadPage() {
  const schemas = [
    buildTechArticleSchema({
      headline: "How to Draw Canal Cross Section in AutoCAD Using Offsets and Reduced Levels",
      description:
        "Field workflow to plot accurate canal cross sections in AutoCAD using RD offsets, level sheets, and an automated AutoLISP script.",
      path: PAGE_PATH,
      datePublished: "2023-06-10T09:00:00+05:00",
      dateModified: "2026-12-03T10:00:00+05:00",
    }),
    buildFaqSchema(FAQS),
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Canal Cross Section in AutoCAD", path: PAGE_PATH },
    ]),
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
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
          <Link href="/" className="hover:text-sky-700 dark:hover:text-sky-400">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-medium text-slate-800 dark:text-slate-200">
            Canal Cross Section in AutoCAD
          </span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-12">
          <article className="min-w-0 lg:col-span-8">
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              How to Draw a Canal Cross Section in AutoCAD Using Offsets &amp; Reduced Levels
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-700 dark:text-slate-300">
              Excel is unbeatable for fast quantity checks, while AutoCAD gives you crisp
              submission sheets with hatch patterns, datum boxes, and scaled vertical exaggeration.
              Here is the exact field method to turn your{" "}
              <Link
                href="/guides/canal-cross-section-excel"
                className="font-semibold text-sky-700 underline dark:text-sky-400"
              >
                Excel canal cross-section data
              </Link>{" "}
              into CAD drawings in under two minutes.
            </p>

            <StickySocialShareBar
              title="How to Draw Canal Cross Section in AutoCAD"
              path={PAGE_PATH}
            />

            <h2 className="mt-8 text-2xl font-bold text-slate-900 dark:text-white">
              Method 1: Paste Excel Offset,RL Pairs into AutoCAD PLINE
            </h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
              <li>
                Open your survey sheet in Excel and create a helper column with{" "}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs dark:bg-slate-800">
                  =B7&amp;&quot;,&quot;&amp;C7
                </code>{" "}
                for NSL and{" "}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs dark:bg-slate-800">
                  =B7&amp;&quot;,&quot;&amp;D7
                </code>{" "}
                for Design RL.
              </li>
              <li>
                In AutoCAD, set units to Decimal Feet (or Meters) via{" "}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs dark:bg-slate-800">
                  UNITS
                </code>
                .
              </li>
              <li>
                Type <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs dark:bg-slate-800">PLINE</code>,
                press Enter, click inside the command line, and paste your copied Excel coordinate
                pairs.
              </li>
              <li>
                Type <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs dark:bg-slate-800">Z</code>{" "}
                then <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs dark:bg-slate-800">E</code>{" "}
                (Zoom Extents) to bring your canal profile onto the screen.
              </li>
            </ol>

            <h2 className="mt-8 text-2xl font-bold text-slate-900 dark:text-white">
              Method 2: Use the Free HCXSEC AutoLISP Routine
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
              When drafting dozens of RDs for a remodeling estimate, typing every slope breakpoint
              takes too long. Load our lightweight <code className="font-mono text-xs">HCXSEC</code>{" "}
              AutoLISP routine—enter your 7 design parameters once and it draws the complete
              trapezoidal section plus FSL line automatically.
            </p>

            <div className="my-5 flex flex-wrap gap-3">
              <a
                href="/downloads/HydroCross-Draw-Canal-XSection.lsp"
                download
                className="inline-flex items-center gap-2 rounded-xl bg-sky-700 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-sky-800"
              >
                <FileCode2 className="h-4 w-4" />
                Download Free .LSP File
              </a>
              <a
                href="/downloads/HydroCross-Canal-Cross-Section-Template.xlsx"
                download
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                <Download className="h-4 w-4 text-emerald-600" />
                Download Matching .XLSX Sheet
              </a>
            </div>

            <h2 className="mt-8 mb-3 text-2xl font-bold text-slate-900 dark:text-white">
              Watch the AutoCAD Canal Cross-Section Video Tutorial
            </h2>
            <LazyYouTubeEmbed
              videoId={SITE_CONFIG.youtubeVideos.autocadGuide.id}
              title={SITE_CONFIG.youtubeVideos.autocadGuide.title}
            />

            <h2 className="mt-10 mb-4 text-2xl font-bold text-slate-900 dark:text-white">
              AutoCAD Plotting FAQs
            </h2>
            <FaqAccordion items={FAQS} />

            <WhatsAppCommunityBanner />
          </article>

          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-20">
              <SidebarWidgets currentPath={PAGE_PATH} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
