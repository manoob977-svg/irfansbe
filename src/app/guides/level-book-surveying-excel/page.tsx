import Link from "next/link";
import { ChevronRight, CheckCircle2, FileSpreadsheet } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { SidebarWidgets } from "@/components/SidebarWidgets";
import { StickySocialShareBar, WhatsAppCommunityBanner } from "@/components/CommunityEngagement";
import { buildBreadcrumbSchema, buildGuideMetadata, buildTechArticleSchema } from "@/lib/seo";

const PAGE_PATH = "/guides/level-book-surveying-excel";

export const metadata = buildGuideMetadata({
  title: "How to Make a Level Book in Excel (HI & Rise/Fall Method)",
  description:
    "Create an error-proof surveying level book in Excel using Height of Instrument (HI) and Rise & Fall formulas with arithmetic closure checks.",
  path: PAGE_PATH,
  keywords: [
    "level book in excel",
    "height of instrument method excel",
    "rise and fall method leveling",
    "civil engineering surveying level book",
  ],
});

const SAMPLE_ROWS = [
  { station: "BM 101", bs: "1.450", is: "—", fs: "—", hi: "516.550", rl: "515.100", rem: "Benchmark" },
  { station: "RD 12+000 CL", bs: "—", is: "1.300", fs: "—", hi: "516.550", rl: "515.250", rem: "Centerline NSL" },
  { station: "RD 12+500 CL", bs: "—", is: "1.450", fs: "—", hi: "516.550", rl: "515.100", rem: "Centerline NSL" },
  { station: "CP 1 (Change Pt)", bs: "1.820", is: "—", fs: "2.110", hi: "516.260", rl: "514.440", rem: "Instrument Shifted" },
  { station: "RD 13+000 CL", bs: "—", is: "—", fs: "0.510", hi: "516.260", rl: "515.750", rem: "Closing Point" },
];

export default function LevelBookSurveyingPage() {
  const schemas = [
    buildTechArticleSchema({
      headline: "How to Make a Level Book in Excel (Height of Instrument & Rise/Fall Method)",
      description:
        "Field guide to automating survey level books in Excel with Back Sight, Intermediate Sight, Fore Sight, and arithmetic closure checks.",
      path: PAGE_PATH,
      datePublished: "2026-11-22T09:00:00+05:00",
      dateModified: "2026-12-03T10:00:00+05:00",
      image: "/images/thumb-level-book-excel.webp",
    }),
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Level Book in Excel", path: PAGE_PATH },
    ]),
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
            Level Book in Excel
          </span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-12">
          <article className="min-w-0 lg:col-span-8">
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              How to Make a Level Book in Excel (Height of Instrument &amp; Rise/Fall Method)
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-700 dark:text-slate-300">
              Before plotting any{" "}
              <Link
                href="/guides/canal-cross-section-excel"
                className="font-semibold text-sky-700 underline dark:text-sky-400"
              >
                canal cross section in Excel
              </Link>
              , your raw auto-level staff readings (BS, IS, FS) must reduce cleanly to Reduced
              Levels (RL). Setting up a dynamic Excel level book eliminates manual arithmetic
              mistakes on long canal alignments.
            </p>

            <StickySocialShareBar
              title="How to Make a Level Book in Excel (HI & Rise/Fall Method)"
              path={PAGE_PATH}
            />

            <h2 className="mt-8 text-2xl font-bold text-slate-900 dark:text-white">
              Sample Height of Instrument (HI) Level Book Table
            </h2>
            <div className="my-4 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase text-slate-600 dark:bg-slate-800/60 dark:text-slate-400">
                  <tr>
                    <th className="px-4 py-2.5">Station</th>
                    <th className="px-4 py-2.5 text-right">B.S.</th>
                    <th className="px-4 py-2.5 text-right">I.S.</th>
                    <th className="px-4 py-2.5 text-right">F.S.</th>
                    <th className="px-4 py-2.5 text-right">H.I.</th>
                    <th className="px-4 py-2.5 text-right">R.L.</th>
                    <th className="px-4 py-2.5">Remarks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono text-xs dark:divide-slate-800">
                  {SAMPLE_ROWS.map((r) => (
                    <tr key={r.station}>
                      <td className="px-4 py-2.5 font-sans font-semibold text-slate-900 dark:text-white">
                        {r.station}
                      </td>
                      <td className="px-4 py-2.5 text-right">{r.bs}</td>
                      <td className="px-4 py-2.5 text-right">{r.is}</td>
                      <td className="px-4 py-2.5 text-right">{r.fs}</td>
                      <td className="px-4 py-2.5 text-right text-sky-700 dark:text-sky-400">
                        {r.hi}
                      </td>
                      <td className="px-4 py-2.5 text-right font-bold text-emerald-700 dark:text-emerald-400">
                        {r.rl}
                      </td>
                      <td className="px-4 py-2.5 font-sans text-slate-600 dark:text-slate-400">
                        {r.rem}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 className="mt-8 text-2xl font-bold text-slate-900 dark:text-white">
              Excel Formulas for HI Method &amp; Arithmetic Check
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              <li className="flex gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>
                  <strong>Height of Instrument (HI):</strong>{" "}
                  <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs dark:bg-slate-800">
                    =IF(B3&lt;&gt;&quot;&quot;, F3+B3, E2)
                  </code>{" "}
                  (updates HI whenever a Back Sight is entered at a Change Point).
                </span>
              </li>
              <li className="flex gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>
                  <strong>Reduced Level (RL):</strong>{" "}
                  <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs dark:bg-slate-800">
                    =IF(C4&lt;&gt;&quot;&quot;, E4-C4, E4-D4)
                  </code>{" "}
                  (subtracts I.S. or F.S. from current HI).
                </span>
              </li>
              <li className="flex gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>
                  <strong>Mandatory Arithmetic Closure Check:</strong> Always confirm{" "}
                  <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs dark:bg-slate-800">
                    SUM(BS) - SUM(FS) = Last RL - First RL
                  </code>{" "}
                  before copying NSL values into your cross-section workbook.
                </span>
              </li>
            </ul>

            <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5 dark:border-emerald-900/50 dark:bg-emerald-950/30">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white">
                    Ready to Plot Your Reduced Levels?
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    Download our pre-formatted Canal Cross-Section Excel workbook to paste your
                    verified NSL RLs.
                  </p>
                </div>
                <a
                  href="/downloads/HydroCross-Canal-Cross-Section-Template.xlsx"
                  download
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700"
                >
                  <FileSpreadsheet className="h-4 w-4" />
                  Download .XLSX Sheet
                </a>
              </div>
            </div>

            <WhatsAppCommunityBanner />
          </article>

          <div className="lg:col-span-4">
            <SidebarWidgets currentPath={PAGE_PATH} />
          </div>
        </div>
      </div>
    </>
  );
}
