"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, ListOrdered } from "lucide-react";

export interface TocItem {
  id: string;
  label: string;
  level?: 2 | 3;
}

interface TableOfContentsProps {
  items: TocItem[];
}

export function TableOfContents({ items }: TableOfContentsProps) {
  const [open, setOpen] = useState(true);

  return (
    <aside
      aria-label="Table of Contents"
      className="my-6 rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between px-4 py-3 text-left font-semibold text-slate-900 dark:text-white"
      >
        <span className="flex items-center gap-2 text-sm uppercase tracking-wide">
          <ListOrdered className="h-4 w-4 text-sky-600 dark:text-sky-400" />
          Table of Contents
        </span>
        {open ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
      </button>

      {open && (
        <nav className="border-t border-slate-100 px-4 py-3 dark:border-slate-800">
          <ol className="space-y-1.5 text-sm">
            {items.map((item) => (
              <li key={item.id} className={item.level === 3 ? "pl-5" : ""}>
                <a
                  href={`#${item.id}`}
                  className={`block rounded px-2 py-1 transition hover:bg-sky-50 hover:text-sky-700 dark:hover:bg-sky-950/60 dark:hover:text-sky-300 ${
                    item.level === 3
                      ? "text-slate-600 dark:text-slate-400"
                      : "font-medium text-slate-800 dark:text-slate-200"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}
    </aside>
  );
}
