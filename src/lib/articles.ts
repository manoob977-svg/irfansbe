export interface BlogArticle {
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  category:
    | "Irrigation Engineering"
    | "Cross Section"
    | "Level Book"
    | "Estimate & BOQ"
    | "MCQs"
    | "Free Tools";
  excerpt: string;
  thumbnail: string;
  date: string;
  readTime: string;
  featured?: boolean;
  popular?: boolean;
  badge?: string;
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "canal-cross-section-excel",
    href: "/guides/canal-cross-section-excel",
    title: "How to Draw a Canal Cross Section in Excel: Complete Step-by-Step Guide",
    shortTitle: "How to Draw a Canal Cross Section in Excel (Step-by-Step)",
    category: "Cross Section",
    excerpt:
      "Arrange RD offsets, NSL reduced levels, and design bed/berm coordinates in Excel to plot accurate X-Y scatter sections and compute cut & fill.",
    thumbnail: "https://i.ytimg.com/vi/O3kosX93ODo/hqdefault.jpg",
    date: "Dec 03, 2026",
    readTime: "9 min read",
    featured: true,
    popular: true,
    badge: "Most Popular",
  },
  {
    slug: "canal-cross-section-autocad",
    href: "/guides/canal-cross-section-autocad",
    title: "How to Draw Canal Cross Section in AutoCAD Using Offsets & LISP",
    shortTitle: "How to Draw Canal Cross Section in AutoCAD Using Offsets",
    category: "Cross Section",
    excerpt:
      "Plot reduced levels (RL) and canal side slopes in AutoCAD with PLINE coordinates or our free HCXSEC AutoLISP script.",
    thumbnail: "https://i.ytimg.com/vi/AQDC8sPMvm8/hqdefault.jpg",
    date: "Nov 28, 2026",
    readTime: "7 min read",
    featured: true,
    popular: true,
    badge: "Free .LSP",
  },
  {
    slug: "level-book-surveying-excel",
    href: "/guides/level-book-surveying-excel",
    title: "How to Make a Level Book in Excel (Height of Instrument & Rise/Fall Method)",
    shortTitle: "Level Book for Surveying in Excel (HI & Rise/Fall Method)",
    category: "Level Book",
    excerpt:
      "Set up an error-proof surveying level book in Excel with automated B.S., I.S., F.S. checks and arithmetic closure verification.",
    thumbnail: "https://i.ytimg.com/vi/zEYf2z_GtaU/hqdefault.jpg",
    date: "Nov 22, 2026",
    readTime: "8 min read",
    featured: true,
    popular: true,
    badge: "Survey Sheet",
  },
  {
    slug: "canal-water-discharge-velocity-area",
    href: "/guides/canal-water-discharge-velocity-area",
    title: "How to Calculate Canal Water Discharge Using Velocity-Area Method",
    shortTitle: "Calculate Canal Water Discharge (Velocity-Area Method)",
    category: "Irrigation Engineering",
    excerpt:
      "Measure segment-wise canal discharge in cusecs or cumecs using 0.6D current-meter readings, wetted area, and hydraulic mean depth.",
    thumbnail: "https://i.ytimg.com/vi/MDQvOqENM4k/hqdefault.jpg",
    date: "Nov 15, 2026",
    readTime: "6 min read",
    featured: true,
    popular: true,
  },
  {
    slug: "lead-rate-schedule-calculator",
    href: "/tools/lead-rate-schedule-calculator",
    title: "Automated Lead Rate Schedule Calculator in Excel for Canal Earthwork",
    shortTitle: "Automated Lead Rate Schedule Calculator (Borrow Pit BOQ)",
    category: "Estimate & BOQ",
    excerpt:
      "Calculate borrow-pit earthwork lead chains, extra lift allowances, and composite rates per 1,000 cu.ft for irrigation estimates.",
    thumbnail:
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhZLrc_QdZOUxz0NtK1Sd9ImoW86yphcq2PD0-AwBY-NJGH5kNmupZz_-Qt46A30t6S7mjCtVIzg2wvhVU11e87pZ6W8p9pVbKg9saKUPfieADfrGV1VxPlsEm9ODS7mj7P5vgMJN-xwgxnPtsPbkLmxTYeO1eK89sElQ-05-iWtYIW2BUG75JZhFGAsFki/w800/pexels-ahmed-al-hilali-84876-15439962.jpg",
    date: "Nov 10, 2026",
    readTime: "5 min read",
    popular: true,
    badge: "Calculator",
  },
  {
    slug: "civil-irrigation-mcqs",
    href: "/mcqs",
    title: "Irrigation & Surveying Engineering MCQs Practice Quiz (With Explanations)",
    shortTitle: "Civil & Irrigation Engineering MCQs Quiz (SDO / Sub-Engineer)",
    category: "MCQs",
    excerpt:
      "Test your command of canal regimes, Lacey's & Manning's formulas, leveling checks, and earthwork estimation with instant answer keys.",
    thumbnail: "https://i.ytimg.com/vi/d4XTVEXmcUU/hqdefault.jpg",
    date: "Nov 04, 2026",
    readTime: "10 min quiz",
  },
  {
    slug: "hydraulic-terms-glossary",
    href: "/glossary",
    title: "Understanding Hydraulic Terms: NSL, FSL, CBL, Berm & RD Chainage",
    shortTitle: "Hydraulic Terms Glossary: NSL, FSL, CBL, and RD",
    category: "Irrigation Engineering",
    excerpt:
      "Clear field definitions of standard irrigation engineering terms used on canal L-sections, cross-sections, and gauge registers.",
    thumbnail: "https://i.ytimg.com/vi/LzDcA9Tu3n8/hqdefault.jpg",
    date: "Oct 29, 2026",
    readTime: "5 min read",
  },
  {
    slug: "interactive-canal-plotter",
    href: "/tools",
    title: "Interactive Canal Cross-Section Generator & Free Excel Templates",
    shortTitle: "Interactive Canal Cross-Section Plotter & Free Downloads",
    category: "Free Tools",
    excerpt:
      "Generate live canal profiles, verify cut/fill areas and hydraulic radius, and download ready-to-use .xlsx, .csv, and .lsp files.",
    thumbnail: "https://i.ytimg.com/vi/vWEGcQh2nZM/hqdefault.jpg",
    date: "Oct 20, 2026",
    readTime: "Interactive Tool",
    badge: "Free Suite",
  },
];

export const BLOG_CATEGORIES = [
  { name: "Irrigation Engineering", href: "/search?category=Irrigation+Engineering" },
  { name: "Cross Section", href: "/search?category=Cross+Section" },
  { name: "Level Book", href: "/search?category=Level+Book" },
  { name: "Estimate & BOQ", href: "/search?category=Estimate+%26+BOQ" },
  { name: "MCQs", href: "/mcqs" },
  { name: "Free Tools", href: "/tools" },
] as const;
