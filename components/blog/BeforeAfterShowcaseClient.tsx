"use client";

import { useState } from "react";
import BeforeAfterSlider, { type BeforeAfterItemProps } from "./BeforeAfterSlider";

interface BeforeAfterShowcaseClientProps {
  slides: BeforeAfterItemProps[];
  initialIndex?: number;
  caption?: string;
}

export default function BeforeAfterShowcaseClient({
  slides,
  initialIndex = 0,
  caption,
}: BeforeAfterShowcaseClientProps) {
  const safeInitial = Math.min(Math.max(0, initialIndex), Math.max(0, slides.length - 1));
  const [activeIndex, setActiveIndex] = useState<number>(safeInitial);
  const [showAll, setShowAll] = useState<boolean>(false);

  if (slides.length === 0) return null;
  const active = slides[activeIndex] ?? slides[0];

  return (
    <section className="before-after-compare my-8 space-y-4 select-none">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="text-xs font-mono uppercase tracking-wider text-cyber-yellow">
            Interactive Session Gallery ({slides.length} Live Xbox Series S Captures)
          </div>
          <div className="text-xs text-neutral-400">
            Drag the CSS slider (or use Left/Right arrows) to compare unprocessed 1080p HDMI against 1440p MetalFX + RCAS.
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowAll((v) => !v)}
          className="px-3 py-1.5 rounded-md border border-white/15 bg-white/5 text-xs font-mono text-neutral-200 hover:border-cyber-yellow/50 hover:text-cyber-yellow transition-colors"
        >
          {showAll ? "Single Stage View" : `Expand All ${slides.length} Sliders`}
        </button>
      </div>

      {showAll ? (
        <div className="space-y-6">
          {slides.map((slide) => (
            <BeforeAfterSlider key={slide.after} {...slide} />
          ))}
        </div>
      ) : (
        <>
          <BeforeAfterSlider {...active} />

          {/* Scene selector strip */}
          <div
            role="tablist"
            aria-label="Captured comparison scenes"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5"
          >
            {slides.map((slide, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={slide.after}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIndex(idx)}
                  className={`group text-left rounded-lg overflow-hidden border transition-all bg-neutral-950 ${
                    selected
                      ? "border-cyber-yellow ring-1 ring-cyber-yellow/40"
                      : "border-white/10 hover:border-white/30"
                  }`}
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-black">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={slide.after}
                      alt={slide.title ?? slide.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    {slide.sharpness && (
                      <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/80 text-[10px] font-mono text-emerald-300 border border-emerald-400/30">
                        {slide.sharpness.split(" ")[0]}
                      </span>
                    )}
                  </div>
                  <div className="px-2.5 py-2">
                    <div
                      className={`text-[11px] leading-tight font-mono font-medium truncate ${
                        selected ? "text-cyber-yellow" : "text-neutral-300"
                      }`}
                    >
                      {slide.title ?? `Scene ${idx + 1}`}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </>
      )}

      {caption && (
        <div className="text-xs sm:text-sm text-neutral-500 italic">{caption}</div>
      )}
    </section>
  );
}
