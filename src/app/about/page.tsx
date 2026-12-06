import Image from "next/image";
import Link from "next/link";
import { Award, BookOpen, CheckCircle2, FileSpreadsheet, UserCheck, Youtube } from "lucide-react";
import { SidebarWidgets } from "@/components/SidebarWidgets";
import { WhatsAppCommunityBanner } from "@/components/CommunityEngagement";
import { PageTagsCard } from "@/components/PageTagsCard";
import { buildGuideMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";

const SHORT_TAIL_TAGS = [
  "irfan sbe",
  "irrigation engineering",
  "canal cross section",
  "level book excel",
  "ppsc civil mcqs",
  "study material",
];

const LONG_TAIL_TAGS = [
  "how to draw canal cross section in excel",
  "canal cross section autocad lisp free download",
  "height of instrument method level book excel",
  "outlet discharge apm ofrb pipe scratchley",
  "ppsc sdo and sub engineer exam mcqs",
  "canal earthwork cut and fill estimating guide",
];

export const metadata = buildGuideMetadata({
  title: "About Us — IRFAN SBE Civil & Irrigation Engineering Portal",
  description:
    "About IRFAN SBE by Engr. Irfan: field-tested civil and irrigation guides, automated Excel sheets, AutoCAD LISP tools, and PPSC exam prep.",
  path: "/about",
  keywords: [...SHORT_TAIL_TAGS, ...LONG_TAIL_TAGS],
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-12">
        <article className="lg:col-span-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
            <div className="flex flex-wrap items-center gap-5">
              <Image
                src="/images/author-irfan-sbe.webp"
                alt={SITE_CONFIG.author.name}
                width={88}
                height={88}
                className="h-22 w-22 rounded-full border-2 border-sky-600 object-cover"
              />
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                  About Us — {SITE_CONFIG.name}
                </span>
                <h1 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
                  Civil &amp; Irrigation Engineering Guides
                </h1>
                <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-400">
                  <Award className="h-4 w-4 text-amber-500" />
                  {SITE_CONFIG.author.credentials}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-700 dark:text-slate-300">
              <p>
                Welcome to <strong>{SITE_CONFIG.name}</strong> (Civil &amp; Irrigation Engineering
                Portal) &mdash; your dedicated online resource for practical field guides,
                automated Excel templates, AutoCAD LISP workflows, and PPSC/departmental exam
                preparation.
              </p>
              <p>
                We built this portal to bridge the gap between academic textbook theory and actual
                site operations. On a live canal, earthwork, or building construction site,
                engineers and site staff don&apos;t need complex, confusing formulas &mdash; they
                need accurate, step-by-step methods, reliable calculation tools, and proven
                departmental procedures.
              </p>
            </div>

            <h2 className="mt-8 flex items-center gap-2 text-xl font-bold text-slate-900 dark:text-white">
              <UserCheck className="h-5 w-5 text-sky-600" />
              Meet the Author
            </h2>
            <div className="mt-3 space-y-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
              <p>
                Written and curated by <strong>Engr. Irfan</strong>, every guide on{" "}
                {SITE_CONFIG.name} is backed by years of hands-on experience in canal remodelling,
                hydraulic outlet design, earthwork cut-and-fill estimation, and RD-wise survey
                levelling across main canals, branch canals, distributaries, and minors.
              </p>
              <blockquote className="rounded-xl border-l-4 border-sky-600 bg-sky-50/70 px-5 py-4 text-sm italic leading-relaxed text-slate-800 dark:border-sky-400 dark:bg-sky-950/30 dark:text-slate-200">
                &ldquo;In irrigation and civil engineering, a single incorrect reduced level or
                wrong side-slope calculation on paper leads to costly mistakes on site. Our mission
                is to break down every formula, design chart, and departmental workflow into simple,
                everyday steps you can execute with confidence.&rdquo;
              </blockquote>
            </div>

            <h2 className="mt-8 flex items-center gap-2 text-xl font-bold text-slate-900 dark:text-white">
              <BookOpen className="h-5 w-5 text-sky-600" />
              What You Will Find on {SITE_CONFIG.name}
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
              <li className="flex gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>
                  <strong>Irrigation Engineering &amp; Canal Design:</strong> Step-by-step field
                  tutorials for canal cross-sections, L-sections, H-registers, outlet discharge
                  estimation (PIPE, APM, OFRB, Scratchley), and key hydraulic parameters (NSL, FSL,
                  CBL, Berm, and RD chainage).
                </span>
              </li>
              <li className="flex gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>
                  <strong>Surveying &amp; Earthwork Tools:</strong> Free downloadable Excel level
                  books (HI &amp; Rise/Fall methods), AutoCAD LISP routines (.lsp), and web tools
                  for canal water discharge and borrow-pit lead rate calculations.
                </span>
              </li>
              <li className="flex gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>
                  <strong>Engineering Tips &amp; Cost Estimating:</strong> Practical site estimation
                  guides for brickwork, cement bags, sand, septic tanks, earthwork rate analysis,
                  and building repair BOQs.
                </span>
              </li>
              <li className="flex gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>
                  <strong>Exam Prep &amp; MS Office Tutorials:</strong> Subject-wise MCQs for PPSC
                  SDO and Sub-Engineer exams, field notes, plus quick MS Excel and Word tips
                  tailored specifically for engineering office workflows.
                </span>
              </li>
            </ul>

            <h2 className="mt-8 flex items-center gap-2 text-xl font-bold text-slate-900 dark:text-white">
              <FileSpreadsheet className="h-5 w-5 text-emerald-600" />
              Our Promise to Readers
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              All calculators, Excel templates, and study materials on {SITE_CONFIG.name} are 100%
              free to read and use. Every formula, script, and sheet is thoroughly tested on real
              field survey data before being published, ensuring maximum accuracy for site
              engineers and students alike.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/guides/canal-cross-section-excel"
                className="rounded-xl bg-sky-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-sky-800"
              >
                Start with Canal X-Section Guide
              </Link>
              <Link
                href="/tools"
                className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Open Free Excel &amp; Plotter Tools
              </Link>
              <a
                href={SITE_CONFIG.author.youtubeSubscribe}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-rose-700"
              >
                <Youtube className="h-4 w-4" />
                Visit YouTube Channel
              </a>
            </div>

            <PageTagsCard shortTailTags={SHORT_TAIL_TAGS} longTailTags={LONG_TAIL_TAGS} />
          </div>

          <WhatsAppCommunityBanner />
        </article>

        <div className="lg:col-span-4">
          <SidebarWidgets currentPath="/about" />
        </div>
      </div>
    </div>
  );
}
