import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { DischargeCalculator } from "@/components/DischargeCalculator";
import { JsonLd } from "@/components/JsonLd";
import { SidebarWidgets } from "@/components/SidebarWidgets";
import { StickySocialShareBar, WhatsAppCommunityBanner } from "@/components/CommunityEngagement";
import { buildBreadcrumbSchema, buildGuideMetadata, buildTechArticleSchema } from "@/lib/seo";

const PAGE_PATH = "/guides/canal-water-discharge-velocity-area";

export const metadata = buildGuideMetadata({
  title: "How to Calculate Canal Water Discharge Using Velocity-Area Method",
  description:
    "Measure canal discharge capacity in cusecs or cumecs using velocity-area soundings, 0.6D current meter readings, and hydraulic mean depth.",
  path: PAGE_PATH,
  keywords: [
    "canal water discharge velocity area method",
    "discharge capacity",
    "hydraulic mean depth",
    "irrigation canal design",
  ],
});

export default function CanalWaterDischargePage() {
  const schemas = [
    buildTechArticleSchema({
      headline: "How to Calculate Canal Water Discharge Using Velocity-Area Method",
      description:
        "Field procedure to measure canal velocity, compute wetted cross-sectional area, and determine discharge in cusecs and cumecs.",
      path: PAGE_PATH,
      datePublished: "2024-02-12T09:00:00+05:00",
      dateModified: "2026-12-03T10:00:00+05:00",
    }),
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Canal Water Discharge Guide", path: PAGE_PATH },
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
            Canal Water Discharge (Velocity-Area Method)
          </span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-12">
          <article className="min-w-0 lg:col-span-8">
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              How to Calculate Canal Water Discharge Using the Velocity-Area Method
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-700 dark:text-slate-300">
              After plotting your{" "}
              <Link
                href="/guides/canal-cross-section-excel"
                className="font-semibold text-sky-700 underline dark:text-sky-400"
              >
                canal cross section in Excel
              </Link>
              , the next field check is verifying actual <strong>discharge capacity</strong> (Q = A
              × V). Whether you use a Price current meter or surface float on a straight reach,
              accurate wetted area from your cross-section determines whether your gauge reading is
              trustworthy.
            </p>

            <StickySocialShareBar
              title="How to Calculate Canal Water Discharge Using Velocity-Area Method"
              path={PAGE_PATH}
            />

            <DischargeCalculator />

            <h2 className="mt-8 text-2xl font-bold text-slate-900 dark:text-white">
              Field Procedure for Gauge Observers &amp; Junior Engineers
            </h2>
            <ol className="mt-3 list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
              <li>
                <strong>Select a Straight Reach:</strong> Pick a uniform 100 ft to 200 ft canal
                segment away from head regulators, bridges, or sharp bends where eddies distort flow.
              </li>
              <li>
                <strong>Divide Width into Vertical Strips:</strong> Take sounding depths across
                the water surface every 2 ft to 5 ft depending on canal top width.
              </li>
              <li>
                <strong>Measure Velocity at 0.6 Depth:</strong> In shallow canals (depth &lt; 5 ft),
                hold the current meter at <strong>0.6 × depth</strong> below water surface to read
                mean vertical velocity. For surface floats, multiply surface velocity by{" "}
                <strong>0.85</strong> to get mean velocity.
              </li>
              <li>
                <strong>Sum Segment Discharges:</strong> Multiply each strip area by its strip
                velocity and sum across the cross section to get total discharge in cusecs.
              </li>
            </ol>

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
