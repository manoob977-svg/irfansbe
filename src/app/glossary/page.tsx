import Link from "next/link";
import { BookOpen, ChevronRight } from "lucide-react";
import { SidebarWidgets } from "@/components/SidebarWidgets";
import { WhatsAppCommunityBanner } from "@/components/CommunityEngagement";
import { buildGuideMetadata } from "@/lib/seo";

const PAGE_PATH = "/glossary";

export const metadata = buildGuideMetadata({
  title: "Understanding Hydraulic Terms: NSL, FSL, CBL, and RD",
  description:
    "Clear field definitions of irrigation survey & canal design terms: NSL, FSL, CBL, RD chainage, berm width, side slopes, and hydraulic mean depth.",
  path: PAGE_PATH,
  keywords: [
    "NSL FSL CBL RD meaning in canal engineering",
    "bed level",
    "berm width",
    "hydraulic mean depth",
  ],
});

const TERMS = [
  {
    term: "RD (Reduced Distance / Chainage)",
    meaning:
      "Station distance measured along the canal centerline from the head regulator (0+000). One RD equals 1,000 feet; RD 12+500 means 12,500 ft downstream.",
  },
  {
    term: "NSL (Natural Surface Level)",
    meaning:
      "Existing ground elevation measured with an auto level or total station before excavation or bank filling begins.",
  },
  {
    term: "Bed Level (BL)",
    meaning:
      "Design elevation of the flat canal floor at a given RD. Determines whether the channel runs in cut (below NSL) or partial filling.",
  },
  {
    term: "FSL (Full Supply Level)",
    meaning:
      "Maximum design water surface elevation when the canal carries its authorized full supply discharge.",
  },
  {
    term: "CBL (Canal Bank Level)",
    meaning:
      "Top elevation of the earthen embankment/inspection bank, set above FSL by the required freeboard allowance (typically 1.5 ft to 2.5 ft).",
  },
  {
    term: "Berm Width",
    meaning:
      "Horizontal step left between the inner channel edge and the bank toe to prevent bank slips and allow silt deposition.",
  },
  {
    term: "Side Slope (1.5:1, 1:1)",
    meaning:
      "Ratio of horizontal run to vertical rise on sloped canal walls or outer embankments.",
  },
  {
    term: "Hydraulic Mean Depth (R)",
    meaning:
      "Wetted cross-sectional area (A) divided by wetted perimeter (P). Used directly in Manning's formula to compute flow velocity.",
  },
];

export default function GlossaryPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
        <Link href="/" className="hover:text-sky-700 dark:hover:text-sky-400">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-medium text-slate-800 dark:text-slate-200">
          Hydraulic Terms Glossary
        </span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="flex items-center gap-2 text-sky-700 dark:text-sky-400">
            <BookOpen className="h-5 w-5" />
            <span className="text-xs font-bold uppercase tracking-wider">Field Reference</span>
          </div>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Understanding Hydraulic Terms: NSL, FSL, CBL, and RD
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-700 dark:text-slate-300">
            Every irrigation L-section and cross-section sheet uses standard abbreviations. Keep
            this reference open when checking level books or setting up your{" "}
            <Link
              href="/guides/canal-cross-section-excel"
              className="font-semibold text-sky-700 underline dark:text-sky-400"
            >
              Excel canal cross-section template
            </Link>
            .
          </p>

          <dl className="mt-6 space-y-4">
            {TERMS.map((item) => (
              <div
                key={item.term}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <dt className="text-base font-bold text-slate-900 dark:text-white">{item.term}</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {item.meaning}
                </dd>
              </div>
            ))}
          </dl>

          <WhatsAppCommunityBanner />
        </div>

        <div className="lg:col-span-4">
          <SidebarWidgets currentPath={PAGE_PATH} />
        </div>
      </div>
    </div>
  );
}
