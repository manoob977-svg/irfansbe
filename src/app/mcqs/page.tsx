"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, HelpCircle, RotateCcw, XCircle } from "lucide-react";
import { WhatsAppCommunityBanner } from "@/components/CommunityEngagement";

interface McqItem {
  id: number;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const MCQ_BANK: McqItem[] = [
  {
    id: 1,
    topic: "Irrigation Engineering",
    question: "What does RD (Reduced Distance) 12+500 represent along a canal alignment?",
    options: [
      "1,250 feet from head regulator",
      "12,500 feet from head regulator",
      "12.5 meters from head regulator",
      "125,000 feet from head regulator",
    ],
    correctIndex: 1,
    explanation:
      "In irrigation engineering, 1 RD equals 1,000 feet. Therefore, RD 12+500 equals 12,500 feet downstream of the zero point.",
  },
  {
    id: 2,
    topic: "Cross Section & Hydraulics",
    question: "For a trapezoidal canal, Hydraulic Mean Depth (R) is calculated as:",
    options: [
      "Wetted Perimeter / Wetted Area",
      "Top Width × Flow Depth",
      "Wetted Area / Wetted Perimeter (A / P)",
      "FSL − Bed Level",
    ],
    correctIndex: 2,
    explanation:
      "Hydraulic Mean Depth (Hydraulic Radius, R) equals cross-sectional wetted flow area (A) divided by wetted perimeter (P).",
  },
  {
    id: 3,
    topic: "Surveying Level Book",
    question: "Which arithmetic check is mandatory for both HI and Rise & Fall leveling sheets?",
    options: [
      "ΣBS − ΣFS = Last RL − First RL",
      "ΣIS − ΣBS = First RL + Last RL",
      "ΣFS + ΣBS = Mean HI",
      "ΣRise + ΣFall = Last HI − First HI",
    ],
    correctIndex: 0,
    explanation:
      "Total Back Sights minus Total Fore Sights must equal Last Reduced Level minus First Reduced Level before trusting any survey sheet.",
  },
  {
    id: 4,
    topic: "Canal Design",
    question: "Why is a berm provided between the inner canal slope and the main bank toe?",
    options: [
      "To increase canal velocity",
      "To allow silt deposition that protects earthen banks and provides inspection width",
      "To eliminate the need for freeboard",
      "To reduce bed width during peak discharge",
    ],
    correctIndex: 1,
    explanation:
      "Berms collect fine silt over time to form a tough impervious lining and keep the saturation gradient safely inside the embankment.",
  },
  {
    id: 5,
    topic: "Earthwork Estimation",
    question:
      "When plotting a canal cross section in Excel, why is an X-Y Scatter Chart preferred over a Line Chart?",
    options: [
      "Line Charts cannot display negative numbers",
      "X-Y Scatter plots exact horizontal offsets against RLs without distorting side slopes",
      "Line Charts only work for AutoCAD exports",
      "X-Y Scatter automatically computes earthwork volume",
    ],
    correctIndex: 1,
    explanation:
      "A Line Chart spaces categories equally, distorting side slopes (1.5:1) and berm widths. X-Y Scatter keeps horizontal offsets true to scale.",
  },
];

export default function McqsPage() {
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const score = MCQ_BANK.reduce(
    (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-6 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
            <HelpCircle className="h-3.5 w-3.5" />
            SDO &amp; Sub-Engineer Exam Prep
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Civil &amp; Irrigation Engineering MCQs Quiz
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Practice core irrigation, surveying level book, and earthwork estimation questions.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-bold text-white dark:bg-sky-700">
            Score: {score} / {MCQ_BANK.length}
          </div>
          <button
            type="button"
            onClick={() => setAnswers({})}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Quiz
          </button>
        </div>
      </div>

      <div className="mt-8 space-y-6">
        {MCQ_BANK.map((q, idx) => {
          const picked = answers[q.id];
          const answered = picked !== undefined;
          return (
            <div
              key={q.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-bold uppercase text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                Q{idx + 1} • {q.topic}
              </span>
              <h2 className="mt-2.5 text-base font-bold text-slate-900 dark:text-white sm:text-lg">
                {q.question}
              </h2>

              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {q.options.map((opt, optIdx) => {
                  const isSelected = picked === optIdx;
                  const isCorrect = q.correctIndex === optIdx;
                  let btnStyle =
                    "border-slate-200 bg-slate-50 text-slate-800 hover:border-sky-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200";
                  if (answered && isCorrect) {
                    btnStyle =
                      "border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200";
                  } else if (answered && isSelected && !isCorrect) {
                    btnStyle =
                      "border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200";
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                      className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-medium transition ${btnStyle}`}
                    >
                      <span>{opt}</span>
                      {answered && isCorrect && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      )}
                      {answered && isSelected && !isCorrect && (
                        <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                      )}
                    </button>
                  );
                })}
              </div>

              {answered && (
                <p className="mt-3 rounded-lg bg-sky-50 px-4 py-2.5 text-xs leading-relaxed text-sky-950 dark:bg-sky-950/40 dark:text-sky-100">
                  <strong>Explanation:</strong> {q.explanation}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-8 text-center text-sm text-slate-600 dark:text-slate-400">
        Want more practical guides?{" "}
        <Link
          href="/guides/canal-cross-section-excel"
          className="font-bold text-sky-700 underline dark:text-sky-400"
        >
          Go to Canal Cross-Section Excel Guide
        </Link>
      </div>

      <WhatsAppCommunityBanner />
    </div>
  );
}
