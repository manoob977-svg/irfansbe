"use client";

import { useMemo, useState } from "react";
import { Download, RotateCcw, Sliders } from "lucide-react";
import {
  CanalDesignParams,
  computeCanalGeometry,
  computePrismoidalOrAverageVolume,
  DEFAULT_CANAL_PARAMS,
} from "@/lib/canal-data";

export function CanalCrossSectionPlotter({ compact = false }: { compact?: boolean }) {
  const [params, setParams] = useState<CanalDesignParams>(DEFAULT_CANAL_PARAMS);
  const [reachLengthFt, setReachLengthFt] = useState<number>(500);
  const [trueScale, setTrueScale] = useState<boolean>(true);

  const result = useMemo(() => computeCanalGeometry(params), [params]);
  const volume = useMemo(
    () => ({
      cut: computePrismoidalOrAverageVolume(result.cutAreaSqFt, result.cutAreaSqFt, reachLengthFt),
      fill: computePrismoidalOrAverageVolume(result.fillAreaSqFt, result.fillAreaSqFt, reachLengthFt),
    }),
    [result.cutAreaSqFt, result.fillAreaSqFt, reachLengthFt]
  );

  // SVG coordinate transform (1:1 true scale by default so 1.5:1 slopes render at true angle)
  const svgW = 860;
  const svgH = trueScale ? 240 : 380;
  const padX = 56;
  const padY = 40;

  const allX = result.designProfile.map((p) => p.x);
  const allY = [
    ...result.designProfile.map((p) => p.y),
    ...result.nslProfile.map((p) => p.y),
    params.cblFt + 0.8,
    params.bedLevelFt - 1.2,
  ];
  const minX = Math.min(...allX);
  const maxX = Math.max(...allX);
  const minY = Math.min(...allY);
  const maxY = Math.max(...allY);

  const spanX = Math.max(1, maxX - minX);
  const spanY = Math.max(0.5, maxY - minY);
  const availW = svgW - padX * 2;
  const availH = svgH - padY * 2;
  const uniformScale = Math.min(availW / spanX, availH / spanY);
  const scaleX = trueScale ? uniformScale : availW / spanX;
  const scaleY = trueScale ? uniformScale : availH / spanY;
  const offsetX = padX + (availW - spanX * scaleX) / 2;
  const offsetY = padY + (availH - spanY * scaleY) / 2;

  const mapX = (x: number) => offsetX + (x - minX) * scaleX;
  const mapY = (y: number) => svgH - offsetY - (y - minY) * scaleY;

  const designPolyline = result.designProfile
    .map((p) => `${mapX(p.x).toFixed(1)},${mapY(p.y).toFixed(1)}`)
    .join(" ");
  const nslPolyline = result.nslProfile
    .map((p) => `${mapX(p.x).toFixed(1)},${mapY(p.y).toFixed(1)}`)
    .join(" ");

  const waterPolygon = [
    `${mapX(result.fslLine[0].x).toFixed(1)},${mapY(result.fslLine[0].y).toFixed(1)}`,
    `${mapX(result.fslLine[1].x).toFixed(1)},${mapY(result.fslLine[1].y).toFixed(1)}`,
    `${mapX(params.bedWidthFt / 2).toFixed(1)},${mapY(params.bedLevelFt).toFixed(1)}`,
    `${mapX(-params.bedWidthFt / 2).toFixed(1)},${mapY(params.bedLevelFt).toFixed(1)}`,
  ].join(" ");

  const updateNum = (field: keyof CanalDesignParams, value: string) => {
    const parsed = parseFloat(value);
    if (!Number.isNaN(parsed)) {
      setParams((prev) => ({ ...prev, [field]: parsed }));
    }
  };

  const downloadCsvCoordinates = () => {
    const lines = [
      `RD,${params.rdLabel}`,
      `Bed Width (ft),${params.bedWidthFt},Bed Level (ft),${params.bedLevelFt},FSL (ft),${params.fslFt},CBL (ft),${params.cblFt}`,
      `Cut Area (sq.ft),${result.cutAreaSqFt},Fill Area (sq.ft),${result.fillAreaSqFt}`,
      "",
      "Point Label,Offset X (ft),Design RL (ft)",
      ...result.designProfile.map((p) => `"${p.label}",${p.x},${p.y}`),
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${params.rdLabel.replace(/\s+/g, "_")}-canal-xsection.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
            <Sliders className="h-3.5 w-3.5" />
            Live Cross-Section &amp; Earthwork Plotter
          </span>
          <h3 className="mt-0.5 text-lg font-bold text-slate-900 dark:text-white">
            Interactive Canal Section Generator ({params.rdLabel})
          </h3>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTrueScale((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {trueScale ? "True 1:1 Scale" : "Vertical Zoom"}
          </button>
          <button
            type="button"
            onClick={() => setParams(DEFAULT_CANAL_PARAMS)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
          <button
            type="button"
            onClick={downloadCsvCoordinates}
            className="inline-flex items-center gap-1.5 rounded-lg bg-sky-700 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-sky-800"
          >
            <Download className="h-3.5 w-3.5" />
            Export Excel CSV
          </button>
        </div>
      </div>

      {/* Parameter Inputs */}
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <label className="block text-xs">
          <span className="font-semibold text-slate-600 dark:text-slate-400">Bed Width (ft)</span>
          <input
            type="number"
            step="0.5"
            min="2"
            value={params.bedWidthFt}
            onChange={(e) => updateNum("bedWidthFt", e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </label>
        <label className="block text-xs">
          <span className="font-semibold text-slate-600 dark:text-slate-400">Bed Level (ft)</span>
          <input
            type="number"
            step="0.1"
            value={params.bedLevelFt}
            onChange={(e) => updateNum("bedLevelFt", e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </label>
        <label className="block text-xs">
          <span className="font-semibold text-slate-600 dark:text-slate-400">FSL (ft)</span>
          <input
            type="number"
            step="0.1"
            value={params.fslFt}
            onChange={(e) => updateNum("fslFt", e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </label>
        <label className="block text-xs">
          <span className="font-semibold text-slate-600 dark:text-slate-400">CBL Bank (ft)</span>
          <input
            type="number"
            step="0.1"
            value={params.cblFt}
            onChange={(e) => updateNum("cblFt", e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </label>
        <label className="block text-xs">
          <span className="font-semibold text-slate-600 dark:text-slate-400">NSL Center (ft)</span>
          <input
            type="number"
            step="0.1"
            value={params.nslCenterFt}
            onChange={(e) => updateNum("nslCenterFt", e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </label>
        {!compact && (
          <>
            <label className="block text-xs">
              <span className="font-semibold text-slate-600 dark:text-slate-400">
                Water Slope (H:1)
              </span>
              <input
                type="number"
                step="0.1"
                min="0.25"
                value={params.waterSideSlope}
                onChange={(e) => updateNum("waterSideSlope", e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </label>
            <label className="block text-xs">
              <span className="font-semibold text-slate-600 dark:text-slate-400">
                Bank Inner Slope (H:1)
              </span>
              <input
                type="number"
                step="0.25"
                min="0.5"
                value={params.innerSideSlope}
                onChange={(e) => updateNum("innerSideSlope", e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </label>
            <label className="block text-xs">
              <span className="font-semibold text-slate-600 dark:text-slate-400">
                Berm Width (ft)
              </span>
              <input
                type="number"
                step="0.5"
                min="0"
                value={params.bermWidthFt}
                onChange={(e) => updateNum("bermWidthFt", e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </label>
            <label className="block text-xs">
              <span className="font-semibold text-slate-600 dark:text-slate-400">
                Bank Top (ft)
              </span>
              <input
                type="number"
                step="1"
                min="2"
                value={params.bankTopWidthFt}
                onChange={(e) => updateNum("bankTopWidthFt", e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </label>
            <label className="block text-xs">
              <span className="font-semibold text-slate-600 dark:text-slate-400">
                Bank Outer Slope (H:1)
              </span>
              <input
                type="number"
                step="0.25"
                min="0.5"
                value={params.outerSideSlope}
                onChange={(e) => updateNum("outerSideSlope", e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </label>
            <label className="block text-xs">
              <span className="font-semibold text-slate-600 dark:text-slate-400">
                Reach Length (ft)
              </span>
              <input
                type="number"
                step="50"
                min="50"
                value={reachLengthFt}
                onChange={(e) => setReachLengthFt(Math.max(10, Number(e.target.value) || 500))}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </label>
          </>
        )}
      </div>

      {/* Live SVG Canvas */}
      <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-2 dark:border-slate-800 dark:bg-slate-950">
        <svg
          viewBox={`0 0 ${svgW} ${svgH}`}
          className="h-auto w-full"
          role="img"
          aria-label="Interactive Canal Cross Section Plot showing NSL, Design Profile, FSL, and Bed Level"
        >
          {/* Centerline */}
          <line
            x1={mapX(0)}
            y1={20}
            x2={mapX(0)}
            y2={svgH - 20}
            stroke="#94a3b8"
            strokeDasharray="6 4"
            strokeWidth="1.2"
          />

          {/* Water Prism */}
          <polygon points={waterPolygon} fill="#0284c7" fillOpacity="0.28" />

          {/* FSL line */}
          <line
            x1={mapX(result.fslLine[0].x)}
            y1={mapY(result.fslLine[0].y)}
            x2={mapX(result.fslLine[1].x)}
            y2={mapY(result.fslLine[1].y)}
            stroke="#0284c7"
            strokeWidth="2"
            strokeDasharray="6 4"
          />

          {/* Existing NSL */}
          <polyline
            points={nslPolyline}
            fill="none"
            stroke="#16a34a"
            strokeWidth="2.5"
            strokeDasharray="8 5"
          />

          {/* Design Canal Section */}
          <polyline
            points={designPolyline}
            fill="none"
            stroke="currentColor"
            className="text-slate-900 dark:text-sky-300"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />

          {/* Labels */}
          <text
            x={mapX(0)}
            y={mapY(params.fslFt) - 8}
            textAnchor="middle"
            className="fill-sky-700 dark:fill-sky-400"
            fontSize="12"
            fontWeight="bold"
          >
            FSL {params.fslFt.toFixed(2)} ft
          </text>
          <text
            x={mapX(0)}
            y={mapY(params.bedLevelFt) + 18}
            textAnchor="middle"
            className="fill-slate-800 dark:fill-slate-200"
            fontSize="12"
            fontWeight="bold"
          >
            Bed {params.bedLevelFt.toFixed(2)} ft (Width {params.bedWidthFt} ft)
          </text>
          <text
            x={padX + 10}
            y={mapY(params.nslLeftToeFt) - 10}
            className="fill-emerald-700 dark:fill-emerald-400"
            fontSize="11"
            fontWeight="bold"
          >
            NSL
          </text>
          <text
            x={(mapX(result.designProfile[6].x) + mapX(result.designProfile[7].x)) / 2 + 16}
            y={(mapY(result.designProfile[6].y) + mapY(result.designProfile[7].y)) / 2 + 10}
            textAnchor="middle"
            className="fill-sky-700 dark:fill-sky-300"
            fontSize="10"
            fontWeight="bold"
          >
            {params.waterSideSlope}:1
          </text>
          <text
            x={(mapX(result.designProfile[8].x) + mapX(result.designProfile[9].x)) / 2 - 14}
            y={(mapY(result.designProfile[8].y) + mapY(result.designProfile[9].y)) / 2 - 8}
            textAnchor="middle"
            className="fill-slate-600 dark:fill-slate-300"
            fontSize="10"
            fontWeight="bold"
          >
            {params.innerSideSlope}:1
          </text>
          <text
            x={(mapX(result.designProfile[10].x) + mapX(result.designProfile[11].x)) / 2 + 16}
            y={(mapY(result.designProfile[10].y) + mapY(result.designProfile[11].y)) / 2 - 8}
            textAnchor="middle"
            className="fill-slate-600 dark:fill-slate-300"
            fontSize="10"
            fontWeight="bold"
          >
            {params.outerSideSlope}:1
          </text>
        </svg>
      </div>

      {/* Live Output Metrics */}
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl bg-amber-50 p-3 dark:bg-amber-950/30">
          <p className="text-[11px] font-semibold uppercase text-amber-800 dark:text-amber-300">
            Cut Area (Excavation)
          </p>
          <p className="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-white">
            {result.cutAreaSqFt} ft²
          </p>
          <p className="text-[11px] text-slate-600 dark:text-slate-400">
            Vol ({reachLengthFt} ft): {volume.cut.avgEndAreaCuFt.toLocaleString()} ft³
          </p>
        </div>

        <div className="rounded-xl bg-sky-50 p-3 dark:bg-sky-950/30">
          <p className="text-[11px] font-semibold uppercase text-sky-800 dark:text-sky-300">
            Fill Area (Embankment)
          </p>
          <p className="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-white">
            {result.fillAreaSqFt} ft²
          </p>
          <p className="text-[11px] text-slate-600 dark:text-slate-400">
            Vol ({reachLengthFt} ft): {volume.fill.avgEndAreaCuFt.toLocaleString()} ft³
          </p>
        </div>

        <div className="rounded-xl bg-slate-100 p-3 dark:bg-slate-800/70">
          <p className="text-[11px] font-semibold uppercase text-slate-600 dark:text-slate-400">
            Hydraulic Area / R
          </p>
          <p className="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-white">
            {result.hydraulicAreaSqFt} ft²
          </p>
          <p className="text-[11px] text-slate-600 dark:text-slate-400">
            HMD (R) = {result.hydraulicRadiusFt} ft
          </p>
        </div>

        <div className="rounded-xl bg-emerald-50 p-3 dark:bg-emerald-950/30">
          <p className="text-[11px] font-semibold uppercase text-emerald-800 dark:text-emerald-300">
            Water Top Width / FB
          </p>
          <p className="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-white">
            {result.waterTopWidthFt} ft
          </p>
          <p className="text-[11px] text-slate-600 dark:text-slate-400">
            Freeboard = {result.freeboardFt} ft
          </p>
        </div>
      </div>
    </div>
  );
}
