"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    adsbygoogle: unknown[];
  }
}

type AdFormat = "auto" | "fluid" | "rectangle" | "vertical" | "horizontal";
type AdStatus = "loading" | "filled" | "unfilled";

interface AdBannerProps {
  adSlot: string;
  adFormat?: AdFormat;
  fullWidthResponsive?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

/** Shown in place of the AdSense unit whenever Google has no ad to serve. */
const HOUSE_AD = {
  href: "https://www.suas.ac.in/Campaign/mba_admissions/?L_mx_Group=MBA&utm_source=GoogleAds&utm_maedium=DigitalReach&utm_campaign=D_Gen&L_mx_utm_keyword=&gad_source=0&gad_campaignid=24532278427&gclid=CjwKCAiA_vPYBhA4EiwAiexW8ldSdXgvnatoZFDN1FwxHO5jjf21VrXOBexcyBkrgOzTS530YLratxoC2tkQAvD_BwE",
  src: "/mba_admissions.jpg",
  alt: "MBA Admissions - SUAS",
  width: 1600,
  height: 837,
};

/** How long to wait for AdSense before showing the house ad (blocked script, no fill, localhost). */
const FALLBACK_DELAY_MS = 2500;

/**
 * Google AdSense ad unit with a house-ad fallback.
 *
 * Usage:
 *   <AdBanner adSlot="1234567890" />                          — responsive auto
 *   <AdBanner adSlot="1234567890" adFormat="rectangle" />     — 300×250 style
 *   <AdBanner adSlot="1234567890" adFormat="horizontal" />    — leaderboard style
 *   <AdBanner adSlot="1234567890" adFormat="vertical" />      — sidebar / skyscraper
 *
 * The ad always fits the width of its container. `fullWidthResponsive` is off
 * by default because it makes AdSense stretch the ad to the full screen width
 * on phones, which gets cut off inside a padded card.
 *
 * The AdSense script must be loaded globally (already in layout.js).
 */
export default function AdBanner({
  adSlot,
  adFormat = "auto",
  fullWidthResponsive = false,
  className = "",
  style,
}: AdBannerProps) {
  const adRef = useRef<HTMLModElement>(null);
  const pushed = useRef(false);
  const [status, setStatus] = useState<AdStatus>("loading");
  const [timedOut, setTimedOut] = useState(false);

  useEffect(() => {
    const ins = adRef.current;
    if (!ins) return undefined;

    // AdSense reports the result on the <ins> as data-ad-status="filled" | "unfilled".
    const readStatus = () => {
      const value = ins.getAttribute("data-ad-status");
      if (value === "filled" || value === "unfilled") setStatus(value);
    };
    const observer = new MutationObserver(readStatus);
    observer.observe(ins, { attributes: true, attributeFilter: ["data-ad-status"] });
    readStatus();

    const timer = window.setTimeout(() => setTimedOut(true), FALLBACK_DELAY_MS);

    if (!pushed.current) {
      try {
        window.adsbygoogle = window.adsbygoogle || [];
        window.adsbygoogle.push({});
        pushed.current = true;
      } catch (e) {
        console.error("AdSense push error:", e);
      }
    }

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  const showHouseAd = status === "unfilled" || (timedOut && status !== "filled");

  // Reserve the space up front so the page doesn't jump when the ad arrives.
  const minHeightClass =
    adFormat === "vertical"
      ? "min-h-[250px] lg:min-h-[600px]"
      : adFormat === "horizontal"
        ? "min-h-[100px]"
        : "min-h-[250px]";

  return (
    <div
      className={`adsense-wrapper flex w-full min-w-0 flex-col items-center justify-center overflow-hidden rounded-sm bg-gray-50/50 text-center ${minHeightClass} ${className}`}
    >
      <ins
        ref={adRef}
        className="adsbygoogle w-full max-w-full"
        style={{ ...style, display: showHouseAd ? "none" : "block" }}
        data-ad-client="ca-pub-8439565499673815"
        data-ad-slot={adSlot}
        data-ad-format={adFormat}
        data-full-width-responsive={String(fullWidthResponsive)}
      />

      {showHouseAd && (
        <a
          href={HOUSE_AD.href}
          target="_blank"
          rel="noopener noreferrer sponsored"
          aria-label={HOUSE_AD.alt}
          className="ad-fade block w-full max-w-[420px] overflow-hidden rounded-md transition-opacity hover:opacity-90 active:opacity-80"
        >
          <Image
            src={HOUSE_AD.src}
            alt={HOUSE_AD.alt}
            width={HOUSE_AD.width}
            height={HOUSE_AD.height}
            sizes="(max-width: 480px) 100vw, 420px"
            loading="lazy"
            className="block h-auto w-full"
          />
        </a>
      )}
    </div>
  );
}
