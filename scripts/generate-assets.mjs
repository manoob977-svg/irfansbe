import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import * as XLSX from "xlsx";

const ROOT = process.cwd();
const IMG_DIR = path.join(ROOT, "public", "images");
const DL_DIR = path.join(ROOT, "public", "downloads");

fs.mkdirSync(IMG_DIR, { recursive: true });
fs.mkdirSync(DL_DIR, { recursive: true });

/**
 * 1. Main Technical Diagram: canal-cross-section-diagram-bed-level-berm-side-slope.webp
 */
const canalDiagramSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
      <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" stroke-width="1"/>
    </pattern>
    <linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="#0284c7" stop-opacity="0.75"/>
    </linearGradient>
    <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
    </marker>
  </defs>

  <rect width="1200" height="630" fill="#f8fafc"/>
  <rect x="30" y="70" width="1140" height="510" fill="url(#grid)" stroke="#cbd5e1" stroke-width="1.5"/>

  <!-- Header Title -->
  <rect x="30" y="18" width="1140" height="44" rx="6" fill="#0f172a"/>
  <text x="50" y="46" font-family="Arial, sans-serif" font-size="19" font-weight="bold" fill="#ffffff">CANAL CROSS SECTION GEOMETRY — BED LEVEL, BERM, SIDE SLOPES &amp; FSL (RD 12+500)</text>

  <!-- Centerline -->
  <line x1="600" y1="85" x2="600" y2="555" stroke="#64748b" stroke-width="1.5" stroke-dasharray="8 6"/>
  <rect x="530" y="88" width="140" height="24" rx="4" fill="#f1f5f9" stroke="#94a3b8"/>
  <text x="600" y="104" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#334155">CENTERLINE (0.0 ft)</text>

  <!-- Water body (FSL to Bed) -->
  <polygon points="395,350 805,350 700,470 500,470" fill="url(#waterGrad)"/>

  <!-- Natural Surface Level (NSL) dashed green line -->
  <polyline points="60,400 320,392 600,388 880,395 1140,402" fill="none" stroke="#16a34a" stroke-width="3" stroke-dasharray="10 6"/>
  <text x="105" y="382" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#15803d">NSL (RL 515.10 ft)</text>

  <!-- Canal Design Profile -->
  <polyline points="60,400 140,240 245,240 315,350 395,350 500,470 700,470 805,350 885,350 955,240 1060,240 1140,402"
            fill="none" stroke="#0f172a" stroke-width="4" stroke-linejoin="round"/>

  <!-- FSL line -->
  <line x1="395" y1="350" x2="805" y2="350" stroke="#0369a1" stroke-width="2.5" stroke-dasharray="6 4"/>
  <text x="600" y="340" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#0369a1">FSL (Full Supply Level: 516.80 ft)</text>
  <polygon points="600,350 594,338 606,338" fill="#0369a1"/>

  <!-- CBL Callout -->
  <text x="192" y="226" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#0f172a">CBL / Bank Top (518.80 ft)</text>
  <text x="1008" y="226" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#0f172a">CBL / Bank Top (518.80 ft)</text>

  <!-- Bank Top Width dimension -->
  <line x1="145" y1="262" x2="240" y2="262" stroke="#0f172a" stroke-width="1.5" marker-start="url(#arrow)" marker-end="url(#arrow)"/>
  <text x="192" y="280" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#334155">Top Width (12 ft)</text>

  <!-- Berm Width callouts -->
  <line x1="318" y1="322" x2="392" y2="322" stroke="#b45309" stroke-width="2" marker-start="url(#arrow)" marker-end="url(#arrow)"/>
  <text x="355" y="312" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#b45309">Berm (6 ft)</text>

  <line x1="808" y1="322" x2="882" y2="322" stroke="#b45309" stroke-width="2" marker-start="url(#arrow)" marker-end="url(#arrow)"/>
  <text x="845" y="312" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#b45309">Berm (6 ft)</text>

  <!-- Bed Width dimension -->
  <line x1="504" y1="505" x2="696" y2="505" stroke="#0f172a" stroke-width="2" marker-start="url(#arrow)" marker-end="url(#arrow)"/>
  <text x="600" y="528" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#0f172a">Bed Width = 16.0 ft | Bed Level = 512.40 ft</text>

  <!-- Side Slope labels -->
  <rect x="408" y="415" width="90" height="24" rx="4" fill="#ffffff" stroke="#0284c7"/>
  <text x="453" y="432" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#0369a1">Slope 1.5:1</text>

  <rect x="702" y="415" width="90" height="24" rx="4" fill="#ffffff" stroke="#0284c7"/>
  <text x="747" y="432" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#0369a1">Slope 1.5:1</text>

  <!-- Freeboard vertical arrow -->
  <line x1="935" y1="242" x2="935" y2="348" stroke="#dc2626" stroke-width="2" marker-start="url(#arrow)" marker-end="url(#arrow)"/>
  <text x="945" y="300" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#dc2626">Freeboard (2.0 ft)</text>

  <!-- Cut & Fill legend box -->
  <rect x="48" y="512" width="380" height="54" rx="6" fill="#ffffff" stroke="#cbd5e1"/>
  <line x1="65" y1="532" x2="100" y2="532" stroke="#0f172a" stroke-width="3.5"/>
  <text x="110" y="536" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#0f172a">Design Canal Section (Cut below NSL, Fill above NSL)</text>
  <line x1="65" y1="552" x2="100" y2="552" stroke="#16a34a" stroke-width="3" stroke-dasharray="8 4"/>
  <text x="110" y="556" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#15803d">Existing Ground Profile (NSL Survey Levels)</text>
