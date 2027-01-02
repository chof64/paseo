// Modified in 2026-2027 for Concurrent (@chof64/concurrent)
// Canonical Concurrent and Paseo Hub brand marks and lockups, sourced directly from
// `assets/brand/` (see `assets/brand/README.md`).

import type * as React from "react";
import hubLockupSvg from "../../../../assets/brand/lockups/hub-white.svg?raw";
import paseoHubLockupSvg from "../../../../assets/brand/lockups/paseo-hub-white.svg?raw";
import concurrentLockupSvg from "../../../../assets/brand/lockups/concurrent-white.svg?raw";
import paseoHubMarkSvg from "../../../../assets/brand/marks/paseo-hub-white.svg?raw";
import concurrentMarkSvg from "../../../../assets/brand/marks/concurrent-white.svg?raw";

interface ParsedMark {
  width: number;
  height: number;
  viewBox: string;
  path: string;
  strokeWidth: number | null;
}

interface ParsedLockup extends ParsedMark {
  wordmarkPath: string;
}

function readAttr(tag: string, name: string, source: string): string {
  const match = tag.match(new RegExp(`${name}="([^"]+)"`));
  if (!match) {
    throw new Error(`Missing ${name} attribute in canonical brand SVG (${source})`);
  }
  return match[1];
}

function readOptionalAttr(tag: string, name: string): string | null {
  return tag.match(new RegExp(`${name}="([^"]+)"`))?.[1] ?? null;
}

function parseSvgHeader(svg: string, source: string) {
  const svgTag = svg.match(/<svg\b[^>]*>/)?.[0];
  if (!svgTag) {
    throw new Error(`Missing <svg> root in canonical brand SVG (${source})`);
  }
  const paths = [...svg.matchAll(/<path\b[^>]*\/?>/g)].map((m) => m[0]);
  return {
    width: Number(readAttr(svgTag, "width", source)),
    height: Number(readAttr(svgTag, "height", source)),
    viewBox: readAttr(svgTag, "viewBox", source),
    paths,
  };
}

function parseMark(svg: string, source: string): ParsedMark {
  const { width, height, viewBox, paths } = parseSvgHeader(svg, source);
  if (paths.length !== 1) {
    throw new Error(`Expected 1 path in brand mark SVG (${source}), found ${paths.length}`);
  }
  const strokeWidthAttr = readOptionalAttr(paths[0], "stroke-width");
  return {
    width,
    height,
    viewBox,
    path: readAttr(paths[0], "d", source),
    strokeWidth: strokeWidthAttr !== null ? Number(strokeWidthAttr) : null,
  };
}

function parseLockup(svg: string, source: string): ParsedLockup {
  const { width, height, viewBox, paths } = parseSvgHeader(svg, source);
  if (paths.length !== 2) {
    throw new Error(`Expected 2 paths in brand lockup SVG (${source}), found ${paths.length}`);
  }
  const strokeWidthAttr = readOptionalAttr(paths[0], "stroke-width");
  return {
    width,
    height,
    viewBox,
    path: readAttr(paths[0], "d", source),
    strokeWidth: strokeWidthAttr !== null ? Number(strokeWidthAttr) : null,
    wordmarkPath: readAttr(paths[1], "d", source),
  };
}

const CONCURRENT_MARK = parseMark(concurrentMarkSvg, "marks/concurrent-white.svg");
const CONCURRENT_HUB_MARK = parseMark(paseoHubMarkSvg, "marks/paseo-hub-white.svg");
const CONCURRENT_LOCKUP = parseLockup(concurrentLockupSvg, "lockups/concurrent-white.svg");
const CONCURRENT_HUB_LOCKUP = parseLockup(paseoHubLockupSvg, "lockups/paseo-hub-white.svg");
const HUB_LOCKUP = parseLockup(hubLockupSvg, "lockups/hub-white.svg");

