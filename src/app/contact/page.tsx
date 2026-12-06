import { Mail, MessageCircle, Youtube } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { PageTagsCard } from "@/components/PageTagsCard";
import { SidebarWidgets } from "@/components/SidebarWidgets";
import { buildGuideMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";

const SHORT_TAIL_TAGS = [
  "contact irfan sbe",
  "canal survey help",
  "excel sheet support",
  "autocad lisp help",
  "irrigation queries",
  "level book check",
];

const LONG_TAIL_TAGS = [
  "canal cross section excel sheet troubleshooting",
  "how to load hcxsec lisp in autocad",
  "surveying level book arithmetic check error help",
  "ask irrigation engineering question online",
  "civil engineers whatsapp community pakistan",
  "free canal earthwork excel sheet support",
];

export const metadata = buildGuideMetadata({
  title: "Contact Us — IRFAN SBE Civil & Irrigation Support",
  description:
    "Contact Engr. Irfan at IRFAN SBE for help with canal cross-section Excel sheets, AutoCAD LISP scripts, level books, or tutorial requests.",
  path: "/contact",
  keywords: [...SHORT_TAIL_TAGS, ...LONG_TAIL_TAGS],
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
            <span className="inline-block rounded-full bg-sky-100 px-3 py-1 text-xs font-bold uppercase text-sky-800 dark:bg-sky-950/60 dark:text-sky-300">
              Contact Us — {SITE_CONFIG.name}
            </span>
            <h1 className="mt-3 text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
              Have a Question About a Canal Sheet, Formula, or Drawing?
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              We are always happy to hear from fellow civil engineers, surveyors, sub-engineers,
              and students. Whether you need help fixing an Excel XY scatter plot, running our
              AutoCAD LISP script, checking a level book closure, or requesting a new MS Office or
              irrigation tutorial, you can reach us easily using any option below.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/30">
                <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                  <MessageCircle className="h-4 w-4 text-emerald-600" />
                  Fastest Reply: WhatsApp Group
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  Join {SITE_CONFIG.community.whatsappMemberCount} civil engineers to share
                  screenshots of your Excel sheet or level book and get quick practical advice.
                </p>
                <a
                  href={SITE_CONFIG.community.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                >
                  Join WhatsApp Community
                </a>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/50">
                <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                  <Mail className="h-4 w-4 text-sky-600" />
                  Direct Email &amp; Video Tutorials
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  For spreadsheet corrections, study material suggestions, or business inquiries,
                  email us at{" "}
                  <a
                    href={`mailto:${SITE_CONFIG.author.email}`}
                    className="font-semibold text-sky-700 underline dark:text-sky-400"
                  >
                    {SITE_CONFIG.author.email}
                  </a>
                  .
                </p>
                <a
                  href={SITE_CONFIG.author.youtubeSubscribe}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-rose-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-rose-700"
                >
                  <Youtube className="h-3.5 w-3.5" />
                  Watch Video Guides
                </a>
              </div>
            </div>

            <div className="mt-8 border-t border-slate-200 pt-6 dark:border-slate-800">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Send Us a Direct Message
              </h2>
              <p className="mt-1 mb-4 text-xs text-slate-600 dark:text-slate-400">
                Tip: If your question is about a canal cross-section, mention your bed width, side
                slope, RD chainage, and whether your measurements are in feet or meters.
              </p>
              <ContactForm />
            </div>

            <PageTagsCard shortTailTags={SHORT_TAIL_TAGS} longTailTags={LONG_TAIL_TAGS} />
          </div>
        </div>

        <div className="lg:col-span-4">
          <SidebarWidgets currentPath="/contact" />
        </div>
      </div>
    </div>
  );
}
