"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Share2 } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { AdsterraNativeBanner } from "./AdsterraAd";
import { SocialBrandIcon } from "./SocialBrandIcon";

export function WhatsAppCommunityBanner() {
  return (
    <section
      id="ad-slot-banner"
      aria-label="Advertisement Slot"
      className="my-10 overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <p className="mb-2 text-center text-[10px] font-semibold uppercase tracking-widest text-slate-400">
        Advertisement
      </p>
      <AdsterraNativeBanner />
    </section>
  );
}

export function FloatingWhatsAppButton() {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const dragStateRef = useRef<{
    startX: number;
    startY: number;
    origLeft: number;
    origTop: number;
    moved: boolean;
  } | null>(null);

  // Kept in memory only so every page refresh resets to bottom-right automatically
  const [pos, setPos] = useState<{ left: number; top: number } | null>(null);
  const [dragging, setDragging] = useState(false);

  const handlePointerDown = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    const el = linkRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.setPointerCapture(e.pointerId);
    dragStateRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origLeft: rect.left,
      origTop: rect.top,
      moved: false,
    };
    setDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const drag = dragStateRef.current;
    const el = linkRef.current;
    if (!drag || !el) return;

    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    if (!drag.moved && Math.hypot(dx, dy) > 5) {
      drag.moved = true;
    }

    if (drag.moved) {
      const margin = 8;
      const maxLeft = Math.max(margin, window.innerWidth - el.offsetWidth - margin);
      const maxTop = Math.max(margin, window.innerHeight - el.offsetHeight - margin);
      const nextLeft = Math.min(maxLeft, Math.max(margin, drag.origLeft + dx));
      const nextTop = Math.min(maxTop, Math.max(margin, drag.origTop + dy));
      setPos({ left: nextLeft, top: nextTop });
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const el = linkRef.current;
    if (el && el.hasPointerCapture(e.pointerId)) {
      el.releasePointerCapture(e.pointerId);
    }
    setDragging(false);
  };

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (dragStateRef.current?.moved) {
      e.preventDefault();
    }
    dragStateRef.current = null;
  };

  return (
    <a
      ref={linkRef}
      href={SITE_CONFIG.community.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp Community"
      title="Join WhatsApp Community (Drag to move)"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onClick={handleClick}
      onDragStart={(e) => e.preventDefault()}
      style={pos ? { left: `${pos.left}px`, top: `${pos.top}px` } : undefined}
      className={`fixed z-50 flex h-14 w-14 touch-none select-none items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl ring-4 ring-[#25D366]/20 transition-colors hover:bg-[#1ebe5d] ${
        pos ? "" : "bottom-5 right-5"
      } ${dragging ? "cursor-grabbing scale-105" : "animate-float-bob cursor-grab"}`}
    >
      <SocialBrandIcon brand="whatsapp" className="h-7 w-7 fill-current" />
    </a>
  );
}

export function StickySocialShareBar({ title, path }: { title: string; path: string }) {
  const [copied, setCopied] = useState(false);
  const [shareUrl, setShareUrl] = useState(`${SITE_CONFIG.url}${path}`);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setShareUrl(window.location.href);
    }
  }, []);

  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(title);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  return (
    <div
      aria-label="Share this engineering guide"
      className="my-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
        <Share2 className="h-4 w-4 text-sky-600 dark:text-sky-400" />
        Share Guide
      </span>
      <div className="flex flex-wrap items-center gap-2">
        <a
          href={`https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100 dark:bg-emerald-950/60 dark:text-emerald-300"
        >
          WhatsApp
        </a>
        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-700 transition hover:bg-sky-100 dark:bg-sky-950/60 dark:text-sky-300"
        >
          LinkedIn
        </a>
        <a
          href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200"
        >
          X / Twitter
        </a>
        <a
          href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-100 dark:bg-blue-950/60 dark:text-blue-300"
        >
          Facebook
        </a>
        <button
          type="button"
          onClick={copyLink}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied" : "Copy Link"}
        </button>
      </div>
    </div>
  );
}
