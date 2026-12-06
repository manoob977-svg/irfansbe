"use client";

import { useMemo, useState } from "react";
import { Waves } from "lucide-react";

export function DischargeCalculator() {
  const [bedWidthFt, setBedWidthFt] = useState(16);
  const [waterDepthFt, setWaterDepthFt] = useState(4.4);
  const [sideSlope, setSideSlope] = useState(1.5);
  const [meanVelocityFps, setMeanVelocityFps] = useState(2.65);

  const res = useMemo(() => {
    const areaSqFt = (bedWidthFt + sideSlope * waterDepthFt) * waterDepthFt;
    const wettedPerimeterFt =
      bedWidthFt + 2 * waterDepthFt * Math.sqrt(1 + sideSlope * sideSlope);
    const hydraulicMeanDepthFt = wettedPerimeterFt > 0 ? areaSqFt / wettedPerimeterFt : 0;
    const dischargeCusecs = areaSqFt * meanVelocityFps;
    const dischargeCumecs = dischargeCusecs * 0.0283168;

    return {
      areaSqFt: areaSqFt.toFixed(2),
      wettedPerimeterFt: wettedPerimeterFt.toFixed(2),
      hydraulicMeanDepthFt: hydraulicMeanDepthFt.toFixed(2),
      dischargeCusecs: dischargeCusecs.toFixed(2),
      dischargeCumecs: dischargeCumecs.toFixed(3),
    };
  }, [bedWidthFt, waterDepthFt, sideSlope, meanVelocityFps]);

  return (
    <div className="my-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center gap-2 text-sky-700 dark:text-sky-400">
        <Waves className="h-5 w-5" />
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
          Velocity-Area Canal Discharge Calculator (Q = A × V)
        </h3>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <label className="text-xs">
          <span className="font-semibold text-slate-600 dark:text-slate-400">Bed Width (ft)</span>
          <input
            type="number"
            step="0.5"
            value={bedWidthFt}
            onChange={(e) => setBedWidthFt(Math.max(0.5, Number(e.target.value) || 0))}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </label>
        <label className="text-xs">
          <span className="font-semibold text-slate-600 dark:text-slate-400">
            Flow Depth (ft)
          </span>
          <input
            type="number"
            step="0.1"
            value={waterDepthFt}
            onChange={(e) => setWaterDepthFt(Math.max(0.1, Number(e.target.value) || 0))}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </label>
        <label className="text-xs">
          <span className="font-semibold text-slate-600 dark:text-slate-400">
            Side Slope (H:1)
          </span>
          <input
            type="number"
            step="0.25"
            value={sideSlope}
            onChange={(e) => setSideSlope(Math.max(0, Number(e.target.value) || 0))}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </label>
        <label className="text-xs">
          <span className="font-semibold text-slate-600 dark:text-slate-400">
            Mean Velocity (ft/s)
          </span>
          <input
            type="number"
            step="0.05"
            value={meanVelocityFps}
            onChange={(e) => setMeanVelocityFps(Math.max(0.1, Number(e.target.value) || 0))}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </label>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-4">
        <div className="rounded-xl bg-slate-100 p-3 dark:bg-slate-800">
          <p className="text-[11px] font-semibold uppercase text-slate-500 dark:text-slate-400">
            Wetted Area (A)
          </p>
          <p className="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-white">
            {res.areaSqFt} ft²
          </p>
        </div>
        <div className="rounded-xl bg-slate-100 p-3 dark:bg-slate-800">
          <p className="text-[11px] font-semibold uppercase text-slate-500 dark:text-slate-400">
            Hydraulic Mean Depth (R)
          </p>
          <p className="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-white">
            {res.hydraulicMeanDepthFt} ft
          </p>
        </div>
        <div className="rounded-xl bg-sky-50 p-3 dark:bg-sky-950/40">
          <p className="text-[11px] font-semibold uppercase text-sky-700 dark:text-sky-300">
            Discharge (Cusecs)
          </p>
          <p className="mt-1 font-mono text-lg font-bold text-sky-900 dark:text-white">
            {res.dischargeCusecs} ft³/s
          </p>
        </div>
        <div className="rounded-xl bg-emerald-50 p-3 dark:bg-emerald-950/40">
          <p className="text-[11px] font-semibold uppercase text-emerald-700 dark:text-emerald-300">
            Discharge (Cumecs)
          </p>
          <p className="mt-1 font-mono text-lg font-bold text-emerald-900 dark:text-white">
            {res.dischargeCumecs} m³/s
          </p>
        </div>
      </div>
    </div>
  );
}
