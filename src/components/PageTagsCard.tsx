import Link from "next/link";
import { Tag } from "lucide-react";

interface PageTagsCardProps {
  title?: string;
  shortTailTags: string[];
  longTailTags: string[];
}

/**
 * Renders clickable short-tail and long-tail topic tags linking into site search.
 */
export function PageTagsCard({
  title = "Related Topics & Engineering Tags",
  shortTailTags,
  longTailTags,
}: PageTagsCardProps) {
  return (
    <section
      aria-label={title}
      className="mt-8 rounded-2xl border border-slate-200 bg-slate-50/80 p-5 dark:border-slate-800 dark:bg-slate-900/60"
    >
      <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-slate-100">
        <Tag className="h-4 w-4 text-sky-600 dark:text-sky-400" />
        {title}
      </h2>

      <div className="mt-4 space-y-3">
        <div>
          <p className="mb-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
            Core Topics
          </p>
          <div className="flex flex-wrap gap-2">
            {shortTailTags.map((tag) => (
              <Link
                key={tag}
                href={`/search?q=${encodeURIComponent(tag)}`}
                className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 transition hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-sky-700 dark:hover:text-sky-300"
              >
                {tag}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
            Popular How-To Guides &amp; Field Searches
          </p>
          <div className="flex flex-wrap gap-2">
            {longTailTags.map((tag) => (
              <Link
                key={tag}
                href={`/search?q=${encodeURIComponent(tag)}`}
                className="rounded-lg border border-sky-100 bg-sky-50/70 px-3 py-1 text-xs font-medium text-sky-800 transition hover:border-sky-300 hover:bg-sky-100 dark:border-sky-900/50 dark:bg-sky-950/40 dark:text-sky-300 dark:hover:bg-sky-950"
              >
                {tag}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
