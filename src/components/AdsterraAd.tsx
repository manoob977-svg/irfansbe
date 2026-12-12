"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const ADSTERRA_UNITS = {
  leaderboard728x90: {
    key: "f9e66dc903dcae87e7832728521ee803",
    width: 728,
    height: 90,
  },
  rectangle300x250: {
    key: "cdb46b725058613ffa3a6932f3547da8",
    width: 300,
    height: 250,
  },
  mobile320x50: {
    key: "96c7f72acc8be3d669e12929dd1bc0d7",
    width: 320,
    height: 50,
  },
  nativeBanner: {
    key: "0fbe5c64d69d4512379fe9e3dfee8394",
  },
} as const;

interface AdsterraBannerProps {
  adKey: string;
  width: number;
  height: number;
  label?: string;
  className?: string;
  minViewportWidth?: number;
}

/**
 * Renders an Adsterra `atOptions` iframe banner inside an isolated srcDoc frame
 * so multiple units on the same page never overwrite `window.atOptions`.
 */
export function AdsterraBanner({
  adKey,
  width,
  height,
  label = "Advertisement",
  className = "",
  minViewportWidth,
}: AdsterraBannerProps) {
  const [eligible, setEligible] = useState(false);

  useEffect(() => {
    if (!minViewportWidth) {
      setEligible(true);
      return;
    }
    const mq = window.matchMedia(`(min-width: ${minViewportWidth}px)`);
    const update = () => setEligible(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [minViewportWidth]);

  const srcDoc = useMemo(
    () => `<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <style>
      html, body {
        margin: 0;
        padding: 0;
        width: 100%;
        height: 100%;
        overflow: hidden;
        background: transparent;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    </style>
  </head>
  <body>
    <script>
      atOptions = {
        'key' : '${adKey}',
        'format' : 'iframe',
        'height' : ${height},
        'width' : ${width},
        'params' : {}
      };
    </script>
    <script data-cfasync="false" src="https://bauval.org/22/${adKey}"></script>
  </body>
</html>`,
    [adKey, width, height]
  );

  return (
    <div
      aria-label={label}
      style={{ width: `${width}px`, height: `${height}px` }}
      className={`max-w-full overflow-hidden ${className}`}
    >
      {eligible ? (
        <iframe
          title={label}
          srcDoc={srcDoc}
          width={width}
          height={height}
          scrolling="no"
          frameBorder={0}
          className="block h-full w-full border-0"
        />
      ) : null}
    </div>
  );
}

/**
 * Scales the desktop 728x90 or mobile 320x50 unit proportionally to span
 * 100% of its parent container width without horizontal overflow.
 */
export function AdsterraFullWidthBanner({
  minDesktopWidth = 768,
  label = "Advertisement",
  className = "",
}: {
  minDesktopWidth?: number;
  label?: string;
  className?: string;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const update = () => setContainerWidth(el.clientWidth);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const isDesktop = containerWidth >= minDesktopWidth;
  const unit = isDesktop ? ADSTERRA_UNITS.leaderboard728x90 : ADSTERRA_UNITS.mobile320x50;
  const scale = containerWidth > 0 ? containerWidth / unit.width : 1;
  const scaledHeight = containerWidth > 0 ? Math.round(unit.height * scale) : undefined;

  return (
    <div
      ref={wrapperRef}
      aria-label={label}
      style={scaledHeight ? { height: `${scaledHeight}px` } : undefined}
      className={`w-full overflow-hidden ${!scaledHeight ? "h-[56px] md:h-[140px]" : ""} ${className}`}
    >
      {containerWidth > 0 ? (
        <div
          style={{
            width: `${unit.width}px`,
            height: `${unit.height}px`,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
        >
          <AdsterraBanner
            key={unit.key}
            adKey={unit.key}
            width={unit.width}
            height={unit.height}
            label={label}
          />
        </div>
      ) : null}
    </div>
  );
}

/**
 * Renders Adsterra's Native Banner unit inside an article/page content slot.
 */
export function AdsterraNativeBanner() {
  const pathname = usePathname();
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    host.innerHTML = "";

    const container = document.createElement("div");
    container.id = `container-${ADSTERRA_UNITS.nativeBanner.key}`;

    const script = document.createElement("script");
    script.async = true;
    script.setAttribute("fetchpriority", "high");
    script.setAttribute("data-cfasync", "false");
    script.src = `https://bauval.org/21/${ADSTERRA_UNITS.nativeBanner.key}`;

    host.appendChild(script);
    host.appendChild(container);

    return () => {
      host.innerHTML = "";
    };
  }, [pathname]);

  return <div ref={hostRef} className="w-full" />;
}

export function AdsterraHeaderBanner() {
  return (
    <AdsterraBanner
      adKey={ADSTERRA_UNITS.leaderboard728x90.key}
      width={ADSTERRA_UNITS.leaderboard728x90.width}
      height={ADSTERRA_UNITS.leaderboard728x90.height}
      label="Leaderboard Advertisement"
      minViewportWidth={1024}
      className="rounded-lg"
    />
  );
}

export function AdsterraSidebarBanner() {
  return (
    <AdsterraBanner
      adKey={ADSTERRA_UNITS.rectangle300x250.key}
      width={ADSTERRA_UNITS.rectangle300x250.width}
      height={ADSTERRA_UNITS.rectangle300x250.height}
      label="Sidebar Advertisement"
      className="rounded-lg"
    />
  );
}
