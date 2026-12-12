import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  Download,
  ExternalLink,
  FileCode2,
  FileSpreadsheet,
  Lightbulb,
} from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { TableOfContents, TocItem } from "@/components/TableOfContents";
import { SurveyDataTable } from "@/components/SurveyDataTable";
import { LazyYouTubeEmbed } from "@/components/LazyYouTubeEmbed";
import { FaqAccordion, FaqItem } from "@/components/FaqAccordion";
import { SidebarWidgets } from "@/components/SidebarWidgets";
import { StickySocialShareBar, WhatsAppCommunityBanner } from "@/components/CommunityEngagement";
import { CanalCrossSectionPlotter } from "@/components/CanalCrossSectionPlotter";
import { ArticleComments } from "@/components/ArticleComments";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildGuideMetadata,
  buildHowToSchema,
  buildTechArticleSchema,
  buildVideoObjectSchema,
} from "@/lib/seo";
import { BLOG_ARTICLES } from "@/lib/articles";
import { SITE_CONFIG } from "@/lib/site-config";

const PAGE_PATH = "/guides/canal-cross-section-excel";
const ARTICLE_THUMBNAIL =
  BLOG_ARTICLES.find((article) => article.slug === "canal-cross-section-excel")?.thumbnail ??
  "https://i.ytimg.com/vi/O3kosX93ODo/hqdefault.jpg";

export const metadata = buildGuideMetadata({
  title: "How to Draw a Canal Cross Section in Excel",
  description:
    "Draw canal cross sections in Excel using RD survey RLs, offsets, side slopes & cut-fill formulas. Download the free automated template now.",
  path: PAGE_PATH,
  ogImage: ARTICLE_THUMBNAIL,
  keywords: [
    "canal cross section",
    "how to draw cross section of canal in excel step by step",
    "cross section drawing",
    "irrigation canal design",
    "cut and fill calculation",
    "canal earthwork",
    "survey RL plotting",
    "RD chainage plotting",
    "automatic canal cross section generator template free",
  ],
});

const TOC_ITEMS: TocItem[] = [
  {
    id: "components",
    label: "Understanding Canal Cross Section Components (Bed, Berm, Side Slopes & FSL)",
    level: 2,
  },
  {
    id: "survey-data",
    label: "Required Field Survey Data (Chainage & Reduced Levels Format)",
    level: 2,
  },
  {
    id: "step-by-step-excel",
    label: "Step-by-Step Guide: Drawing Canal Cross Section in Excel",
    level: 2,
  },
  {
    id: "step-1-organize",
    label: "Step 1: Organizing Survey Level Data in Excel Columns",
    level: 3,
  },
  {
    id: "step-2-offsets",
    label: "Step 2: Calculating Offsets from Central Alignment (RD)",
    level: 3,
  },
  {
    id: "step-3-scatter",
    label: "Step 3: Plotting X-Y Scatter Chart for Canal Profile",
    level: 3,
  },
  {
    id: "step-4-earthwork",
    label: "Step 4: Computing Earthwork Cut and Fill Quantities",
    level: 3,
  },
  {
    id: "video-tutorial",
    label: "Watch Full Video Tutorial (Step-by-Step Breakdown)",
    level: 2,
  },
  {
    id: "download-template",
    label: "Download Free Canal Cross-Section Excel Sheet & Automated Tools",
    level: 2,
  },
  {
    id: "faqs",
    label: "Frequently Asked Questions (FAQs)",
    level: 2,
  },
];

