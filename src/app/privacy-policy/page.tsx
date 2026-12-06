import Link from "next/link";
import { Lock } from "lucide-react";
import { PageTagsCard } from "@/components/PageTagsCard";
import { SidebarWidgets } from "@/components/SidebarWidgets";
import { buildGuideMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";

const SHORT_TAIL_TAGS = [
  "privacy policy",
  "irfan sbe policy",
  "browser calculators",
  "cookie notice",
  "adsense policy",
  "data safety",
];

const LONG_TAIL_TAGS = [
  "privacy policy for civil engineering blog",
  "offline browser canal cross section calculator privacy",
  "google adsense and cookie settings for engineering portal",
  "safe free excel template download for engineers",
  "youtube no cookie embed privacy policy",
  "how survey data stays private in browser tools",
];

export const metadata = buildGuideMetadata({
  title: "Privacy Policy — IRFAN SBE Data & Cookie Disclosure",
  description:
    "Clear Privacy Policy for IRFAN SBE explaining local browser calculators, contact details, log files, cookies, Google AdSense, and YouTube embeds.",
  path: "/privacy-policy",
  keywords: [...SHORT_TAIL_TAGS, ...LONG_TAIL_TAGS],
});

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-12">
        <article className="lg:col-span-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
            <div className="flex items-center gap-2 text-sky-700 dark:text-sky-400">
              <Lock className="h-5 w-5" />
              <span className="text-xs font-bold uppercase tracking-wider">
                Your Privacy Matters
              </span>
            </div>
            <h1 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
              Privacy Policy for {SITE_CONFIG.name}
            </h1>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              Last updated: December 2026
            </p>

            <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              <p>
                At <strong>{SITE_CONFIG.name}</strong> ({SITE_CONFIG.url}), protecting the privacy
                of our readers is one of our main priorities. This Privacy Policy explains in simple
                English what information we collect, how we use it, and how your project data stays
                private when you browse our civil and irrigation engineering guides or use our free
                tools. This policy applies to online visitors of this website.
              </p>

              <section>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">1. Consent</h2>
                <p className="mt-2">
                  By using {SITE_CONFIG.name}, you agree to this Privacy Policy and its terms.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  2. Information We Collect &amp; Local Browser Tools
                </h2>
                <p className="mt-2">
                  You can read articles, practice MCQs, and download Excel or AutoCAD templates
                  without registering an account. Furthermore, our interactive calculators (Canal
                  Cross-Section Plotter, Discharge Calculator, and Lead Rate Calculator) run locally
                  in your web browser—your RD offsets, Reduced Levels, and project numbers are never
                  uploaded to our servers.
                </p>
                <p className="mt-2">
                  If you contact us directly through our{" "}
                  <Link
                    href="/contact"
                    className="font-semibold text-sky-700 underline dark:text-sky-400"
                  >
                    Contact page
                  </Link>{" "}
                  or email{" "}
                  <a
                    href={`mailto:${SITE_CONFIG.author.email}`}
                    className="font-semibold text-sky-700 underline dark:text-sky-400"
                  >
                    {SITE_CONFIG.author.email}
                  </a>
                  , we receive only the name, email address, and message you choose to share.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  3. How We Use Your Information
                </h2>
                <p className="mt-2">We use the limited information we receive to:</p>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  <li>Operate, maintain, and improve our engineering guides and calculators.</li>
                  <li>Understand which tutorials and templates are most useful to readers.</li>
                  <li>Reply to your survey, Excel, AutoCAD, or study material questions.</li>
                  <li>Keep the website secure and prevent spam or automated abuse.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">4. Log Files</h2>
                <p className="mt-2">
                  Like most websites, {SITE_CONFIG.name} follows a standard practice of using server
                  log files. These logs may record IP addresses, browser type, Internet Service
                  Provider (ISP), date/time stamps, and referring/exit pages. This data is not
                  linked to anything personally identifiable and is used only to monitor site
                  performance and traffic trends.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  5. Cookies, Theme Settings &amp; Google DoubleClick DART Cookie
                </h2>
                <p className="mt-2">
                  We store a simple preference in your browser so the site remembers your light or
                  dark theme choice. When advertising partners such as <strong>Google AdSense</strong>{" "}
                  are active, Google uses cookies (including the DoubleClick DART cookie) to show
                  ads based on your visits to this website and other sites across the internet.
                </p>
                <p className="mt-2">
                  You can opt out of personalized advertising anytime by visiting{" "}
                  <a
                    href="https://adssettings.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-sky-700 underline dark:text-sky-400"
                  >
                    Google Ad Settings
                  </a>{" "}
                  or by managing cookies in your browser settings.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  6. Third-Party Services &amp; YouTube Video Links
                </h2>
                <p className="mt-2">
                  Third-party ad networks and external platforms have their own privacy policies,
                  which {SITE_CONFIG.name} does not control. Video tutorials on this site link
                  directly to YouTube and open in a new tab only when you click them. Links to our
                  WhatsApp group or official irrigation manuals are governed by those websites&apos;
                  respective policies.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  7. Your Privacy Rights (GDPR &amp; CCPA) &amp; Children&apos;s Information
                </h2>
                <p className="mt-2">
                  Depending on your region, you have the right to ask what personal details we hold
                  from any email or message you sent us, ask us to correct inaccurate details, or
                  request deletion of your message history. {SITE_CONFIG.name} is an engineering
                  education website and does not knowingly collect personal information from
                  children under 13 years of age.
                </p>
              </section>

              <section>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  8. Changes to This Policy &amp; Contact Us
                </h2>
                <p className="mt-2">
                  We may update this Privacy Policy from time to time, and any updates will be
                  posted right here with a new date. If you have questions about this policy, email
                  us at{" "}
                  <a
                    href={`mailto:${SITE_CONFIG.author.email}`}
                    className="font-semibold text-sky-700 underline dark:text-sky-400"
                  >
                    {SITE_CONFIG.author.email}
                  </a>{" "}
                  or visit our{" "}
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

            <PageTagsCard shortTailTags={SHORT_TAIL_TAGS} longTailTags={LONG_TAIL_TAGS} />
          </div>
        </article>

        <div className="lg:col-span-4">
          <SidebarWidgets currentPath="/privacy-policy" />
        </div>
      </div>
    </div>
  );
}