</svg>`;

/**
 * 2. Excel XY Scatter Plot Preview: excel-xy-scatter-canal-profile-preview.webp
 */
const excelPreviewSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="620" viewBox="0 0 1200 620">
  <rect width="1200" height="620" fill="#f1f5f9"/>
  <!-- Excel Window Header -->
  <rect x="24" y="20" width="1152" height="578" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
  <rect x="24" y="20" width="1152" height="46" rx="10" fill="#166534"/>
  <text x="48" y="49" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="#ffffff">Excel Canal X-Section Sheet — Offset (X) vs Reduced Level (Y) Scatter Chart</text>

  <!-- Left Spreadsheet Table Mock -->
  <rect x="44" y="84" width="430" height="488" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <rect x="44" y="84" width="430" height="36" fill="#e2e8f0"/>
  <text x="64" y="107" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#0f172a">Offset (X)</text>
  <text x="175" y="107" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#0f172a">NSL RL (Y1)</text>
  <text x="295" y="107" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#0f172a">Design RL (Y2)</text>

  <g font-family="monospace" font-size="13" fill="#1e293b">
    <text x="68" y="148">-42.0</text><text x="180" y="148">515.35</text><text x="305" y="148">515.35</text>
    <text x="68" y="182">-36.8</text><text x="180" y="182">515.28</text><text x="305" y="182">518.80</text>
    <text x="68" y="216">-24.8</text><text x="180" y="216">515.22</text><text x="305" y="216">518.80</text>
    <text x="68" y="250">-20.6</text><text x="180" y="250">515.16</text><text x="305" y="250">516.80</text>
    <text x="68" y="284">-14.6</text><text x="180" y="284">515.15</text><text x="305" y="284">516.80</text>
    <text x="68" y="318">-8.0</text><text x="180" y="318">515.14</text><text x="305" y="318">512.40</text>
    <text x="68" y="352">0.0</text><text x="180" y="352">515.10</text><text x="305" y="352">512.40</text>
    <text x="68" y="386">+8.0</text><text x="180" y="386">515.05</text><text x="305" y="386">512.40</text>
    <text x="68" y="420">+14.6</text><text x="180" y="420">515.02</text><text x="305" y="420">516.80</text>
    <text x="68" y="454">+20.6</text><text x="180" y="454">515.00</text><text x="305" y="454">516.80</text>
    <text x="68" y="488">+24.8</text><text x="180" y="488">514.98</text><text x="305" y="488">518.80</text>
    <text x="68" y="522">+36.8</text><text x="180" y="522">514.96</text><text x="305" y="522">518.80</text>
    <text x="68" y="556">+42.0</text><text x="180" y="556">514.95</text><text x="305" y="556">514.95</text>
  </g>

  <!-- Right Scatter Chart Preview -->
  <rect x="498" y="84" width="654" height="488" rx="6" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="825" y="114" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#0f172a">Excel Scatter Chart: RD 12+500 Canal Profile</text>

  <!-- Chart Grid -->
  <g stroke="#e2e8f0" stroke-width="1">
    <line x1="550" y1="160" x2="1120" y2="160"/>
    <line x1="550" y1="230" x2="1120" y2="230"/>
    <line x1="550" y1="300" x2="1120" y2="300"/>
    <line x1="550" y1="370" x2="1120" y2="370"/>
    <line x1="550" y1="440" x2="1120" y2="440"/>
    <line x1="550" y1="510" x2="1120" y2="510"/>
  </g>

  <!-- Y Axis Labels -->
  <g font-family="monospace" font-size="12" fill="#475569" text-anchor="end">
    <text x="542" y="164">520.0</text>
    <text x="542" y="234">518.0</text>
    <text x="542" y="304">516.0</text>
    <text x="542" y="374">514.0</text>
    <text x="542" y="444">512.0</text>
    <text x="542" y="514">510.0</text>
  </g>

  <!-- NSL series (green) -->
  <polyline points="580,322 700,327 835,331 970,334 1090,336" fill="none" stroke="#16a34a" stroke-width="3" stroke-dasharray="8 5"/>
  <!-- Design series (blue/navy) -->
  <polyline points="580,322 615,202 695,202 725,272 765,272 805,426 865,426 905,272 945,272 975,202 1055,202 1090,336"
            fill="none" stroke="#0284c7" stroke-width="3.5"/>

  <!-- Legend -->
  <rect x="650" y="490" width="370" height="36" rx="4" fill="#f8fafc" stroke="#cbd5e1"/>
  <line x1="670" y1="508" x2="705" y2="508" stroke="#0284c7" stroke-width="3.5"/>
  <text x="712" y="512" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#0f172a">Design Section</text>
  <line x1="840" y1="508" x2="875" y2="508" stroke="#16a34a" stroke-width="3" stroke-dasharray="6 4"/>
  <text x="882" y="512" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#15803d">Existing NSL</text>
</svg>`;

