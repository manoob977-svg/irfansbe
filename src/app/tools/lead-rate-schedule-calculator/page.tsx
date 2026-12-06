import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { LeadRateCalculator } from "@/components/LeadRateCalculator";
import { SidebarWidgets } from "@/components/SidebarWidgets";
import { WhatsAppCommunityBanner } from "@/components/CommunityEngagement";
import { buildGuideMetadata } from "@/lib/seo";

const PAGE_PATH = "/tools/lead-rate-schedule-calculator";

export const metadata = buildGuideMetadata({
  title: "Automated Lead Rate Schedule Calculator in Excel",
  description:
    "Compute irrigation earthwork borrow-pit lead chains, extra lift charges, and composite rates per 1,000 cu.ft for canal bank estimates.",
  path: PAGE_PATH,
  keywords: [
    "lead rate schedule calculator",
    "canal earthwork lead and lift calculation",
    "irrigation boq earthwork calculator",
  ],
});

export default function LeadRateScheduleCalculatorPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
        <Link href="/" className="hover:text-sky-700 dark:hover:text-sky-400">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href="/tools" className="hover:text-sky-700 dark:hover:text-sky-400">
          Free Excel Tools
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-medium text-slate-800 dark:text-slate-200">
          Lead Rate Schedule Calculator
        </span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Automated Lead Rate Schedule Calculator for Canal Earthwork
          </h1>
          <p className="mt-3 mb-6 text-base leading-relaxed text-slate-700 dark:text-slate-300">
            Once your{" "}
            <Link
              href="/guides/canal-cross-section-excel"
              className="font-semibold text-sky-700 underline dark:text-sky-400"
            >
              canal cross-section sheet
            </Link>{" "}
            gives you total embankment fill volume, you need the composite earthwork rate based on
            borrow-pit lead distance and vertical lift. Plug your schedule rates below to verify
            your bill item.
          </p>

          <LeadRateCalculator />

          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Excel Formula Used in Standard Irrigation Estimates
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              In your Excel BOQ sheet, keep free lead (commonly 100 ft) and free lift (5 ft) in
              locked cells, then apply:
            </p>
            <pre className="mt-3 overflow-x-auto rounded-lg bg-slate-900 p-4 font-mono text-xs text-sky-300">
              {`=Base_Rate + (MAX(0, Lead_ft - Free_Lead_ft) / 100) * Lead_Rate_Per_Chain + MAX(0, Lift_ft - Free_Lift_ft) * Lift_Rate_Per_Ft`}
            </pre>
          </div>

          <WhatsAppCommunityBanner />
        </div>

        <div className="min-w-0 lg:col-span-4">
          <SidebarWidgets currentPath={PAGE_PATH} />
        </div>
      </div>
    </div>
  );
}
