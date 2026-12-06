export interface SurveyStationRow {
  rd: string;
  chainageFt: number;
  offsetFt: number;
  pointLabel: string;
  nslFt: number;
  designRlFt: number;
}

export interface CanalDesignParams {
  rdLabel: string;
  bedWidthFt: number;
  bedLevelFt: number;
  fslFt: number;
  cblFt: number;
  waterSideSlope: number; // H:1 for water section (Bed to FSL/Berm, e.g. 0.5)
  innerSideSlope: number; // H:1 for bank inner slope (Berm to CBL, e.g. 1.5)
  outerSideSlope: number; // H:1 for bank outer slope (CBL to NSL Toe, e.g. 1.5)
  bermWidthFt: number;
  bankTopWidthFt: number;
  nslCenterFt: number;
  nslLeftToeFt: number;
  nslRightToeFt: number;
}

export const DEFAULT_CANAL_PARAMS: CanalDesignParams = {
  rdLabel: "RD 12+500",
  bedWidthFt: 16,
  bedLevelFt: 512.4,
  fslFt: 516.8,
  cblFt: 518.8,
  waterSideSlope: 0.5,
  innerSideSlope: 1.5,
  outerSideSlope: 1.5,
  bermWidthFt: 6,
  bankTopWidthFt: 12,
  nslCenterFt: 515.1,
  nslLeftToeFt: 515.35,
  nslRightToeFt: 514.95,
};

export interface RdDataset {
  rd: string;
  chainageFt: number;
  bedLevelFt: number;
  fslFt: number;
  cblFt: number;
  bedWidthFt: number;
  waterSlope: number;
  innerSlope: number;
  outerSlope: number;
  bermWidthFt: number;
  bankTopWidthFt: number;
  points: {
    offsetFt: number;
    label: string;
    nslFt: number;
  }[];
}

export const SAMPLE_RD_DATASETS: RdDataset[] = [
  {
    rd: "RD 12+000",
    chainageFt: 12000,
    bedLevelFt: 512.5,
    fslFt: 516.9,
    cblFt: 518.9,
    bedWidthFt: 16,
    waterSlope: 0.5,
    innerSlope: 1.5,
    outerSlope: 1.5,
    bermWidthFt: 6,
    bankTopWidthFt: 12,
    points: [
      { offsetFt: -45, label: "Left Outer Toe / Borrow", nslFt: 515.55 },
      { offsetFt: -36, label: "Left Bank Outer Edge", nslFt: 515.48 },
      { offsetFt: -24, label: "Left Bank Inner Crest", nslFt: 515.42 },
      { offsetFt: -17.6, label: "Left Berm Edge", nslFt: 515.38 },
      { offsetFt: -8, label: "Left Bed Corner", nslFt: 515.3 },
      { offsetFt: 0, label: "Centerline (CL)", nslFt: 515.25 },
      { offsetFt: 8, label: "Right Bed Corner", nslFt: 515.22 },
      { offsetFt: 17.6, label: "Right Berm Edge", nslFt: 515.18 },
      { offsetFt: 24, label: "Right Bank Inner Crest", nslFt: 515.12 },
      { offsetFt: 36, label: "Right Bank Outer Edge", nslFt: 515.05 },
      { offsetFt: 45, label: "Right Outer Toe", nslFt: 514.98 },
    ],
  },
  {
    rd: "RD 12+500",
    chainageFt: 12500,
    bedLevelFt: 512.4,
    fslFt: 516.8,
    cblFt: 518.8,
    bedWidthFt: 16,
    waterSlope: 0.5,
    innerSlope: 1.5,
    outerSlope: 1.5,
    bermWidthFt: 6,
    bankTopWidthFt: 12,
    points: [
      { offsetFt: -45, label: "Left Outer Toe / Borrow", nslFt: 515.35 },
      { offsetFt: -36, label: "Left Bank Outer Edge", nslFt: 515.28 },
      { offsetFt: -24, label: "Left Bank Inner Crest", nslFt: 515.22 },
      { offsetFt: -17.6, label: "Left Berm Edge", nslFt: 515.16 },
      { offsetFt: -8, label: "Left Bed Corner", nslFt: 515.14 },
      { offsetFt: 0, label: "Centerline (CL)", nslFt: 515.1 },
      { offsetFt: 8, label: "Right Bed Corner", nslFt: 515.05 },
      { offsetFt: 17.6, label: "Right Berm Edge", nslFt: 515.02 },
      { offsetFt: 24, label: "Right Bank Inner Crest", nslFt: 514.98 },
      { offsetFt: 36, label: "Right Bank Outer Edge", nslFt: 514.96 },
      { offsetFt: 45, label: "Right Outer Toe", nslFt: 514.95 },
    ],
  },
  {
    rd: "RD 13+000",
    chainageFt: 13000,
    bedLevelFt: 512.3,
    fslFt: 516.7,
    cblFt: 518.7,
    bedWidthFt: 16,
    waterSlope: 0.5,
    innerSlope: 1.5,
    outerSlope: 1.5,
    bermWidthFt: 6,
    bankTopWidthFt: 12,
    points: [
      { offsetFt: -45, label: "Left Outer Toe / Borrow", nslFt: 515.95 },
      { offsetFt: -36, label: "Left Bank Outer Edge", nslFt: 515.9 },
      { offsetFt: -24, label: "Left Bank Inner Crest", nslFt: 515.86 },
      { offsetFt: -17.6, label: "Left Berm Edge", nslFt: 515.82 },
      { offsetFt: -8, label: "Left Bed Corner", nslFt: 515.78 },
      { offsetFt: 0, label: "Centerline (CL)", nslFt: 515.75 },
      { offsetFt: 8, label: "Right Bed Corner", nslFt: 515.72 },
      { offsetFt: 17.6, label: "Right Berm Edge", nslFt: 515.68 },
      { offsetFt: 24, label: "Right Bank Inner Crest", nslFt: 515.65 },
      { offsetFt: 36, label: "Right Bank Outer Edge", nslFt: 515.62 },
      { offsetFt: 45, label: "Right Outer Toe", nslFt: 515.58 },
    ],
  },
];

