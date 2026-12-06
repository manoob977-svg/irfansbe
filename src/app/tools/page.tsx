import Link from "next/link";
import { Calculator, Download, FileCode2, FileSpreadsheet } from "lucide-react";
import { CanalCrossSectionPlotter } from "@/components/CanalCrossSectionPlotter";
import { WhatsAppCommunityBanner } from "@/components/CommunityEngagement";
import { buildGuideMetadata } from "@/lib/seo";

export const metadata = buildGuideMetadata({
  title: "Free Canal Cross-Section Excel Tools & Earthwork Calculators",
  description:
    "Use our live canal cross-section plotter, cut & fill area calculator, and download free Excel (.xlsx), CSV, and AutoCAD LISP templates.",
  path: "/tools",
  keywords: [
    "automatic canal cross section generator template free",
    "cut and fill calculation",
    "canal earthwork",
    "irrigation canal design calculator",
  ],
});

export default function ToolsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <span className="inline-block rounded-full bg-sky-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-sky-800 dark:bg-sky-950/60 dark:text-sky-300">
          Free Engineering Utilities
        </span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Free Excel Tools &amp; Interactive Canal Cross-Section Generators
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Test canal geometry, check cut/fill earthwork areas, export CSV coordinates, or download
          our pre-built Excel and AutoCAD templates directly to your workstation.
        </p>
      </div>

      <div className="mt-8">
        <CanalCrossSectionPlotter />
      </div>

      {/* Downloadable Templates Grid */}
      <section className="mt-12">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          Download Ready-to-Use Field Templates
        </h2>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div>
              <FileSpreadsheet className="h-8 w-8 text-emerald-600" />
              <h3 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">
                Canal X-Section &amp; Earthwork (.XLSX)
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Two-tab Excel workbook with RD 12+500 survey coordinates and live Average End-Area
                volume formulas.
              </p>
            </div>
            <a
              href="/downloads/HydroCross-Canal-Cross-Section-Template.xlsx"
              download
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-700"
            >
              <Download className="h-4 w-4" />
              Download .XLSX
            </a>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div>
              <FileCode2 className="h-8 w-8 text-amber-600" />
              <h3 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">
                AutoCAD HCXSEC LISP Routine (.LSP)
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Load into AutoCAD via APPLOAD and draw full trapezoidal canal sections plus FSL
                lines from 7 prompts.
              </p>
            </div>
            <a
              href="/downloads/HydroCross-Draw-Canal-XSection.lsp"
              download
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-sky-700 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-sky-800"
            >
              <Download className="h-4 w-4" />
              Download .LSP
            </a>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div>
              <Calculator className="h-8 w-8 text-sky-600" />
              <h3 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">
                Lead Rate Schedule Calculator
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Calculate borrow-pit earthwork lead increments, lift charges, and BOQ cost per
                1,000 cu.ft.
              </p>
            </div>
            <Link
              href="/tools/lead-rate-schedule-calculator"
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm font-bold text-slate-900 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              Open Calculator →
            </Link>
          </div>
        </div>
      </section>

      <WhatsAppCommunityBanner />
    </div>
  );
}
