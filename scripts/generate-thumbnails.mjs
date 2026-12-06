import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const IMG_DIR = path.join(process.cwd(), "public", "images");
fs.mkdirSync(IMG_DIR, { recursive: true });

function makeCardSvg({
  badge,
  titleLine1,
  titleLine2,
  subtitle,
  bgFrom,
  bgTo,
  accent,
  graphic,
}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${bgFrom}"/>
      <stop offset="100%" stop-color="${bgTo}"/>
    </linearGradient>
  </defs>
  <rect width="800" height="450" fill="url(#g)"/>
  <rect x="28" y="28" width="744" height="394" rx="16" fill="none" stroke="${accent}" stroke-opacity="0.35" stroke-width="2"/>
  <rect x="52" y="54" width="210" height="34" rx="6" fill="${accent}"/>
  <text x="157" y="76" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#0f172a">${badge}</text>
  <text x="52" y="148" font-family="Arial, sans-serif" font-size="36" font-weight="bold" fill="#ffffff">${titleLine1}</text>
  <text x="52" y="194" font-family="Arial, sans-serif" font-size="36" font-weight="bold" fill="${accent}">${titleLine2}</text>
  <text x="52" y="236" font-family="Arial, sans-serif" font-size="18" fill="#cbd5e1">${subtitle}</text>
  ${graphic}
</svg>`;
}

const THUMBNAILS = [
  {
    file: "thumb-autocad-canal-xsection.webp",
    svg: makeCardSvg({
      badge: "AUTOCAD + LISP",
      titleLine1: "Canal Cross Section",
      titleLine2: "in AutoCAD (HCXSEC)",
      subtitle: "Offsets, Reduced Levels &amp; Automated Polyline Plotting",
      bgFrom: "#1e1b4b",
      bgTo: "#0f172a",
      accent: "#38bdf8",
      graphic: `<polyline points="65,375 130,290 195,290 235,340 285,340 330,395 470,395 515,340 565,340 605,290 670,290 735,375" fill="none" stroke="#38bdf8" stroke-width="5" stroke-linejoin="round"/>
      <line x1="285" y1="340" x2="515" y2="340" stroke="#7dd3fc" stroke-width="2.5" stroke-dasharray="8 5"/>`,
    }),
  },
  {
    file: "thumb-level-book-excel.webp",
    svg: makeCardSvg({
      badge: "SURVEY LEVEL BOOK",
      titleLine1: "Field Level Book",
      titleLine2: "in Excel (HI &amp; Rise/Fall)",
      subtitle: "Automated BS, IS, FS &amp; Arithmetic Closure Checks",
      bgFrom: "#064e3b",
      bgTo: "#0f172a",
      accent: "#4ade80",
      graphic: `<rect x="52" y="270" width="696" height="122" rx="8" fill="#0f172a" fill-opacity="0.7" stroke="#4ade80" stroke-opacity="0.5"/>
      <text x="76" y="305" font-family="monospace" font-size="17" fill="#4ade80">BS      IS      FS      HI        RL       REMARKS</text>
      <text x="76" y="338" font-family="monospace" font-size="16" fill="#e2e8f0">1.450                   516.550   515.100  BM 101</text>
      <text x="76" y="368" font-family="monospace" font-size="16" fill="#e2e8f0">        2.120           516.550   514.430  RD 12+500 CL</text>`,
    }),
  },
  {
    file: "thumb-canal-discharge.webp",
    svg: makeCardSvg({
      badge: "FIELD HYDRAULICS",
      titleLine1: "Canal Water Discharge",
      titleLine2: "Velocity-Area (Q = A × V)",
      subtitle: "Current Meter 0.6D Soundings &amp; Manning Cross-Check",
      bgFrom: "#0c4a6e",
      bgTo: "#0f172a",
      accent: "#7dd3fc",
      graphic: `<polygon points="180,310 620,310 530,395 270,395" fill="#0284c7" fill-opacity="0.45" stroke="#7dd3fc" stroke-width="3"/>
      <path d="M 210 340 Q 260 328 310 340 T 410 340 T 510 340 T 590 340" fill="none" stroke="#bae6fd" stroke-width="3"/>`,
    }),
  },
  {
    file: "thumb-estimate-lead-rate.webp",
    svg: makeCardSvg({
      badge: "ESTIMATE &amp; BOQ",
      titleLine1: "Earthwork Lead &amp; Lift",
      titleLine2: "Rate Schedule Calculator",
      subtitle: "Borrow Pit Lead Chains &amp; Cost per 1,000 cu.ft",
      bgFrom: "#451a03",
      bgTo: "#0f172a",
      accent: "#fbbf24",
      graphic: `<rect x="52" y="275" width="696" height="110" rx="8" fill="#0f172a" fill-opacity="0.7" stroke="#fbbf24" stroke-opacity="0.5"/>
      <text x="80" y="318" font-family="monospace" font-size="18" fill="#fbbf24">Rate = Base + (Lead-100)/100 × ChainRate + Lift</text>
      <text x="80" y="356" font-family="monospace" font-size="16" fill="#e2e8f0">Cut Vol: 34,200 ft³  |  Fill Vol: 41,850 ft³  |  BOQ Ready</text>`,
    }),
  },
  {
    file: "thumb-civil-mcqs.webp",
    svg: makeCardSvg({
      badge: "EXAM &amp; INTERVIEW",
      titleLine1: "Civil &amp; Irrigation",
      titleLine2: "Engineering MCQs Quiz",
      subtitle: "Canal Design, Leveling, Lacey's Theory &amp; Concrete Lining",
      bgFrom: "#312e81",
      bgTo: "#0f172a",
      accent: "#a5b4fc",
      graphic: `<rect x="52" y="275" width="330" height="48" rx="8" fill="#1e293b" stroke="#64748b"/>
      <text x="72" y="305" font-family="Arial, sans-serif" font-size="16" fill="#e2e8f0">A) Hydraulic Radius R = A / P</text>
      <rect x="405" y="275" width="340" height="48" rx="8" fill="#065f46" stroke="#34d399"/>
      <text x="425" y="305" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#ecfdf5">✓ Correct Answer Verified</text>`,
    }),
  },
];

for (const t of THUMBNAILS) {
  const out = path.join(IMG_DIR, t.file);
  await sharp(Buffer.from(t.svg)).webp({ quality: 82 }).toFile(out);
  const stat = fs.statSync(out);
  console.log(`Generated ${t.file}: ${(stat.size / 1024).toFixed(1)} KB`);
}
