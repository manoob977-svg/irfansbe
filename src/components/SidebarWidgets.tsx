import Image from "next/image";
import Link from "next/link";
import {
  Award,
  ExternalLink,
  Flame,
  MessageCircle,
  PlaySquare,
  Tag,
  Youtube,
} from "lucide-react";
import { BLOG_ARTICLES, BLOG_CATEGORIES } from "@/lib/articles";
import { SITE_CONFIG } from "@/lib/site-config";
import { SocialBrandIcon, SocialBrandKey } from "./SocialBrandIcon";

const SOCIAL_PLUGIN_LINKS: {
  name: string;
  brand: SocialBrandKey;
  href: string;
  bgClass: string;
}[] = [
  {
    name: "Facebook",
    brand: "facebook",
    href: SITE_CONFIG.socials.find((s) => s.key === "facebook")?.href ?? "https://www.facebook.com",
    bgClass: "bg-[#3b5998] hover:bg-[#324b81]",
  },
  {
    name: "Twitter",
    brand: "twitter",
    href: SITE_CONFIG.socials.find((s) => s.key === "twitter")?.href ?? "https://twitter.com",
    bgClass: "bg-[#00aced] hover:bg-[#0099d4]",
  },
  {
    name: "Instagram",
    brand: "instagram",
    href: SITE_CONFIG.socials.find((s) => s.key === "instagram")?.href ?? "https://www.instagram.com",
    bgClass: "bg-gradient-to-r from-[#f58529] via-[#dd2a7b] to-[#8134af] hover:opacity-95",
  },
  {
    name: "Pinterest",
    brand: "pinterest",
    href: SITE_CONFIG.socials.find((s) => s.key === "pinterest")?.href ?? "https://www.pinterest.com",
    bgClass: "bg-[#cb2027] hover:bg-[#b21c22]",
  },
  {
    name: "YouTube",
    brand: "youtube",
    href: SITE_CONFIG.author.youtubeSubscribe,
    bgClass: "bg-[#db4437] hover:bg-[#c53929]",
  },
  {
    name: "LinkedIn",
    brand: "linkedin",
    href: SITE_CONFIG.author.linkedin,
    bgClass: "bg-[#0077b5] hover:bg-[#006399]",
  },
];

export function SidebarWidgets({ currentPath }: { currentPath?: string }) {
  const popularPosts = BLOG_ARTICLES.filter((a) => a.popular && a.href !== currentPath);

  return (
    <aside className="space-y-6" aria-label="Blog Sidebar Widgets">
      {/* 1. Social Plugin Grid */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="border-b-2 border-slate-200 dark:border-slate-800">
          <h3 className="inline-block border-b-2 border-rose-600 pb-2 -mb-[2px] text-sm font-bold text-slate-900 dark:text-white">
            Social Plugin
          </h3>
        </div>
        <div className="mt-3.5 grid grid-cols-2 gap-2.5 text-xs font-semibold text-white">
          {SOCIAL_PLUGIN_LINKS.map((item) => (
            <a
              key={item.brand}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center overflow-hidden rounded transition ${item.bgClass}`}
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-white/15">
                <SocialBrandIcon brand={item.brand} className="h-4 w-4 fill-current" />
              </span>
              <span className="px-2.5 truncate">{item.name}</span>
            </a>
          ))}
        </div>
      </div>

      {/* 2. Author Bio Box */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-3.5">
          <Image
            src="/images/author-irfan-sbe.webp"
            alt="Engr. Irfan - Civil & Irrigation Engineer"
            width={56}
            height={56}
            className="h-14 w-14 rounded-full border border-sky-200 object-cover dark:border-sky-800"
          />
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
              Chief Field Author
            </p>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {SITE_CONFIG.author.name}
            </h3>
          </div>
        </div>
        <p className="mt-3 flex items-start gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400">
          <Award className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
          <span>{SITE_CONFIG.author.credentials}</span>
        </p>
        <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {SITE_CONFIG.author.bio}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link
            href="/about"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            About Author
          </Link>
          <a
            href={SITE_CONFIG.author.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-700 transition hover:bg-sky-100 dark:bg-sky-950/60 dark:text-sky-300"
          >
            LinkedIn
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>

      {/* 3. Popular Posts With Thumbnails */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5 dark:border-slate-800">
          <Flame className="h-4 w-4 text-rose-500" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
            Popular Posts
          </h3>
        </div>
        <ul className="mt-3 space-y-3.5">
          {popularPosts.map((article) => (
            <li key={article.slug}>
              <Link href={article.href} className="group flex items-start gap-3">
                <Image
                  src={article.thumbnail}
                  alt={article.shortTitle}
                  width={96}
                  height={54}
                  className="h-14 w-24 shrink-0 rounded-md border border-slate-200 object-cover dark:border-slate-700"
                />
                <div className="min-w-0">
                  <span className="block text-[10px] font-bold uppercase text-sky-700 dark:text-sky-400">
                    {article.category}
                  </span>
                  <span className="mt-0.5 block text-xs font-semibold leading-snug text-slate-800 group-hover:text-sky-700 dark:text-slate-200 dark:group-hover:text-sky-400">
                    {article.shortTitle}
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* 4. Clean AdSense / Sponsor Placement Widget */}
      <div
        aria-label="Sidebar Advertisement Slot"
        className="rounded-xl border-2 border-dashed border-slate-300 bg-slate-100/80 p-4 text-center dark:border-slate-700 dark:bg-slate-900/70"
      >
        <div className="flex h-48 flex-col items-center justify-center rounded-lg p-4">
          <span className="text-2xl font-bold tracking-wide text-slate-600 dark:text-slate-300">
            Add
          </span>
        </div>
      </div>

      {/* 5. YouTube Subscribe Widget */}
      <div className="rounded-xl border border-rose-200 bg-gradient-to-br from-rose-50 to-white p-5 shadow-sm dark:border-rose-900/50 dark:from-rose-950/30 dark:to-slate-900">
        <div className="flex items-center gap-2 text-rose-700 dark:text-rose-400">
          <Youtube className="h-5 w-5" />
          <span className="text-xs font-bold uppercase tracking-wider">Subscribe Us</span>
        </div>
        <h3 className="mt-2 text-base font-bold text-slate-900 dark:text-white">
          Tips &amp; Tricks With Irfan
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
          Step-by-step Excel level books, AutoCAD LISP cross sections, and irrigation design videos.
        </p>
        <a
          href={SITE_CONFIG.author.youtubeSubscribe}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-rose-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-rose-700"
        >
          <PlaySquare className="h-4 w-4" />
          Subscribe on YouTube
        </a>
      </div>

      {/* 6. WhatsApp Direct Community Join */}
      <div className="rounded-xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-5 shadow-sm dark:border-emerald-900/50 dark:from-emerald-950/30 dark:to-slate-900">
        <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
          <MessageCircle className="h-5 w-5" />
          <span className="text-xs font-bold uppercase tracking-wider">
            {SITE_CONFIG.community.whatsappMemberCount} Engineers
          </span>
        </div>
        <h3 className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">
          WhatsApp Direct Field Support
        </h3>
        <a
          href={SITE_CONFIG.community.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700"
        >
          Join WhatsApp Group
        </a>
      </div>

      {/* 7. Categories / Labels Widget */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5 dark:border-slate-800">
          <Tag className="h-4 w-4 text-sky-600" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
            Categories
          </h3>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {BLOG_CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              href={cat.href}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </div>
    </aside>
  );
}
