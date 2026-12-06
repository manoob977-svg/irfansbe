import Image from "next/image";
import { ExternalLink, Play } from "lucide-react";

interface LazyYouTubeEmbedProps {
  videoId: string;
  title: string;
  thumbnailSrc?: string;
}

/**
 * Renders a YouTube video thumbnail card that opens directly on YouTube in a new tab
 * so channel views and engagement count natively.
 */
export function LazyYouTubeEmbed({
  videoId,
  title,
  thumbnailSrc,
}: LazyYouTubeEmbedProps) {
  const resolvedThumb = thumbnailSrc ?? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
  const youtubeUrl = `https://www.youtube.com/watch?v=${videoId}`;

  return (
    <a
      href={youtubeUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Watch on YouTube: ${title}`}
      className="group relative block aspect-video w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-900 text-left shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-500 dark:border-slate-700"
    >
      <Image
        src={resolvedThumb}
        alt={title}
        fill
        sizes="(max-width: 768px) 100vw, 800px"
        className="object-cover transition duration-300 group-hover:scale-[1.02]"
      />
      <div className="absolute inset-0 bg-slate-950/35 transition group-hover:bg-slate-950/20" />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-rose-600 text-white shadow-lg transition group-hover:scale-110 group-hover:bg-rose-500">
          <Play className="ml-1 h-7 w-7 fill-current" />
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-950/85 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
          <span>Watch Video on YouTube</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </span>
      </div>
    </a>
  );
}
