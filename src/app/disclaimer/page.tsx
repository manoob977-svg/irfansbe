import Link from "next/link";
import { AlertTriangle, ShieldCheck } from "lucide-react";
import { PageTagsCard } from "@/components/PageTagsCard";
import { SidebarWidgets } from "@/components/SidebarWidgets";
import { buildGuideMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";

const SHORT_TAIL_TAGS = [
  "irfan sbe disclaimer",
  "canal design guide",
  "earthwork verification",
  "level book accuracy",
  "irrigation standards",
  "autocad lisp notice",
];

const LONG_TAIL_TAGS = [
  "canal cross section calculation verification disclaimer",
  "irrigation earthwork quantity check before billing",
  "free civil engineering excel template usage terms",
  "punjab irrigation department canal design reference",
  "civil engineering educational blog disclaimer",
  "reduced level and freeboard field check guide",
];

export const metadata = buildGuideMetadata({
  title: "Disclaimer — IRFAN SBE Engineering Guides & Excel Tools",
  description:
    "Read the engineering and educational disclaimer for IRFAN SBE canal cross-section templates, AutoCAD LISP tools, calculators, and civil study notes.",
  path: "/disclaimer",
  keywords: [...SHORT_TAIL_TAGS, ...LONG_TAIL_TAGS],
});

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-12">
        <article className="lg:col-span-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
            <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
              <AlertTriangle className="h-5 w-5" />
              <span className="text-xs font-bold uppercase tracking-wider">
                Important Engineering Notice
              </span>
            </div>
            <h1 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
              Disclaimer for {SITE_CONFIG.name}
            </h1>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              Last updated: December 2026
            </p>

            <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              <section>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  1. Educational &amp; General Reference Purpose
                </h2>
                <p className="mt-2">
                  All information on <strong>{SITE_CONFIG.name}</strong> ({SITE_CONFIG.url})—
                  including canal cross-section tutorials, Excel sheets (.xlsx), AutoCAD LISP
                  scripts (.lsp), surveying level book guides, MCQs, MS Office tutorials, and
                  interactive calculators—is published in good faith for educational learning and
                  general engineering reference only. While we check our examples carefully,{" "}
                  {SITE_CONFIG.name} makes no warranties about completeness or suitability for every
                  specific site condition.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  2. Verify Before Site Work or Contractor Billing
                </h2>
                <p className="mt-2">
                  Real-world canal dimensions, bed levels (CBL), full supply levels (FSL), berm
                  widths, freeboard, side slopes, outlet designs (APM, OFRB, Pipe), and earthwork
                  quantities depend on approved Longitudinal Sections (L-Sections), soil test
                  reports, and official provincial irrigation manuals. Before starting excavation,
                  remodeling, or preparing contractor measurement bills, always verify Reduced Levels
                  (RL) and quantities against sanctioned drawings and a licensed civil
                  engineer&apos;s review.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  3. Use of Spreadsheets, Scripts &amp; Calculators
                </h2>
                <p className="mt-2">
                  Any action you take based on the tutorials, calculators, or downloadable files on{" "}
                  {SITE_CONFIG.name} is strictly at your own discretion. {SITE_CONFIG.name} and its
                  author are not liable for any project losses, calculation mistakes, or site
                  damages resulting from edited formulas, wrong field inputs, or unverified results.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  4. External Links Disclaimer
                </h2>
                <p className="mt-2">
                  From our pages, you may visit external websites such as government irrigation
                  portals, YouTube tutorials, and our civil engineers WhatsApp community. We aim to
                  link only to useful and ethical engineering resources, but we have no control over
                  the content or future changes on those external websites, and a link does not
                  imply endorsement of all content hosted there.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  5. Consent &amp; Updates
                </h2>
                <p className="mt-2">
                  By using {SITE_CONFIG.name}, you agree to this disclaimer and its terms. Whenever
                  we update or revise this document, those changes will be posted clearly on this
                  page. If you have any questions about our disclaimer or spot an error in any
                  guide, please email{" "}
                  <a
                    href={`mailto:${SITE_CONFIG.author.email}`}
                    className="font-semibold text-sky-700 underline dark:text-sky-400"
                  >
                    {SITE_CONFIG.author.email}
                  </a>{" "}
                  or reach us on our{" "}
                  <Link
                    href="/contact"
                    className="font-semibold text-sky-700 underline dark:text-sky-400"
                  >
                    Contact page
                  </Link>
                  .
                </p>
              </section>
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-xl border border-sky-200 bg-sky-50/70 p-4 text-xs text-slate-700 dark:border-sky-900/50 dark:bg-sky-950/30 dark:text-slate-300">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-sky-700 dark:text-sky-400" />
              <span>
                Field Reminder: Always run the standard arithmetic check (
                <strong>&Sigma;BS &minus; &Sigma;FS = Last RL &minus; First RL</strong>) on your
                level book before plotting any canal cross-section.
              </span>
            </div>

            <PageTagsCard shortTailTags={SHORT_TAIL_TAGS} longTailTags={LONG_TAIL_TAGS} />
          </div>
        </article>

        <div className="lg:col-span-4">
          <SidebarWidgets currentPath="/disclaimer" />
        </div>
      </div>
    </div>
  );
}
