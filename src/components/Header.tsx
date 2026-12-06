"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronDown,
  Menu,
  Search,
  X,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { SocialBrandIcon } from "./SocialBrandIcon";
import { ThemeToggle } from "./ThemeToggle";

const TOP_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Disclaimer", href: "/disclaimer" },
  { label: "Privacy Policy", href: "/privacy-policy" },
];

const MAIN_MENU: {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}[] = [
  { label: "Home", href: "/" },
  {
    label: "Irrigation Engineering",
    href: "/archive?label=Irrigation+Engineering",
    children: [
      { label: "Canal Cross Section in Excel", href: "/guides/canal-cross-section-excel" },
      { label: "Canal Cross Section in AutoCAD", href: "/guides/canal-cross-section-autocad" },
      {
        label: "Canal Water Discharge (Velocity-Area)",
        href: "/guides/canal-water-discharge-velocity-area",
      },
      { label: "Level Book (Surveying in Excel)", href: "/guides/level-book-surveying-excel" },
      { label: "Hydraulic Terms Glossary", href: "/glossary" },
      {
        label: "All Irrigation Engineering Posts (7)",
        href: "/archive?label=Irrigation+Engineering",
      },
    ],
  },
  {
    label: "Engineering Tips",
    href: "/archive?label=Engineering+Tips",
    children: [
      { label: "Free Excel & Canal Plotter Tools", href: "/tools" },
      { label: "Lead Rate Schedule Calculator", href: "/tools/lead-rate-schedule-calculator" },
      { label: "Cross Section Guides (5)", href: "/archive?label=Cross+Section" },
      { label: "Level Book Sheets (4)", href: "/archive?label=Level+Book" },
      { label: "Estimate & BOQ Guides (4)", href: "/archive?label=Estimate" },
      { label: "All Engineering Tips (2)", href: "/archive?label=Engineering+Tips" },
      { label: "YouTube Video Tutorials", href: "/video-tutorials" },
    ],
  },
  {
    label: "MCQs",
    href: "/mcqs",
    children: [
      { label: "Interactive MCQs Quiz", href: "/mcqs" },
      { label: "All Civil MCQs Archive (15)", href: "/archive?label=MCQs" },
      { label: "Surveying and Geomatics", href: "/posts/surveying-and-geomatics" },
      { label: "Water Resources Engineering", href: "/posts/water-resources-engineering" },
      { label: "Geotechnical Engineering", href: "/posts/civil-knowledge-35" },
      { label: "Structural Engineering", href: "/posts/civil-knowledge-21" },
    ],
  },
  {
    label: "MS Office Tutorial",
    href: "/archive?label=Excel+Tutorial",
    children: [
      { label: "MS Excel Tutorials (6)", href: "/archive?label=Excel+Tutorial" },
      { label: "MS Word Tutorials (2)", href: "/archive?label=MS+Word+Tutorial" },
      { label: "Canal Cross Section in Excel", href: "/guides/canal-cross-section-excel" },
      { label: "Level Book in Excel", href: "/guides/level-book-surveying-excel" },
    ],
  },
  { label: "Study Material", href: "/archive?label=Study+Material" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    router.push(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : "/search");
    setMobileOpen(false);
  };

  return (
    <header className="z-40 border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      {/* 1. Top Utility Bar */}
      <div className="bg-slate-900 text-slate-300 dark:bg-black">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-4 text-xs sm:px-6 lg:px-8">
          <nav aria-label="Utility Navigation" className="flex items-center gap-4 overflow-x-auto">
            {TOP_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="whitespace-nowrap transition hover:text-sky-400"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3.5 sm:flex">
            {SITE_CONFIG.socials.map((social) => (
              <a
                key={social.key}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                title={social.name}
                className="text-slate-200 transition hover:text-white"
              >
                <SocialBrandIcon
                  brand={social.key}
                  className={social.key === "google-plus" ? "h-4 w-4 fill-current" : "h-3.5 w-3.5 fill-current"}
                />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Brand + Leaderboard Banner Slot */}
      <div className="border-b border-slate-100 bg-white py-3.5 dark:border-slate-800/80 dark:bg-slate-950">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2.5 px-4 sm:gap-4 sm:px-6 lg:px-8">
          <Link href="/" className="group flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3 lg:flex-none lg:shrink-0">
            <Image
              src="/images/irrigation-logo-mark.png"
              alt="Irfan SBE — Civil & Irrigation Engineering Portal"
              width={64}
              height={58}
              priority
              className="h-10 w-auto shrink-0 object-contain transition group-hover:scale-[1.03] sm:h-14"
            />
            <div className="min-w-0 leading-tight">
              <span className="block truncate text-lg font-extrabold tracking-wide text-[#0a3153] sm:text-2xl dark:text-white">
                IRFAN SBE
              </span>
              <span className="block truncate text-[11px] font-semibold text-[#124854] sm:text-xs dark:text-slate-300">
                Civil &amp; Irrigation Engineering Portal
              </span>
            </div>
          </Link>

          {/* Clean 728x90 Leaderboard Ad Slot */}
          <div className="hidden flex-1 justify-center lg:flex">
            <div
              aria-label="Leaderboard Advertisement Slot"
              className="flex h-[74px] w-full max-w-[680px] items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-100/80 px-5 text-center dark:border-slate-700 dark:bg-slate-900/70"
            >
              <span className="text-lg font-bold tracking-wide text-slate-600 dark:text-slate-300">
                Add
              </span>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 lg:hidden dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* 3. Sticky Category Nav + Search Bar */}
      <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-md dark:bg-slate-950/95">
        <div className="mx-auto flex h-12 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <nav aria-label="Primary Categories" className="hidden items-center gap-1 lg:flex">
            {MAIN_MENU.map((item) => {
              const isActive = pathname === item.href;
              if (item.children) {
                return (
                  <div key={item.label} className="group relative">
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-sky-700 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      {item.label}
                      <ChevronDown className="h-3.5 w-3.5 opacity-70" />
                    </Link>
                    <div className="invisible absolute left-0 top-full z-50 w-72 rounded-xl border border-slate-200 bg-white p-2 opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100 dark:border-slate-800 dark:bg-slate-900">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-sky-50 hover:text-sky-700 dark:text-slate-200 dark:hover:bg-slate-800"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              }
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`rounded-md px-2.5 py-1.5 text-sm font-semibold transition ${
                    isActive
                      ? "bg-sky-50 text-sky-700 dark:bg-sky-950/70 dark:text-sky-300"
                      : "text-slate-700 hover:bg-slate-100 hover:text-sky-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="relative flex w-full max-w-xs items-center lg:w-64">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search RD, Excel, AutoCAD..."
              aria-label="Search engineering articles"
              className="h-8 w-full rounded-lg border border-slate-200 bg-slate-50 pl-3 pr-9 text-xs text-slate-800 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
            <button
              type="submit"
              aria-label="Search"
              className="absolute right-2 text-slate-400 hover:text-sky-600"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden dark:border-slate-800 dark:bg-slate-950">
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {MAIN_MENU.map((item) => (
                <div key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="ml-3 flex flex-col gap-0.5 border-l border-slate-200 pl-3 dark:border-slate-800">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setMobileOpen(false)}
                          className="rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-sky-700 dark:text-slate-400 dark:hover:bg-slate-800"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
