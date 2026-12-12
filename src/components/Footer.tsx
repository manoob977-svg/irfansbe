import Image from "next/image";
import Link from "next/link";
import { Compass, ExternalLink } from "lucide-react";
import { BLOG_ARTICLES } from "@/lib/articles";
import { SITE_CONFIG } from "@/lib/site-config";

export function Footer() {
  const recentPosts = BLOG_ARTICLES.slice(0, 3);
  const popularPosts = BLOG_ARTICLES.filter((a) => a.popular).slice(0, 3);

  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-300 dark:border-slate-800 dark:bg-black">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* 3-Column Magazine Footer + Brand Strip */}
        <div className="grid gap-8 md:grid-cols-3">
          {/* Column 1: Most Recent */}
          <div>
            <h3 className="border-b border-slate-800 pb-2 text-xs font-bold uppercase tracking-wider text-white">
              Most Recent Guides
            </h3>
            <ul className="mt-4 space-y-3.5">
              {recentPosts.map((post) => (
                <li key={post.slug}>
                  <Link href={post.href} className="group flex items-start gap-3">
                    <Image
                      src={post.thumbnail}
                      alt={post.shortTitle}
                      width={80}
                      height={45}
                      className="h-12 w-20 shrink-0 rounded object-cover"
                    />
                    <div>
                      <span className="block text-xs font-semibold leading-snug text-slate-200 group-hover:text-sky-400">
                        {post.shortTitle}
                      </span>
                      <span className="mt-0.5 block text-[11px] text-slate-500">{post.date}</span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Most Popular */}
          <div>
            <h3 className="border-b border-slate-800 pb-2 text-xs font-bold uppercase tracking-wider text-white">
              Most Popular Guides
            </h3>
            <ul className="mt-4 space-y-3.5">
              {popularPosts.map((post) => (
                <li key={post.slug}>
                  <Link href={post.href} className="group flex items-start gap-3">
                    <Image
                      src={post.thumbnail}
                      alt={post.shortTitle}
                      width={80}
                      height={45}
                      className="h-12 w-20 shrink-0 rounded object-cover"
                    />
                    <div>
                      <span className="block text-xs font-semibold leading-snug text-slate-200 group-hover:text-sky-400">
                        {post.shortTitle}
                      </span>
                      <span className="mt-0.5 block text-[11px] text-slate-500">
                        {post.category}
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Downloads, Legal & Community */}
          <div>
            <h3 className="border-b border-slate-800 pb-2 text-xs font-bold uppercase tracking-wider text-white">
              Tools, Standards &amp; Legal
            </h3>
            <ul className="mt-4 space-y-2 text-xs">
              <li>
                <a
                  href="/downloads/HydroCross-Canal-Cross-Section-Template.xlsx"
                  className="hover:text-sky-400"
                >
                  Download Canal Cross-Section Excel (.xlsx)
                </a>
              </li>
              <li>
                <a
                  href="/downloads/HydroCross-Draw-Canal-XSection.lsp"
                  className="hover:text-sky-400"
                >
                  Download AutoCAD HCXSEC LISP (.lsp)
                </a>
              </li>
              <li>
                <Link href="/mcqs" className="hover:text-sky-400">
                  Civil &amp; Irrigation Engineering MCQs
                </Link>
              </li>
              {SITE_CONFIG.externalAuthorityLinks.slice(0, 1).map((ref) => (
                <li key={ref.href}>
                  <a
                    href={ref.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-sky-400"
                  >
                    <span>{ref.label.split("—")[0].trim()}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
              ))}
              <li className="pt-2 flex flex-wrap gap-3 text-slate-400">
                <Link href="/about" className="hover:text-white">
                  About
                </Link>
                <Link href="/contact" className="hover:text-white">
                  Contact
                </Link>
                <Link href="/disclaimer" className="hover:text-white">
                  Disclaimer
                </Link>
                <Link href="/privacy-policy" className="hover:text-white">
                  Privacy Policy
                </Link>
                <Link href="/admin" className="hover:text-white">
                  Admin
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* 3-Column Footer Ad Slots */}
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {[1, 2, 3].map((slot) => (
            <div
              key={slot}
              aria-label={`Footer Advertisement Slot ${slot}`}
              className="flex h-16 items-center justify-center rounded-xl border-2 border-dashed border-slate-700 bg-slate-800/60 px-4 text-center dark:border-slate-800 dark:bg-slate-900/70"
            >
              <span className="text-base font-bold tracking-wide text-slate-300">
                Add
              </span>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row">
          <div className="flex items-center gap-2">
            <Compass className="h-4 w-4 text-sky-500" />
            <span>
              © {new Date().getFullYear()} {SITE_CONFIG.fullName}. All rights reserved.
            </span>
          </div>
          <p>
            Field reference inspiration:{" "}
            <a
              href={SITE_CONFIG.author.referenceBlog}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-slate-300"
            >
              Irfan SBE Engineering Notes
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
