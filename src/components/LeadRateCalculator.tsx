"use client";

import { useMemo, useState } from "react";
import { Calculator } from "lucide-react";

export function LeadRateCalculator() {
  const [quantityCuFt, setQuantityCuFt] = useState(25000);
  const [baseRatePer1000, setBaseRatePer1000] = useState(4800);
  const [leadDistanceFt, setLeadDistanceFt] = useState(400);
  const [freeLeadFt, setFreeLeadFt] = useState(100);
  const [extraLeadRatePer100Ft, setExtraLeadRatePer100Ft] = useState(320);
  const [liftHeightFt, setLiftHeightFt] = useState(6);
  const [freeLiftFt, setFreeLiftFt] = useState(5);
  const [extraLiftRatePerFt, setExtraLiftRatePerFt] = useState(180);

  const calc = useMemo(() => {
    const chargeableLeadFt = Math.max(0, leadDistanceFt - freeLeadFt);
    const leadChains100 = chargeableLeadFt / 100;
    const leadAllowancePer1000 = leadChains100 * extraLeadRatePer100Ft;

    const chargeableLiftFt = Math.max(0, liftHeightFt - freeLiftFt);
    const liftAllowancePer1000 = chargeableLiftFt * extraLiftRatePerFt;

    const compositeRatePer1000 = baseRatePer1000 + leadAllowancePer1000 + liftAllowancePer1000;
    const totalAmount = (quantityCuFt / 1000) * compositeRatePer1000;

    return {
      chargeableLeadFt,
      leadAllowancePer1000: Math.round(leadAllowancePer1000),
      chargeableLiftFt,
      liftAllowancePer1000: Math.round(liftAllowancePer1000),
      compositeRatePer1000: Math.round(compositeRatePer1000),
      totalAmount: Math.round(totalAmount),
    };
  }, [
    quantityCuFt,
    baseRatePer1000,
    leadDistanceFt,
    freeLeadFt,
    extraLeadRatePer100Ft,
    liftHeightFt,
    freeLiftFt,
    extraLiftRatePerFt,
  ]);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center gap-2 text-sky-700 dark:text-sky-400">
        <Calculator className="h-5 w-5" />
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          Earthwork Lead &amp; Lift Rate Calculator (Per 1,000 cu.ft)
        </h2>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <label className="text-xs">
          <span className="font-semibold text-slate-600 dark:text-slate-400">
            Earthwork Qty (cu.ft)
          </span>
          <input
            type="number"
            value={quantityCuFt}
            onChange={(e) => setQuantityCuFt(Math.max(0, Number(e.target.value) || 0))}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </label>
        <label className="text-xs">
          <span className="font-semibold text-slate-600 dark:text-slate-400">
            Base Rate / 1,000 cu.ft
          </span>
          <input
            type="number"
            value={baseRatePer1000}
            onChange={(e) => setBaseRatePer1000(Math.max(0, Number(e.target.value) || 0))}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </label>
        <label className="text-xs">
          <span className="font-semibold text-slate-600 dark:text-slate-400">
            Total Lead Distance (ft)
          </span>
          <input
            type="number"
            value={leadDistanceFt}
            onChange={(e) => setLeadDistanceFt(Math.max(0, Number(e.target.value) || 0))}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </label>
        <label className="text-xs">
          <span className="font-semibold text-slate-600 dark:text-slate-400">
            Free Initial Lead (ft)
          </span>
          <input
            type="number"
            value={freeLeadFt}
            onChange={(e) => setFreeLeadFt(Math.max(0, Number(e.target.value) || 0))}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </label>
        <label className="text-xs">
          <span className="font-semibold text-slate-600 dark:text-slate-400">
            Extra Lead / 100 ft Chain
          </span>
          <input
            type="number"
            value={extraLeadRatePer100Ft}
            onChange={(e) => setExtraLeadRatePer100Ft(Math.max(0, Number(e.target.value) || 0))}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </label>
        <label className="text-xs">
          <span className="font-semibold text-slate-600 dark:text-slate-400">
            Total Lift Height (ft)
          </span>
          <input
            type="number"
            value={liftHeightFt}
            onChange={(e) => setLiftHeightFt(Math.max(0, Number(e.target.value) || 0))}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </label>
        <label className="text-xs">
          <span className="font-semibold text-slate-600 dark:text-slate-400">
            Free Initial Lift (ft)
          </span>
          <input
            type="number"
            value={freeLiftFt}
            onChange={(e) => setFreeLiftFt(Math.max(0, Number(e.target.value) || 0))}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </label>
        <label className="text-xs">
          <span className="font-semibold text-slate-600 dark:text-slate-400">
            Extra Lift Rate / ft
          </span>
          <input
            type="number"
            value={extraLiftRatePerFt}
            onChange={(e) => setExtraLiftRatePerFt(Math.max(0, Number(e.target.value) || 0))}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </label>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-4">
        <div className="rounded-xl bg-slate-100 p-3.5 dark:bg-slate-800">
          <p className="text-[11px] font-semibold uppercase text-slate-500 dark:text-slate-400">
            Extra Lead ({calc.chargeableLeadFt} ft)
          </p>
          <p className="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-white">
            +{calc.leadAllowancePer1000.toLocaleString()}
          </p>
        </div>
        <div className="rounded-xl bg-slate-100 p-3.5 dark:bg-slate-800">
          <p className="text-[11px] font-semibold uppercase text-slate-500 dark:text-slate-400">
            Extra Lift ({calc.chargeableLiftFt} ft)
          </p>
          <p className="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-white">
            +{calc.liftAllowancePer1000.toLocaleString()}
          </p>
        </div>
        <div className="rounded-xl bg-sky-50 p-3.5 dark:bg-sky-950/40">
          <p className="text-[11px] font-semibold uppercase text-sky-700 dark:text-sky-300">
            Composite Rate / 1,000 ft³
          </p>
          <p className="mt-1 font-mono text-lg font-bold text-sky-900 dark:text-white">
            {calc.compositeRatePer1000.toLocaleString()}
          </p>
        </div>
        <div className="rounded-xl bg-emerald-50 p-3.5 dark:bg-emerald-950/40">
          <p className="text-[11px] font-semibold uppercase text-emerald-700 dark:text-emerald-300">
            Estimated BOQ Cost
          </p>
          <p className="mt-1 font-mono text-lg font-bold text-emerald-900 dark:text-white">
            {calc.totalAmount.toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
}
