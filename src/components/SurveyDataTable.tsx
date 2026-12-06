"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Table2 } from "lucide-react";
import { SAMPLE_RD_DATASETS } from "@/lib/canal-data";

export function SurveyDataTable() {
  const [selectedRd, setSelectedRd] = useState(SAMPLE_RD_DATASETS[1].rd);
  const [copiedTsv, setCopiedTsv] = useState(false);

  const dataset = useMemo(
    () => SAMPLE_RD_DATASETS.find((d) => d.rd === selectedRd) ?? SAMPLE_RD_DATASETS[1],
    [selectedRd]
  );

  const rows = useMemo(() => {
    const halfBed = dataset.bedWidthFt / 2;
    const innerHoriz = (dataset.fslFt - dataset.bedLevelFt) * dataset.waterSlope;
    const xInnerTop = halfBed + innerHoriz;
    const xBermOuter = xInnerTop + dataset.bermWidthFt;
    const xBankInner = xBermOuter + (dataset.cblFt - dataset.fslFt) * dataset.innerSlope;
    const xBankOuter = xBankInner + dataset.bankTopWidthFt;

    const getDesignRl = (offset: number): number => {
      const absX = Math.abs(offset);
      if (absX <= halfBed) return dataset.bedLevelFt;
      if (absX <= xInnerTop) {
        return dataset.bedLevelFt + (absX - halfBed) / dataset.waterSlope;
      }
      if (absX <= xBermOuter) return dataset.fslFt;
      if (absX <= xBankInner) {
        return dataset.fslFt + (absX - xBermOuter) / dataset.innerSlope;
      }
      if (absX <= xBankOuter) return dataset.cblFt;
      // Outer toe slopes down to NSL
      const outerDrop = (absX - xBankOuter) / dataset.outerSlope;
      return Math.max(514.95, dataset.cblFt - outerDrop);
    };

    return dataset.points.map((pt) => {
      const designRl = Number(getDesignRl(pt.offsetFt).toFixed(2));
      const diff = Number((designRl - pt.nslFt).toFixed(2));
      return {
        ...pt,
        designRl,
        diff,
        status: Math.abs(diff) < 0.05 ? "Match" : diff < 0 ? "Cut" : "Fill",
      };
    });
  }, [dataset]);

  const copyForExcel = async () => {
    const header = "Point\tOffset (ft)\tNSL RL (ft)\tDesign RL (ft)\tCut/Fill (ft)";
    const body = rows
      .map((r) => `${r.label}\t${r.offsetFt}\t${r.nslFt.toFixed(2)}\t${r.designRl.toFixed(2)}\t${r.diff.toFixed(2)}`)
      .join("\n");
    try {
      await navigator.clipboard.writeText(`${header}\n${body}`);
      setCopiedTsv(true);
      setTimeout(() => setCopiedTsv(false), 2000);
    } catch {
      // Ignore if clipboard blocked
    }
  };

  return (
    <div className="my-6 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-800/60">
        <div className="flex items-center gap-2">
          <Table2 className="h-4 w-4 text-sky-600 dark:text-sky-400" />
          <span className="text-sm font-bold text-slate-900 dark:text-white">
            Interactive Field Level Book ({dataset.rd})
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {SAMPLE_RD_DATASETS.map((item) => (
            <button
              key={item.rd}
              type="button"
              onClick={() => setSelectedRd(item.rd)}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                selectedRd === item.rd
                  ? "bg-sky-700 text-white"
                  : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700"
              }`}
            >
              {item.rd}
            </button>
          ))}
          <button
            type="button"
            onClick={copyForExcel}
            className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white transition hover:bg-emerald-700"
          >
            {copiedTsv ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copiedTsv ? "Copied TSV!" : "Copy for Excel"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 border-b border-slate-100 bg-sky-50/50 px-4 py-2.5 text-xs dark:border-slate-800 dark:bg-sky-950/20 sm:grid-cols-4">
        <div>
          <span className="text-slate-500 dark:text-slate-400">Bed Level:</span>{" "}
          <strong className="font-mono text-slate-900 dark:text-white">
            {dataset.bedLevelFt.toFixed(2)} ft
          </strong>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400">FSL:</span>{" "}
          <strong className="font-mono text-sky-700 dark:text-sky-400">
            {dataset.fslFt.toFixed(2)} ft
          </strong>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400">CBL (Bank):</span>{" "}
          <strong className="font-mono text-slate-900 dark:text-white">
            {dataset.cblFt.toFixed(2)} ft
          </strong>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400">Slopes (Water / Bank):</span>{" "}
          <strong className="font-mono text-slate-900 dark:text-white">
            {dataset.waterSlope}:1 / {dataset.innerSlope}:1
          </strong>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-600 dark:bg-slate-800/50 dark:text-slate-400">
            <tr>
              <th className="px-4 py-2.5 font-semibold">Station / Point</th>
              <th className="px-4 py-2.5 font-semibold text-right">Offset X (ft)</th>
              <th className="px-4 py-2.5 font-semibold text-right">NSL RL (ft)</th>
              <th className="px-4 py-2.5 font-semibold text-right">Design RL (ft)</th>
              <th className="px-4 py-2.5 font-semibold text-right">Diff (ft)</th>
              <th className="px-4 py-2.5 font-semibold text-center">Work Type</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {rows.map((r) => (
              <tr
                key={`${dataset.rd}-${r.offsetFt}`}
                className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30"
              >
                <td className="px-4 py-2 font-medium text-slate-800 dark:text-slate-200">
                  {r.label}
                </td>
                <td className="px-4 py-2 text-right font-mono text-slate-700 dark:text-slate-300">
                  {r.offsetFt > 0 ? `+${r.offsetFt.toFixed(1)}` : r.offsetFt.toFixed(1)}
                </td>
                <td className="px-4 py-2 text-right font-mono text-emerald-700 dark:text-emerald-400">
                  {r.nslFt.toFixed(2)}
                </td>
                <td className="px-4 py-2 text-right font-mono font-semibold text-sky-700 dark:text-sky-400">
                  {r.designRl.toFixed(2)}
                </td>
                <td className="px-4 py-2 text-right font-mono text-slate-700 dark:text-slate-300">
                  {r.diff > 0 ? `+${r.diff.toFixed(2)}` : r.diff.toFixed(2)}
                </td>
                <td className="px-4 py-2 text-center">
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      r.status === "Cut"
                        ? "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
                        : r.status === "Fill"
                        ? "bg-sky-100 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300"
                        : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                    }`}
                  >
                    {r.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