const FAQS: FaqItem[] = [
  {
    question: "Why should I use an X-Y Scatter Chart instead of a Line Chart in Excel?",
    answer:
      "A standard Excel Line Chart spaces every survey point equally along the horizontal axis, which distorts side slopes and berm widths. An X-Y Scatter Chart with Straight Lines plots exact horizontal offsets (X) against reduced levels (Y), keeping your 1.5:1 or 1:1 side slopes true to field geometry.",
  },
  {
    question: "How do I represent left and right offsets from the canal centerline?",
    answer:
      "Assign negative values (for example, -8.0, -14.6, -24.8 ft) to all stations on the left bank when looking downstream, 0.0 at the canal centerline, and positive values (+8.0, +14.6, +24.8 ft) to the right bank. Always keep offsets ordered from most negative to most positive so the plotted polyline never crosses back on itself.",
  },
  {
    question: "What side slope ratio is standard for unlined vs. lined irrigation canals?",
    answer:
      "Unlined earthen channels in firm silty clay usually use 1.5:1 (1.5 Horizontal to 1 Vertical) inner side slopes and 1.5:1 or 2:1 outer bank slopes. Brick- or concrete-lined distributaries commonly use steeper 1:1 or 1.25:1 inner slopes depending on soil cohesion.",
  },
  {
    question: "How is canal earthwork cut and fill calculated between two RDs?",
    answer:
      "Compute the net Cut area and Fill area (in sq.ft or sq.m) at each RD cross-section first, then multiply the average area of two consecutive RDs by the reach interval (typically 500 ft or 1,000 ft per RD) using the Average End-Area formula: Volume = ((A1 + A2) / 2) × Distance.",
  },
  {
    question: "Can I transfer my Excel canal coordinates straight into AutoCAD?",
    answer:
      "Yes. Concatenate your X and Y columns in Excel using =B7&\",\"&D7 to generate coordinate pairs, copy the column, run the PLINE command in AutoCAD, and paste into the command prompt—or load our free HCXSEC AutoLISP file included below.",
  },
];