/**
 * 3. YouTube Video Tutorial Thumbnail Cover: youtube-canal-cross-section-tutorial-cover.webp
 */
const youtubeCoverSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#0c4a6e"/>
    </linearGradient>
  </defs>
  <rect width="1280" height="720" fill="url(#bg)"/>
  <rect x="55" y="55" width="1170" height="610" rx="18" fill="none" stroke="#38bdf8" stroke-opacity="0.35" stroke-width="3"/>

  <rect x="95" y="100" width="340" height="44" rx="8" fill="#0284c7"/>
  <text x="265" y="129" text-anchor="middle" font-family="Arial, sans-serif" font-size="20" font-weight="bold" fill="#ffffff">HYDRO-CROSS FIELD TUTORIAL</text>

  <text x="95" y="235" font-family="Arial, sans-serif" font-size="56" font-weight="bold" fill="#ffffff">HOW TO DRAW CANAL</text>
  <text x="95" y="305" font-family="Arial, sans-serif" font-size="56" font-weight="bold" fill="#38bdf8">CROSS SECTION IN EXCEL</text>
  <text x="95" y="365" font-family="Arial, sans-serif" font-size="26" fill="#cbd5e1">RD Chainage, Offsets, Reduced Levels &amp; Cut/Fill Quantity</text>

  <!-- Mini canal graphic -->
  <polyline points="110,560 190,445 270,445 330,520 390,520 450,605 630,605 690,520 750,520 810,445 890,445 970,560"
            fill="none" stroke="#38bdf8" stroke-width="6" stroke-linejoin="round"/>
  <line x1="390" y1="520" x2="690" y2="520" stroke="#7dd3fc" stroke-width="3" stroke-dasharray="10 6"/>
  <line x1="110" y1="540" x2="970" y2="540" stroke="#4ade80" stroke-width="4" stroke-dasharray="14 8"/>

  <text x="1030" y="610" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#facc15">FREE .XLSX + .LSP</text>
</svg>`;

/**
 * 4. Author avatar badge: author-irfan-sbe.webp
 */
const authorSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256">
  <defs>
    <linearGradient id="ag" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0369a1"/>
      <stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>
  </defs>
  <rect width="256" height="256" rx="128" fill="url(#ag)"/>
  <circle cx="128" cy="96" r="42" fill="#e0f2fe"/>
  <path d="M 52 216 C 52 164, 204 164, 204 216" fill="#bae6fd"/>
  <!-- Hard hat accent -->
  <path d="M 80 84 C 82 48, 174 48, 176 84 Z" fill="#facc15"/>
  <rect x="72" y="80" width="112" height="10" rx="5" fill="#eab308"/>
</svg>`;

