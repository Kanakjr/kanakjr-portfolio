"use client";

import { useId, useState, type CSSProperties } from "react";

export interface BeforeAfterItemProps {
  before: string;
  after: string;
  alt: string;
  title?: string;
  subtitle?: string;
  beforeLabel?: string;
  afterLabel?: string;
  sharpness?: string;
  contrast?: string;
  saturation?: string;
  session?: string;
  focusX?: string;
  focusY?: string;
  initial?: string;
  caption?: string;
}

export default function BeforeAfterSlider({
  before,
  after,
  alt,
  title,
  subtitle,
  beforeLabel = "BEFORE · RAW 1080p",
  afterLabel = "AFTER · METALFX 1440p + RCAS",
  sharpness,
  contrast,
  saturation,
  session,
  focusX = "50",
  focusY = "50",
  initial = "50",
  caption,
}: BeforeAfterItemProps) {
  const initialNum = Math.min(100, Math.max(0, Number(initial) || 50));
  const [split, setSplit] = useState<number>(initialNum);
  const [zoomed, setZoomed] = useState<boolean>(false);
  const rangeId = useId();

  const fx = Math.min(95, Math.max(5, Number(focusX) || 50));
  const fy = Math.min(95, Math.max(5, Number(focusY) || 50));

  const stageStyle = {
    "--split": `${split}%`,
    "--focus-x": `${fx}%`,
    "--focus-y": `${fy}%`,
  } as CSSProperties;

  const zoomStyle: CSSProperties = zoomed
    ? {
        transform: "scale(2.15)",
        transformOrigin: `${fx}% ${fy}%`,
      }
    : {
        transform: "scale(1)",
        transformOrigin: `${fx}% ${fy}%`,
      };

  const beforeRounded = Math.round(split);
  const afterRounded = Math.round(100 - split);

  return (
    <figure className="before-after-compare my-6 rounded-xl border border-white/10 bg-neutral-950/90 overflow-hidden shadow-2xl">
      {(title || sharpness) && (
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-white/10 bg-white/[0.03]">
          <div className="flex flex-wrap items-baseline gap-2 min-w-0">
            {title && (
              <span className="text-sm font-mono font-semibold text-white truncate">
                {title}
              </span>
            )}
            {subtitle && (
              <span className="text-xs font-mono text-neutral-400 truncate">
                {subtitle}
              </span>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
            {sharpness && (
              <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-400/25">
                Sharpness {sharpness}
              </span>
            )}
            {contrast && (
              <span className="px-2 py-0.5 rounded bg-white/5 text-neutral-300 border border-white/10">
                Contrast {contrast}
              </span>
            )}
            {saturation && (
              <span className="px-2 py-0.5 rounded bg-white/5 text-neutral-300 border border-white/10">
                Sat {saturation}
              </span>
            )}
          </div>
        </div>
      )}

      {/* Comparison viewport */}
      <div
        className="before-after-stage relative w-full aspect-video overflow-hidden bg-black select-none"
        style={stageStyle}
      >
        {/* Base layer: After (MetalFX 1440p + RCAS) */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={after}
          alt={`${alt} — After MetalFX 1440p upscaling`}
          loading="lazy"
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover pointer-events-none select-none transition-transform duration-300 ease-out"
          style={zoomStyle}
        />

        {/* Top clipped layer: Before (Raw 1080p HDMI) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{
            clipPath: "inset(0 calc(100% - var(--split, 50%)) 0 0)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={before}
            alt=""
            loading="lazy"
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover pointer-events-none select-none transition-transform duration-300 ease-out"
            style={zoomStyle}
          />
        </div>

        {/* Corner badges */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-3 left-3 z-10 px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-sm border border-retro-red/40 text-[11px] font-mono font-semibold text-orange-300 transition-opacity duration-150"
          style={{ opacity: split < 10 ? 0.15 : 1 }}
        >
          {beforeLabel}
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-3 right-3 z-10 px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-sm border border-emerald-400/40 text-[11px] font-mono font-semibold text-emerald-300 transition-opacity duration-150"
          style={{ opacity: split > 90 ? 0.15 : 1 }}
        >
          {afterLabel}
        </div>

        {/* Vertical divider hairline & centered drag handle */}
        <div
          aria-hidden="true"
          className="before-after-divider pointer-events-none absolute inset-y-0 z-20 -translate-x-1/2 flex items-center justify-center"
          style={{ left: "var(--split, 50%)" }}
        >
          <div className="h-full w-[2px] bg-white/95 shadow-[0_0_12px_rgba(0,0,0,0.85)]" />
          <div className="before-after-knob absolute flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-neutral-950/95 text-white shadow-[0_2px_14px_rgba(0,0,0,0.75)] transition-transform duration-150">
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7l-5 5 5 5M16 7l5 5-5 5" />
            </svg>
          </div>
        </div>

        {/* Native accessible range slider spanning the viewport */}
        <label htmlFor={rangeId} className="sr-only">
          Compare Before and After image for {title ?? alt}
        </label>
        <input
          id={rangeId}
          type="range"
          min={0}
          max={100}
          step={0.5}
          value={split}
          aria-valuetext={`${beforeRounded}% raw 1080p before, ${afterRounded}% MetalFX 1440p after`}
          onPointerDown={() => {
            if (typeof window !== "undefined") {
              window.getSelection()?.removeAllRanges();
            }
          }}
          onChange={(e) => setSplit(Number(e.target.value))}
          className="before-after-overlay-range absolute inset-0 z-30 h-full w-full cursor-ew-resize select-none"
        />
      </div>

      {/* Controls bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 border-t border-white/10 bg-white/[0.02] text-xs font-mono">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSplit(100)}
            className={`px-2 py-1 rounded border transition-colors ${
              split >= 98
                ? "border-retro-red/60 bg-retro-red/15 text-orange-200"
                : "border-white/10 bg-white/5 text-neutral-400 hover:text-white"
            }`}
          >
            100% Before
          </button>
          <button
            type="button"
            onClick={() => setSplit(50)}
            className={`px-2 py-1 rounded border transition-colors ${
              split >= 48 && split <= 52
                ? "border-cyber-yellow/60 bg-cyber-yellow/15 text-cyber-yellow"
                : "border-white/10 bg-white/5 text-neutral-400 hover:text-white"
            }`}
          >
            50 / 50
          </button>
          <button
            type="button"
            onClick={() => setSplit(0)}
            className={`px-2 py-1 rounded border transition-colors ${
              split <= 2
                ? "border-emerald-400/60 bg-emerald-500/15 text-emerald-200"
                : "border-white/10 bg-white/5 text-neutral-400 hover:text-white"
            }`}
          >
            100% After
          </button>
        </div>

        <div className="flex items-center gap-2 ml-auto">
          {session && (
            <span className="hidden sm:inline text-[11px] text-neutral-500">
              {session}
            </span>
          )}
          <button
            type="button"
            onClick={() => setZoomed((z) => !z)}
            aria-pressed={zoomed}
            className={`px-2.5 py-1 rounded border transition-colors ${
              zoomed
                ? "border-cyber-yellow bg-cyber-yellow/15 text-cyber-yellow"
                : "border-white/15 bg-white/5 text-neutral-300 hover:border-white/30 hover:text-white"
            }`}
          >
            {zoomed ? "2.15× Detail Zoom: On" : "2.15× Detail Zoom"}
          </button>
        </div>
      </div>

      {caption && (
        <figcaption className="px-4 py-2 border-t border-white/5 text-xs text-neutral-400 italic">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
