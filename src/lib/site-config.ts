export const SITE_CONFIG = {
  name: "IRFAN SBE",
  fullName: "IRFAN SBE — Civil & Irrigation Engineering Portal",
  tagline: "Field-Tested Canal Design, Survey Plotting & Earthwork Tools",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://irfansbe-2s6m.vercel.app",
  locale: "en_US",
  author: {
    name: "Engr. Irfan",
    shortName: "Engr. Irfan",
    role: "Sub-Divisional Officer (Irrigation) & Civil Survey Lead",
    credentials: "Civil Engineering, 25+ Years Canal Remodeling & Earthwork Supervision",
    bio: "Field irrigation engineer sharing practical Excel sheets, AutoCAD LISP routines, and RD-wise survey workflows used daily on distributaries, minors, and main canals.",
    email: "sbeirfan@gmail.com",
    linkedin: "https://www.linkedin.com",
    youtubeChannel: "https://www.youtube.com/@tipstrickswithirfan9264",
    youtubeSubscribe: "https://www.youtube.com/@tipstrickswithirfan9264?sub_confirmation=1",
    referenceBlog: "https://irfansbe.blogspot.com/2023/06/how-to-draw-cross-section-of-canal-in.html",
  },
  community: {
    whatsappUrl: "https://chat.whatsapp.com/KVEjQGGxHRKLtgzo0Wt17y",
    whatsappMemberCount: "5,000+",
    whatsappHeadline: "Join 5,000+ Civil Engineers WhatsApp Community for Direct Queries & Free Downloads",
  },
  youtubeVideos: {
    excelGuide: {
      id: "sm18ZVs5IAs",
      title: "How to Draw Cross Section of Canal in Excel Step by Step",
      duration: "PT12M40S",
      uploadDate: "2023-06-15T09:00:00+05:00",
      description:
        "Field walkthrough showing how to arrange RD offsets, NSL reduced levels, and design bed/berm coordinates in Excel to plot an accurate canal cross-section X-Y scatter chart.",
    },
    autocadGuide: {
      id: "AQDC8sPMvm8",
      title: "How to Draw Cross Section of Canal in AutoCAD Using Offsets and Levels",
      duration: "PT14M18S",
      uploadDate: "2023-06-10T09:00:00+05:00",
      description:
        "Complete AutoCAD workflow to plot canal cross-sections from Excel level sheets, generate custom design profiles, and verify side slopes.",
    },
  },
  navigation: [
    { label: "Home", href: "/" },
    { label: "Irrigation Engineering", href: "/archive?label=Irrigation+Engineering" },
    { label: "Engineering Tips", href: "/archive?label=Engineering+Tips" },
    { label: "MCQs", href: "/mcqs" },
    { label: "MS Office Tutorial", href: "/archive?label=Excel+Tutorial" },
    { label: "Study Material", href: "/archive?label=Study+Material" },
  ],
  socials: [
    { name: "Facebook", href: "https://www.facebook.com", key: "facebook" },
    { name: "Twitter", href: "https://twitter.com", key: "twitter" },
    { name: "Instagram", href: "https://www.instagram.com", key: "instagram" },
    { name: "Pinterest", href: "https://www.pinterest.com", key: "pinterest" },
    { name: "YouTube", href: "https://www.youtube.com/@tipstrickswithirfan9264", key: "youtube" },
  ],
  externalAuthorityLinks: [
    {
      label: "Punjab Irrigation Department — Canal & Drainage Manuals",
      href: "https://irrigation.punjab.gov.pk/",
      note: "Official provincial canal design standards, regime channel rules, and RD stationing conventions.",
    },
    {
      label: "USBR Design of Small Canal Structures (Bureau of Reclamation)",
      href: "https://www.usbr.gov/tsc/techreferences/mands/mands-pdfs/SmallCanals.pdf",
      note: "Reference engineering manual on trapezoidal canal sections, freeboard, berm widths, and side slopes.",
    },
    {
      label: "FAO Irrigation & Drainage Paper — Open Channel Design Guidelines",
      href: "https://www.fao.org/land-water/databases-and-software/en/",
      note: "International standards on open-channel hydraulic design, Manning roughness, and discharge verification.",
    },
  ],
} as const;