export interface ProfilePoint {
  x: number;
  y: number;
  label: string;
}

export interface CanalGeometryResult {
  designProfile: ProfilePoint[];
  nslProfile: ProfilePoint[];
  fslLine: ProfilePoint[];
  cutAreaSqFt: number;
  fillAreaSqFt: number;
  netBalanceSqFt: number;
  fullSupplyDepthFt: number;
  freeboardFt: number;
  waterTopWidthFt: number;
  wettedPerimeterFt: number;
  hydraulicAreaSqFt: number;
  hydraulicRadiusFt: number;
  totalLandWidthFt: number;
}

/**
 * Computes trapezoidal canal cross-section coordinates (for Excel X-Y scatter plot),
 * hydraulic properties, and cut/fill cross-sectional areas by numerical integration.
 */
export function computeCanalGeometry(params: CanalDesignParams): CanalGeometryResult {
  const {
    bedWidthFt,
    bedLevelFt,
    fslFt,
    cblFt,
    waterSideSlope,
    innerSideSlope,
    outerSideSlope,
    bermWidthFt,
    bankTopWidthFt,
    nslCenterFt,
    nslLeftToeFt,
    nslRightToeFt,
  } = params;

  const halfBed = bedWidthFt / 2;
  const fullSupplyDepthFt = Math.max(0.1, fslFt - bedLevelFt);
  const freeboardFt = Math.max(0, cblFt - fslFt);

  // Standard irrigation section: water prism rises from Bed Level to FSL/Berm at waterSideSlope (0.5:1),
  // then berm, then bank inner slope (1.5:1) to CBL, and bank outer slope (1.5:1) to NSL toe.
  const bermLevelFt = fslFt;
  const innerHoriz = (bermLevelFt - bedLevelFt) * waterSideSlope;
  const xInnerTop = halfBed + innerHoriz;
  const xBermOuter = xInnerTop + bermWidthFt;

  const bankRise = Math.max(0.2, cblFt - bermLevelFt);
  const bankInnerSlopeHoriz = bankRise * innerSideSlope;
  const xBankInnerCrest = xBermOuter + bankInnerSlopeHoriz;
  const xBankOuterCrest = xBankInnerCrest + bankTopWidthFt;

  const avgOuterToeNsl = (nslLeftToeFt + nslRightToeFt) / 2;
  const leftDrop = Math.max(0.5, cblFt - nslLeftToeFt);
  const rightDrop = Math.max(0.5, cblFt - nslRightToeFt);

  const xLeftOuterToe = -(xBankOuterCrest + leftDrop * outerSideSlope);
  const xRightOuterToe = xBankOuterCrest + rightDrop * outerSideSlope;

  const designProfile: ProfilePoint[] = [
    { x: Number(xLeftOuterToe.toFixed(2)), y: Number(nslLeftToeFt.toFixed(2)), label: "Left Outer Toe" },
    { x: Number((-xBankOuterCrest).toFixed(2)), y: Number(cblFt.toFixed(2)), label: "Left Bank Outer Edge" },
    { x: Number((-xBankInnerCrest).toFixed(2)), y: Number(cblFt.toFixed(2)), label: "Left Bank Inner Crest" },
    { x: Number((-xBermOuter).toFixed(2)), y: Number(bermLevelFt.toFixed(2)), label: "Left Berm Outer" },
    { x: Number((-xInnerTop).toFixed(2)), y: Number(bermLevelFt.toFixed(2)), label: "Left Berm Inner" },
    { x: Number((-halfBed).toFixed(2)), y: Number(bedLevelFt.toFixed(2)), label: "Left Bed Corner" },
    { x: Number(halfBed.toFixed(2)), y: Number(bedLevelFt.toFixed(2)), label: "Right Bed Corner" },
    { x: Number(xInnerTop.toFixed(2)), y: Number(bermLevelFt.toFixed(2)), label: "Right Berm Inner" },
    { x: Number(xBermOuter.toFixed(2)), y: Number(bermLevelFt.toFixed(2)), label: "Right Berm Outer" },
    { x: Number(xBankInnerCrest.toFixed(2)), y: Number(cblFt.toFixed(2)), label: "Right Bank Inner Crest" },
    { x: Number(xBankOuterCrest.toFixed(2)), y: Number(cblFt.toFixed(2)), label: "Right Bank Outer Edge" },
    { x: Number(xRightOuterToe.toFixed(2)), y: Number(nslRightToeFt.toFixed(2)), label: "Right Outer Toe" },
  ];

  const nslProfile: ProfilePoint[] = [
    { x: Number(xLeftOuterToe.toFixed(2)), y: Number(nslLeftToeFt.toFixed(2)), label: "NSL Left Toe" },
    { x: 0, y: Number(nslCenterFt.toFixed(2)), label: "NSL Centerline" },
    { x: Number(xRightOuterToe.toFixed(2)), y: Number(nslRightToeFt.toFixed(2)), label: "NSL Right Toe" },
  ];

  const fslLine: ProfilePoint[] = [
    { x: Number((-xInnerTop).toFixed(2)), y: Number(fslFt.toFixed(2)), label: "FSL Left" },
    { x: Number(xInnerTop.toFixed(2)), y: Number(fslFt.toFixed(2)), label: "FSL Right" },
  ];

  // Linear interpolation helper for piecewise linear profiles
  const interpY = (pts: ProfilePoint[], x: number): number => {
    if (x <= pts[0].x) return pts[0].y;
    if (x >= pts[pts.length - 1].x) return pts[pts.length - 1].y;
    for (let i = 0; i < pts.length - 1; i++) {
      const p1 = pts[i];
      const p2 = pts[i + 1];
      if (x >= p1.x && x <= p2.x) {
        const dx = p2.x - p1.x;
        if (dx === 0) return p1.y;
        const t = (x - p1.x) / dx;
        return p1.y + t * (p2.y - p1.y);
      }
    }
    return pts[pts.length - 1].y;
  };

  // Numerical integration (trapezoidal strips every 0.25 ft) for accurate Cut & Fill area
  const minX = xLeftOuterToe;
  const maxX = xRightOuterToe;
  const steps = 400;
  const dx = (maxX - minX) / steps;
  let cutAreaSqFt = 0;
  let fillAreaSqFt = 0;

  for (let i = 0; i < steps; i++) {
    const xMid = minX + (i + 0.5) * dx;
    const yDesign = interpY(designProfile, xMid);
    const yNsl = interpY(nslProfile, xMid);
    const diff = yDesign - yNsl;
    if (diff < 0) {
      cutAreaSqFt += Math.abs(diff) * dx;
    } else {
      fillAreaSqFt += diff * dx;
    }
  }

  // Hydraulic section properties at FSL (using waterSideSlope)
  const waterTopWidthFt = bedWidthFt + 2 * waterSideSlope * fullSupplyDepthFt;
  const hydraulicAreaSqFt = (bedWidthFt + waterSideSlope * fullSupplyDepthFt) * fullSupplyDepthFt;
  const wettedPerimeterFt =
    bedWidthFt + 2 * fullSupplyDepthFt * Math.sqrt(1 + waterSideSlope * waterSideSlope);
  const hydraulicRadiusFt = hydraulicAreaSqFt / wettedPerimeterFt;
  const totalLandWidthFt = xRightOuterToe - xLeftOuterToe + Math.max(0, avgOuterToeNsl - avgOuterToeNsl);

  return {
    designProfile,
    nslProfile,
    fslLine,
    cutAreaSqFt: Number(cutAreaSqFt.toFixed(2)),
    fillAreaSqFt: Number(fillAreaSqFt.toFixed(2)),
    netBalanceSqFt: Number((cutAreaSqFt - fillAreaSqFt).toFixed(2)),
    fullSupplyDepthFt: Number(fullSupplyDepthFt.toFixed(2)),
    freeboardFt: Number(freeboardFt.toFixed(2)),
    waterTopWidthFt: Number(waterTopWidthFt.toFixed(2)),
    wettedPerimeterFt: Number(wettedPerimeterFt.toFixed(2)),
    hydraulicAreaSqFt: Number(hydraulicAreaSqFt.toFixed(2)),
    hydraulicRadiusFt: Number(hydraulicRadiusFt.toFixed(2)),
    totalLandWidthFt: Number(totalLandWidthFt.toFixed(2)),
  };
}

export function computePrismoidalOrAverageVolume(
  area1SqFt: number,
  area2SqFt: number,
  distanceFt: number
): { avgEndAreaCuFt: number; avgEndAreaCuM: number } {
  const avgEndAreaCuFt = ((area1SqFt + area2SqFt) / 2) * distanceFt;
  const avgEndAreaCuM = avgEndAreaCuFt * 0.0283168;
  return {
    avgEndAreaCuFt: Number(avgEndAreaCuFt.toFixed(1)),
    avgEndAreaCuM: Number(avgEndAreaCuM.toFixed(2)),
  };
}