export default function CanalCrossSectionExcelPage() {
  const schemas = [
    buildTechArticleSchema({
      headline: "How to Draw a Canal Cross Section in Excel: Complete Step-by-Step Guide",
      description:
        "Field-tested engineering guide to organizing RD survey RLs, plotting canal cross sections in Excel X-Y scatter charts, and calculating cut and fill earthwork.",
      path: PAGE_PATH,
      datePublished: "2023-06-15T09:00:00+05:00",
      dateModified: "2026-12-03T10:00:00+05:00",
    }),
    buildHowToSchema({
      name: "How to Draw a Canal Cross Section in Excel",
      description:
        "Four-step field workflow to turn canal RD survey levels into an accurate Excel cross-section plot and earthwork quantity sheet.",
      steps: [
        {
          name: "Step 1: Organizing Survey Level Data in Excel Columns",
          text: "Enter point names, signed offsets from centerline, existing NSL reduced levels, and design canal RLs in adjacent Excel columns.",
          url: `${PAGE_PATH}#step-1-organize`,
        },
        {
          name: "Step 2: Calculating Offsets from Central Alignment (RD)",
          text: "Compute inner slope run, berm width, and bank crest offsets symmetrically from half bed width using bed level, FSL, CBL, and side slope ratio.",
          url: `${PAGE_PATH}#step-2-offsets`,
        },
        {
          name: "Step 3: Plotting X-Y Scatter Chart for Canal Profile",
          text: "Insert an Excel Scatter with Straight Lines chart, bind Offset (X) to both NSL (Y1) and Design RL (Y2), and format gridlines and scale.",
          url: `${PAGE_PATH}#step-3-scatter`,
        },
        {
          name: "Step 4: Computing Earthwork Cut and Fill Quantities",
          text: "Separate excavation (Cut) and embankment (Fill) cross-sectional areas and apply the Average End-Area formula across RD intervals.",
          url: `${PAGE_PATH}#step-4-earthwork`,
        },
      ],
    }),
    buildFaqSchema(FAQS),
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Canal Cross Section Guide", path: PAGE_PATH },
    ]),
    buildVideoObjectSchema({
      name: SITE_CONFIG.youtubeVideos.excelGuide.title,
      description: SITE_CONFIG.youtubeVideos.excelGuide.description,
      videoId: SITE_CONFIG.youtubeVideos.excelGuide.id,
      duration: SITE_CONFIG.youtubeVideos.excelGuide.duration,
      uploadDate: SITE_CONFIG.youtubeVideos.excelGuide.uploadDate,
    }),
  ];

  return (
    <>
      <JsonLd data={schemas} />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
          <Link href="/" className="hover:text-sky-700 dark:hover:text-sky-400">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-medium text-slate-800 dark:text-slate-200">
            Canal Cross Section in Excel
          </span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Main Article Column */}
          <article className="min-w-0 lg:col-span-8">
            <header>
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                <span className="rounded-full bg-sky-100 px-3 py-1 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300">
                  Irrigation Engineering
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  RD Survey &amp; Earthwork
                </span>
                <span className="text-slate-500 dark:text-slate-400">
                  Updated Dec 2026 • 9 min read
                </span>
              </div>

              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                How to Draw a Canal Cross Section in Excel: Complete Step-by-Step Guide
              </h1>

              <p className="mt-4 text-base leading-relaxed text-slate-700 dark:text-slate-300 sm:text-lg">
                When you bring a level book back from a distributary survey, you need two things
                fast: an accurate <strong>cross section drawing</strong> showing existing ground
                versus design section, and clean <strong>cut and fill calculation</strong> numbers
                for your estimate. You do not need expensive survey software to do this—Microsoft
                Excel handles every <strong>RD chainage plotting</strong> task cleanly once you set
                up the offsets properly.
              </p>
            </header>

            <StickySocialShareBar
              title="How to Draw a Canal Cross Section in Excel: Step-by-Step Guide"
              path={PAGE_PATH}
            />

            <figure className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-sm dark:border-slate-800">
              <div className="relative aspect-video w-full">
                <Image
                  src={ARTICLE_THUMBNAIL}
                  alt="How to Draw a Canal Cross Section in Excel: Complete Step-by-Step Guide"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                />
              </div>
            </figure>

            <TableOfContents items={TOC_ITEMS} />

            {/* Section 1 */}
            <section id="components" className="mt-8 scroll-mt-24">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                Understanding Canal Cross Section Components (Bed, Berm, Side Slopes &amp; FSL)
              </h2>
              <p className="mt-3 leading-relaxed text-slate-700 dark:text-slate-300">
                Before typing a single reduced level into Excel, make sure every survey point maps
                to the right geometric feature on your <strong>irrigation canal design</strong>{" "}
                template. Mixing up berm edges with bank inner crests is the fastest way to ruin an
                earthwork bill.
              </p>

              <figure className="my-6 overflow-hidden rounded-xl border border-slate-200 bg-white p-2 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <Image
                  src="/images/canal-cross-section-diagram-bed-level-berm-side-slope.webp"
                  alt="canal-cross-section-diagram-bed-level-berm-side-slope.webp"
                  width={1200}
                  height={630}
                  priority
                  className="h-auto w-full rounded-lg"
                />
                <figcaption className="px-3 py-2 text-center text-xs text-slate-600 dark:text-slate-400">
                  Standard trapezoidal canal cross section showing Bed Level, Side Slopes (1.5:1),
                  Berm Width, FSL, CBL, and existing NSL line at RD 12+500.
                </figcaption>
              </figure>

              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
                <li className="flex gap-2.5">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-sky-600" />
                  <span>
                    <strong>Bed Level &amp; Bed Width:</strong> The flat bottom floor of the channel.
                    Bed width stays constant along a reach while <strong>bed level</strong> drops
                    steadily according to the longitudinal bed slope.
                  </span>
                </li>
                <li className="flex gap-2.5">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-sky-600" />
                  <span>
                    <strong>Full Supply Level (FSL):</strong> The design water surface elevation at
                    peak <strong>discharge capacity</strong>. Subtracting Bed Level from FSL gives
                    Full Supply Depth, which controls <strong>hydraulic mean depth</strong> (R = A /
                    P).
                  </span>
                </li>
                <li className="flex gap-2.5">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-sky-600" />
                  <span>
                    <strong>Side Slopes (1.5:1, 1:1):</strong> Expressed as Horizontal : Vertical. A
                    1.5:1 slope moves 1.5 ft outward horizontally for every 1.0 ft of vertical rise.
                  </span>
                </li>
                <li className="flex gap-2.5">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-sky-600" />
                  <span>
                    <strong>Berm Width:</strong> The flat horizontal step between the inner channel
                    edge and the main bank toe. Berms trap silt to stabilize earthen banks and give
                    inspection space.
                  </span>
                </li>
                <li className="flex gap-2.5">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-sky-600" />
                  <span>
                    <strong>Bank Level (CBL/NSL) &amp; Top Width:</strong> Canal Bank Level (CBL)
                    sits above FSL by the required freeboard (typically 1.5 ft to 2.5 ft).{" "}
                    <strong>Top width</strong> carries the inspection path or service road.
                  </span>
                </li>
              </ul>

              <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
                New to irrigation abbreviations? Check our quick reference:{" "}
                <Link href="/glossary" className="font-semibold text-sky-700 underline dark:text-sky-400">
                  Understanding Hydraulic Terms: NSL, FSL, CBL, and RD
                </Link>
                .
              </p>
            </section>

            {/* Section 2 */}
            <section id="survey-data" className="mt-10 scroll-mt-24">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                Required Field Survey Data (Chainage &amp; Reduced Levels Format)
              </h2>
              <p className="mt-3 leading-relaxed text-slate-700 dark:text-slate-300">
                On irrigation projects, <strong>chainage / RD marks</strong> (Reduced Distance) are
                spaced every 1,000 ft (1 RD) or 500 ft (half RD). At each RD, your surveyor takes
                spot levels across the alignment—from the left outer borrow toe, across both banks
                and centerline, out to the right outer toe.
              </p>
              <p className="mt-2.5 leading-relaxed text-slate-700 dark:text-slate-300">
                Inspect the interactive field level book below. Switch between RD 12+000, RD
                12+500, and RD 13+000 or click <strong>Copy for Excel</strong> to paste directly
                into a blank spreadsheet.
              </p>

              <SurveyDataTable />

              <div className="my-5 rounded-xl border-l-4 border-amber-500 bg-amber-50 p-4 dark:bg-amber-950/30">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
                  <div className="text-sm text-amber-950 dark:text-amber-100">
                    <p className="font-bold">Common Field Mistake to Avoid:</p>
                    <p className="mt-1 leading-relaxed">
                      Never enter left-bank and right-bank distances as positive numbers in the same
                      offset column. If both left and right berm edges say &ldquo;14.6&rdquo;,
                      Excel folds the left bank right on top of the right bank. Always keep Left =
                      negative (&minus;) and Right = positive (+).
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 3 */}
            <section id="step-by-step-excel" className="mt-10 scroll-mt-24">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                Step-by-Step Guide: Drawing Canal Cross Section in Excel
              </h2>
              <p className="mt-3 leading-relaxed text-slate-700 dark:text-slate-300">
                Follow these four steps to build a reusable <strong>survey RL plotting</strong>{" "}
                workbook. Once built for one RD, duplicate the tab for every station in your reach.
              </p>

              {/* Step 1 */}
              <div id="step-1-organize" className="mt-6 scroll-mt-24">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  Step 1: Organizing Survey Level Data in Excel Columns
                </h3>
                <p className="mt-2 leading-relaxed text-slate-700 dark:text-slate-300">
                  Keep your input header block at the top of the sheet (Bed Width, Bed Level, FSL,
                  CBL, Inner Slope, Berm Width, Top Width) so formulas stay dynamic. Right below
                  that, create four clean columns:
                </p>
                <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200 bg-slate-900 p-4 font-mono text-xs text-slate-100 dark:border-slate-700">
                  <p className="text-sky-400">{"// Clean Excel Column Layout (Rows 7 to 19)"}</p>
                  <p>Col A: Point Description (Left Outer Toe ... Centerline ... Right Outer Toe)</p>
                  <p>Col B: Offset X (ft)       [Negative on Left, 0 at CL, Positive on Right]</p>
                  <p>Col C: Existing NSL (ft)   [From Field Level Book]</p>
                  <p>Col D: Design RL (ft)      [Calculated from L-Section &amp; Side Slopes]</p>
                  <p>Col E: FSL Line (ft)       [Optional: FSL value only inside water prism]</p>
                </div>
              </div>

              {/* Step 2 */}
              <div id="step-2-offsets" className="mt-7 scroll-mt-24">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  Step 2: Calculating Offsets from Central Alignment (RD)
                </h3>
                <p className="mt-2 leading-relaxed text-slate-700 dark:text-slate-300">
                  Instead of guessing breakpoints on site, compute each design X-offset using
                  simple trigonometry from the centerline (0.0). For our RD 12+500 example (Bed
                  Width = 16 ft, Bed Level = 512.40, FSL = 516.80, CBL = 518.80, Slope = 1.5:1,
                  Berm = 6 ft, Bank Top = 12 ft):
                </p>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  <li>
                    <strong>Bed Corner Offset:</strong>{" "}
                    <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs dark:bg-slate-800">
                      ±(Bed_Width / 2) = ±8.0 ft
                    </code>
                  </li>
                  <li>
                    <strong>Inner Berm Edge (at FSL):</strong>{" "}
                    <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs dark:bg-slate-800">
                      8.0 + (516.80 - 512.40) × 1.5 = ±14.6 ft
                    </code>
                  </li>
                  <li>
                    <strong>Outer Berm Edge / Bank Toe:</strong>{" "}
                    <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs dark:bg-slate-800">
                      14.6 + 6.0 = ±20.6 ft
                    </code>
                  </li>
                  <li>
                    <strong>Bank Inner Crest (at CBL):</strong>{" "}
                    <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs dark:bg-slate-800">
                      20.6 + (518.80 - 516.80) × 1.5 = ±23.6 ft
                    </code>{" "}
                    (or ±24.8 ft with 2:1 freeboard slope)
                  </li>
                  <li>
                    <strong>Bank Outer Crest:</strong>{" "}
                    <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs dark:bg-slate-800">
                      Inner_Crest + 12.0 ft Top Width
                    </code>
                  </li>
                </ul>

                <div className="my-4 rounded-xl border-l-4 border-sky-600 bg-sky-50 p-4 dark:bg-sky-950/30">
                  <div className="flex items-start gap-3">
                    <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-sky-600 dark:text-sky-400" />
                    <p className="text-sm leading-relaxed text-sky-950 dark:text-sky-100">
                      <strong>Field Tip:</strong> When NSL varies unevenly between centerline and
                      toes, interpolate NSL linearly in Excel at every design breakpoint offset so
                      your cut/fill depth calculation matches exact vertices.
                    </p>
                  </div>
                </div>
              </div>

              {/* Step 3 */}
              <div id="step-3-scatter" className="mt-7 scroll-mt-24">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  Step 3: Plotting X-Y Scatter Chart for Canal Profile
                </h3>
                <p className="mt-2 leading-relaxed text-slate-700 dark:text-slate-300">
                  Select columns <strong>B (Offset X)</strong>, <strong>C (Existing NSL)</strong>,
                  and <strong>D (Design RL)</strong> together. Go to{" "}
                  <strong>Insert → Charts → Scatter (X, Y) → Scatter with Straight Lines</strong>.
                </p>
                <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  <li>
                    Right-click the vertical Y-axis and set <strong>Minimum Bounds</strong> just
                    below your lowest Bed Level (e.g., 510.0 ft) instead of 0.0, otherwise your
                    canal looks squashed flat.
                  </li>
                  <li>
                    Format the NSL series as a dashed green line and the Design Profile as a solid
                    dark-blue polyline (2.5 pt weight).
                  </li>
                  <li>
                    Add a third series for <strong>FSL</strong> in light cyan dashed line so
                    reviewers see freeboard clearance at a glance.
                  </li>
                </ol>

                <figure className="my-6 overflow-hidden rounded-xl border border-slate-200 bg-white p-2 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                  <Image
                    src="/images/excel-xy-scatter-canal-profile-preview.webp"
                    alt="Excel X-Y Scatter chart plotting canal cross section offsets against NSL and Design RL"
                    width={1200}
                    height={620}
                    className="h-auto w-full rounded-lg"
                  />
                  <figcaption className="px-3 py-2 text-center text-xs text-slate-600 dark:text-slate-400">
                    Excel X-Y Scatter Plot output showing Offset (X) vs Reduced Level (Y) for RD
                    12+500.
                  </figcaption>
                </figure>
              </div>

              {/* Step 4 */}
              <div id="step-4-earthwork" className="mt-7 scroll-mt-24">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  Step 4: Computing Earthwork Cut and Fill Quantities
                </h3>
                <p className="mt-2 leading-relaxed text-slate-700 dark:text-slate-300">
                  Once your section is plotted, calculate the cross-sectional{" "}
                  <strong>Cut Area</strong> (where Design RL &lt; NSL) and{" "}
                  <strong>Fill Area</strong> (where Design RL &gt; NSL) at each RD using the
                  trapezoidal coordinate area formula or strip method.
                </p>
                <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
                  <p className="font-bold text-sky-700 dark:text-sky-400">
                    Excel Strip Area Formula (Per Segment i between X_i and X_(i+1)):
                  </p>
                  <p className="mt-1">
                    Diff_i = Design_RL_i - NSL_i &nbsp;&nbsp;(Positive = Fill, Negative = Cut)
                  </p>
                  <p>
                    Segment_Area = ((ABS(Diff_i) + ABS(Diff_(i+1))) / 2) * (X_(i+1) - X_i)
                  </p>
                  <p className="mt-2 font-bold text-emerald-700 dark:text-emerald-400">
                    Reach Volume (Average End-Area Method between RD 1 and RD 2):
                  </p>
                  <p>Volume (cu.ft) = ((Area_RD1 + Area_RD2) / 2) * Reach_Length_ft</p>
                </div>

                <p className="mt-4 leading-relaxed text-slate-700 dark:text-slate-300">
                  Test your own numbers right now in the live plotter below before downloading the
                  Excel sheet:
                </p>
                <div className="mt-4">
                  <CanalCrossSectionPlotter />
                </div>
              </div>
            </section>

            {/* Section 4: Video Tutorial */}
            <section id="video-tutorial" className="mt-10 scroll-mt-24">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                Watch Full Video Tutorial (Step-by-Step Breakdown)
              </h2>
              <p className="mt-2 mb-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                Prefer watching a real sheet being built from scratch? Click play below to load the
                YouTube tutorial without slowing down this page.
              </p>
              <LazyYouTubeEmbed
                videoId={SITE_CONFIG.youtubeVideos.excelGuide.id}
                title={SITE_CONFIG.youtubeVideos.excelGuide.title}
              />
            </section>

            {/* Section 5: Download CTA Card */}
            <section id="download-template" className="mt-10 scroll-mt-24">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                Download Free Canal Cross-Section Excel Sheet &amp; Automated Tools
              </h2>
              <div className="mt-4 rounded-2xl border border-sky-200 bg-gradient-to-br from-sky-50 via-white to-emerald-50 p-6 shadow-sm dark:border-sky-900/60 dark:from-sky-950/40 dark:via-slate-900 dark:to-emerald-950/30">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <span className="inline-block rounded-md bg-sky-700 px-2.5 py-0.5 text-xs font-bold uppercase text-white">
                      Verified Field Package
                    </span>
                    <h3 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">
                      HydroCross Canal X-Section &amp; Earthwork Workbook (.XLSX)
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-300">
                      Includes pre-formatted RD_12+500 profile coordinates, live Excel{" "}
                      <code className="font-mono text-xs">Average End-Area</code> formulas, sample
                      CSV, and our AutoCAD <code className="font-mono text-xs">HCXSEC</code> LISP
                      script.
                    </p>
                  </div>
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  <a
                    href="/downloads/HydroCross-Canal-Cross-Section-Template.xlsx"
                    download
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700"
                  >
                    <FileSpreadsheet className="h-4 w-4" />
                    Download .XLSX Sheet
                  </a>
                  <a
                    href="/downloads/HydroCross-Canal-Cross-Section-Sample.csv"
                    download
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-bold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  >
                    <Download className="h-4 w-4 text-sky-600" />
                    Sample Data (.CSV)
                  </a>
                  <a
                    href="/downloads/HydroCross-Draw-Canal-XSection.lsp"
                    download
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-bold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  >
                    <FileCode2 className="h-4 w-4 text-amber-600" />
                    AutoCAD LISP (.LSP)
                  </a>
                </div>
              </div>
            </section>

            {/* Section 6: FAQs */}
            <section id="faqs" className="mt-10 scroll-mt-24">
              <h2 className="mb-4 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                Frequently Asked Questions (FAQs)
              </h2>
              <FaqAccordion items={FAQS} />
            </section>

            {/* Internal & External Authority Links */}
            <section className="mt-10 grid gap-6 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 md:grid-cols-2">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                  Related Field Guides &amp; Tools
                </h3>
                <ul className="mt-3 space-y-2 text-sm">
                  <li>
                    <Link
                      href="/guides/canal-water-discharge-velocity-area"
                      className="font-medium text-sky-700 hover:underline dark:text-sky-400"
                    >
                      → How to Calculate Canal Water Discharge Using Velocity-Area Method
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/tools/lead-rate-schedule-calculator"
                      className="font-medium text-sky-700 hover:underline dark:text-sky-400"
                    >
                      → Automated Lead Rate Schedule Calculator in Excel
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/glossary"
                      className="font-medium text-sky-700 hover:underline dark:text-sky-400"
                    >
                      → Understanding Hydraulic Terms: NSL, FSL, CBL, and RD
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/guides/canal-cross-section-autocad"
                      className="font-medium text-sky-700 hover:underline dark:text-sky-400"
                    >
                      → How to Plot Reduced Level (RL) for Canal Side Slope in AutoCAD
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                  Official Irrigation &amp; Design References
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm">
                  {SITE_CONFIG.externalAuthorityLinks.map((ext) => (
                    <li key={ext.href}>
                      <a
                        href={ext.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-slate-800 hover:text-sky-700 dark:text-slate-200 dark:hover:text-sky-400"
                      >
                        <span>{ext.label}</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                      </a>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{ext.note}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <WhatsAppCommunityBanner />

            <ArticleComments />
          </article>

          {/* Sidebar Column */}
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