function MarkPath({ asset }: { asset: ParsedMark }) {
  if (asset.strokeWidth !== null) {
    return (
      <path
        d={asset.path}
        stroke="currentColor"
        strokeWidth={asset.strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    );
  }
  return <path d={asset.path} fill="currentColor" />;
}

function BrandMark({ asset, props }: { asset: ParsedMark; props: React.SVGProps<SVGSVGElement> }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={asset.width}
      height={asset.height}
      viewBox={asset.viewBox}
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <MarkPath asset={asset} />
    </svg>
  );
}

/**
 * Optical horizontal tightening (in 144-unit lockup coordinates) for display-scale lockups.
 * Canonical lockups have a ~91-unit ink-to-ink gap calibrated for ~18–22px header sizes; at
 * 36–48px display sizes that gap reads ~25–30px wide, so `size="display"` pulls the wordmark
 * 44 units closer (~14–16px visual gap, ~1/3 of the mark width) and trims the viewBox to match.
 */
const DISPLAY_GAP_TIGHTEN_UNITS = 44;

export interface BrandLockupProps extends React.SVGProps<SVGSVGElement> {
  /** Optical spacing scale: `"default"` for small UI/header lockups, `"display"` for large headings. */
  size?: "default" | "display";
}

function BrandLockup({ asset, props }: { asset: ParsedLockup; props: BrandLockupProps }) {
  const { size = "default", ...svgProps } = props;
  const tighten = size === "display" ? DISPLAY_GAP_TIGHTEN_UNITS : 0;
  const width = asset.width - tighten;
  const viewBox = tighten > 0 ? `0 0 ${width} ${asset.height}` : asset.viewBox;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={asset.height}
      viewBox={viewBox}
      fill="none"
      aria-hidden="true"
      {...svgProps}
    >
      <MarkPath asset={asset} />
      <path
        d={asset.wordmarkPath}
        fill="currentColor"
        transform={tighten > 0 ? `translate(-${tighten} 0)` : undefined}
      />
    </svg>
  );
}

function TextWordmarkLockup({
  asset,
  label,
  width: baseWidth,
  props,
}: {
  asset: ParsedLockup;
  label: string;
  width: number;
  props: BrandLockupProps;
}) {
  const { size = "default", ...svgProps } = props;
  const tighten = size === "display" ? DISPLAY_GAP_TIGHTEN_UNITS : 0;
  const width = baseWidth - tighten;
  const viewBox = `0 0 ${width} ${asset.height}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={asset.height}
      viewBox={viewBox}
      fill="none"
      aria-hidden="true"
      {...svgProps}
    >
      <MarkPath asset={asset} />
      <text
        x={224 - tighten}
        y={114}
        fill="currentColor"
        fontFamily="var(--font-sans, 'Plus Jakarta Sans', system-ui, sans-serif)"
        fontSize={104}
        fontWeight={600}
        letterSpacing={-2.5}
      >
        {label}
      </text>
    </svg>
  );
}

/** Canonical Concurrent 3x3 mark (700x700 viewBox, filled with currentColor). */
export function PaseoMark(props: React.SVGProps<SVGSVGElement>) {
  return <BrandMark asset={CONCURRENT_MARK} props={props} />;
}

/** Canonical Hub five-petal flower mark (700x700 viewBox, stroked with currentColor). */
export function PaseoHubMark(props: React.SVGProps<SVGSVGElement>) {
  return <BrandMark asset={CONCURRENT_HUB_MARK} props={props} />;
}

/** Concurrent brand lockup (mark + wordmark). */
export function PaseoLockup(props: BrandLockupProps) {
  return (
    <TextWordmarkLockup asset={CONCURRENT_LOCKUP} label="Concurrent" width={820} props={props} />
  );
}

/** Concurrent Hub brand lockup (flower mark + wordmark). */
export function PaseoHubLockup(props: BrandLockupProps) {
  return (
    <TextWordmarkLockup
      asset={CONCURRENT_HUB_LOCKUP}
      label="Concurrent Hub"
      width={1060}
      props={props}
    />
  );
}

/** Canonical Hub lockup (flower mark + "Hub"), used where Concurrent is already on screen. */
export function HubLockup(props: BrandLockupProps) {
  return <BrandLockup asset={HUB_LOCKUP} props={props} />;
}