async function generateImages() {
  const specs = [
    {
      name: "canal-cross-section-diagram-bed-level-berm-side-slope.webp",
      svg: canalDiagramSvg,
      quality: 82,
    },
    {
      name: "excel-xy-scatter-canal-profile-preview.webp",
      svg: excelPreviewSvg,
      quality: 82,
    },
    {
      name: "youtube-canal-cross-section-tutorial-cover.webp",
      svg: youtubeCoverSvg,
      quality: 80,
    },
    {
      name: "author-irfan-sbe.webp",
      svg: authorSvg,
      quality: 85,
    },
  ];

  for (const s of specs) {
    const outPath = path.join(IMG_DIR, s.name);
    await sharp(Buffer.from(s.svg)).webp({ quality: s.quality }).toFile(outPath);
    const stat = fs.statSync(outPath);
    console.log(`Generated ${s.name}: ${(stat.size / 1024).toFixed(1)} KB`);
  }
}

function generateDownloads() {
  // 1. Multi-sheet XLSX workbook
  const wb = XLSX.utils.book_new();

  const surveySheetData = [
    ["HYDROCROSS - CANAL CROSS SECTION FIELD SURVEY & PLOTTING SHEET"],
    ["Project: Distributary Canal Remodeling", "", "RD: 12+500", "", "Bed Level (ft):", 512.4],
    ["Bed Width (ft):", 16, "FSL (ft):", 516.8, "CBL (ft):", 518.8],
    ["Inner Slope (H:1):", 1.5, "Berm Width (ft):", 6, "Bank Top (ft):", 12],
    [],
    ["Point Description", "Offset X (ft)", "Existing NSL (ft)", "Design RL (ft)", "FSL Line (ft)", "Cut/Fill Diff (ft)"],
    ["Left Outer Toe", -42.0, 515.35, 515.35, null, 0],
    ["Left Bank Outer Edge", -36.8, 515.28, 518.8, null, 3.52],
    ["Left Bank Inner Crest", -24.8, 515.22, 518.8, null, 3.58],
    ["Left Berm Outer", -20.6, 515.16, 516.8, null, 1.64],
    ["Left Berm Inner", -14.6, 515.15, 516.8, 516.8, 1.65],
    ["Left Bed Corner", -8.0, 515.14, 512.4, 516.8, -2.74],
    ["Centerline (CL)", 0.0, 515.1, 512.4, 516.8, -2.7],
    ["Right Bed Corner", 8.0, 515.05, 512.4, 516.8, -2.65],
    ["Right Berm Inner", 14.6, 515.02, 516.8, 516.8, 1.78],
    ["Right Berm Outer", 20.6, 515.0, 516.8, null, 1.8],
    ["Right Bank Inner Crest", 24.8, 514.98, 518.8, null, 3.82],
    ["Right Bank Outer Edge", 36.8, 514.96, 518.8, null, 3.84],
    ["Right Outer Toe", 42.0, 514.95, 514.95, null, 0],
  ];

  const wsSurvey = XLSX.utils.aoa_to_sheet(surveySheetData);
  wsSurvey["!cols"] = [
    { wch: 24 },
    { wch: 14 },
    { wch: 16 },
    { wch: 14 },
    { wch: 14 },
    { wch: 18 },
  ];
  XLSX.utils.book_append_sheet(wb, wsSurvey, "RD_12+500_Profile");

  const earthworkSheetData = [
    ["EARTHWORK QUANTITY SHEET (AVERAGE END-AREA METHOD)"],
    ["RD Station", "Chainage (ft)", "Cut Area (sq.ft)", "Fill Area (sq.ft)", "Interval (ft)", "Cut Volume (cu.ft)", "Fill Volume (cu.ft)"],
    ["RD 12+000", 12000, 68.4, 79.2, 0, 0, 0],
    ["RD 12+500", 12500, 64.8, 86.4, 500, { f: "((C3+C4)/2)*E4" }, { f: "((D3+D4)/2)*E4" }],
    ["RD 13+000", 13000, 81.2, 69.5, 500, { f: "((C4+C5)/2)*E5" }, { f: "((D4+D5)/2)*E5" }],
    ["TOTAL", "", "", "", { f: "SUM(E3:E5)" }, { f: "SUM(F3:F5)" }, { f: "SUM(G3:G5)" }],
  ];
  const wsEarth = XLSX.utils.aoa_to_sheet(earthworkSheetData);
  wsEarth["!cols"] = [
    { wch: 14 },
    { wch: 14 },
    { wch: 16 },
    { wch: 16 },
    { wch: 14 },
    { wch: 18 },
    { wch: 18 },
  ];
  XLSX.utils.book_append_sheet(wb, wsEarth, "Earthwork_Summary");

  const xlsxOut = path.join(DL_DIR, "HydroCross-Canal-Cross-Section-Template.xlsx");
  XLSX.writeFile(wb, xlsxOut);
  console.log("Generated HydroCross-Canal-Cross-Section-Template.xlsx");

  // 2. Clean CSV sample
  const csvRows = [
    "Point,Offset_ft,NSL_ft,Design_RL_ft,FSL_ft",
    "Left Outer Toe,-42.0,515.35,515.35,",
    "Left Bank Outer Edge,-36.8,515.28,518.80,",
    "Left Bank Inner Crest,-24.8,515.22,518.80,",
    "Left Berm Outer,-20.6,515.16,516.80,",
    "Left Berm Inner,-14.6,515.15,516.80,516.80",
    "Left Bed Corner,-8.0,515.14,512.40,516.80",
    "Centerline,0.0,515.10,512.40,516.80",
    "Right Bed Corner,8.0,515.05,512.40,516.80",
    "Right Berm Inner,14.6,515.02,516.80,516.80",
    "Right Berm Outer,20.6,515.00,516.80,",
    "Right Bank Inner Crest,24.8,514.98,518.80,",
    "Right Bank Outer Edge,36.8,514.96,518.80,",
    "Right Outer Toe,42.0,514.95,514.95,",
  ].join("\n");
  fs.writeFileSync(path.join(DL_DIR, "HydroCross-Canal-Cross-Section-Sample.csv"), csvRows, "utf8");

  // 3. AutoCAD LISP script for drawing canal cross-sections
  const lspCode = `; HydroCross AutoCAD LISP — Draw Canal Cross Section from Offset & RL Pairs
; Usage: APPLOAD this file, then type HCXSEC in the AutoCAD command line.
(defun c:HCXSEC (/ bw bl fsl cbl ss berm bankw halfb innerh x1 x2 x3 x4)
  (setq bw (getreal "\\nEnter Bed Width (ft): "))
  (setq bl (getreal "\\nEnter Bed Level RL (ft): "))
  (setq fsl (getreal "\\nEnter Full Supply Level RL (ft): "))
  (setq cbl (getreal "\\nEnter Canal Bank Level RL (ft): "))
  (setq ss (getreal "\\nEnter Inner Side Slope (e.g., 1.5 for 1.5:1): "))
  (setq berm (getreal "\\nEnter Berm Width (ft): "))
  (setq bankw (getreal "\\nEnter Bank Top Width (ft): "))

  (setq halfb (/ bw 2.0))
  (setq innerh (* (- fsl bl) ss))
  (setq x1 (+ halfb innerh))
  (setq x2 (+ x1 berm))
  (setq x3 (+ x2 (* (- cbl fsl) ss)))
  (setq x4 (+ x3 bankw))

  (command "_.PLINE"
    (list (- x4) cbl)
    (list (- x3) cbl)
    (list (- x2) fsl)
    (list (- x1) fsl)
    (list (- halfb) bl)
    (list halfb bl)
    (list x1 fsl)
    (list x2 fsl)
    (list x3 cbl)
    (list x4 cbl)
    ""
  )
  (command "_.LINE" (list (- x1) fsl) (list x1 fsl) "")
  (princ "\\nHydroCross: Canal cross section plotted successfully.")
  (princ)
)
`;
  fs.writeFileSync(path.join(DL_DIR, "HydroCross-Draw-Canal-XSection.lsp"), lspCode, "utf8");
  console.log("Generated CSV and AutoLISP downloads.");
}

await generateImages();
generateDownloads();
