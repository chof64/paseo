// Modified in 2026-2027 for Concurrent (@chof64/concurrent)
import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { HubLockup, PaseoHubLockup, PaseoHubMark, PaseoLockup, PaseoMark } from "./paseo-brand";

const REPO_ROOT = path.resolve(import.meta.dirname, "../../../..");
const BRAND_ROOT = path.join(REPO_ROOT, "assets/brand");
const WEBSITE_PUBLIC = path.join(REPO_ROOT, "packages/website/public");

function extractPathData(svg: string): string[] {
  return [...svg.matchAll(/\bd="([^"]+)"/g)].map((m) => m[1]);
}

describe("paseo brand assets", () => {
  it("renders canonical Concurrent and Paseo Hub marks with currentColor", () => {
    const paseoHtml = renderToStaticMarkup(<PaseoMark className="h-6 w-6" />);
    const hubHtml = renderToStaticMarkup(<PaseoHubMark className="h-6 w-6" />);
    const canonicalConcurrent = readFileSync(
      path.join(BRAND_ROOT, "marks/concurrent-white.svg"),
      "utf8",
    );
    const canonicalHub = readFileSync(path.join(BRAND_ROOT, "marks/paseo-hub-white.svg"), "utf8");

    expect(paseoHtml).toContain('viewBox="0 0 700 700"');
    expect(paseoHtml).toContain('fill="currentColor"');
    expect(extractPathData(paseoHtml)).toEqual(extractPathData(canonicalConcurrent));

    expect(hubHtml).toContain('viewBox="0 0 700 700"');
    expect(hubHtml).toContain('stroke="currentColor"');
    expect(hubHtml).toContain('stroke-width="50"');
    expect(extractPathData(hubHtml)).toEqual(extractPathData(canonicalHub));
  });

  it("renders Concurrent, Concurrent Hub, and Hub lockups at shared 144-unit height", () => {
    const concurrentHtml = renderToStaticMarkup(<PaseoLockup className="h-6 w-auto" />);
    expect(concurrentHtml).toContain('viewBox="0 0 820 144"');
    expect(concurrentHtml).toContain('height="144"');
    expect(concurrentHtml).toContain('fill="currentColor"');
    expect(concurrentHtml).toContain(">Concurrent<");

    const concurrentHubHtml = renderToStaticMarkup(<PaseoHubLockup className="h-6 w-auto" />);
    expect(concurrentHubHtml).toContain('viewBox="0 0 1060 144"');
    expect(concurrentHubHtml).toContain(">Concurrent Hub<");

    const hubHtml = renderToStaticMarkup(<HubLockup className="h-6 w-auto" />);
    const canonicalHub = readFileSync(path.join(BRAND_ROOT, "lockups/hub-white.svg"), "utf8");
    expect(hubHtml).toContain('viewBox="0 0 461 144"');
    expect(extractPathData(hubHtml)).toEqual(extractPathData(canonicalHub));
  });

  it("tightens symbol-to-wordmark spacing for display-scale lockups", () => {
    const html = renderToStaticMarkup(<PaseoHubLockup size="display" className="h-12 w-auto" />);

    expect(html).toContain('viewBox="0 0 1016 144"');
    expect(html).toContain('width="1016"');
    expect(html).toContain('x="180"');
    expect(html).toContain(">Concurrent Hub<");
  });

  it("keeps public/logo.svg and public/favicon.svg aligned with assets/brand", () => {
    const canonicalConcurrent = readFileSync(
      path.join(BRAND_ROOT, "marks/concurrent-white.svg"),
      "utf8",
    );
    const publicLogo = readFileSync(path.join(WEBSITE_PUBLIC, "logo.svg"), "utf8").replace(
      /^<!--[\s\S]*?-->\n/,
      "",
    );
    const publicFavicon = readFileSync(path.join(WEBSITE_PUBLIC, "favicon.svg"), "utf8");

    expect(publicLogo).toBe(canonicalConcurrent);
    expect(publicFavicon).toContain('<rect width="700" height="700" rx="156" fill="#000000"');
    expect(extractPathData(publicFavicon)).toEqual(extractPathData(canonicalConcurrent));
  });

  it("ships a multi-size favicon.ico with 48, 32, and 16px entries", () => {
    const ico = readFileSync(path.join(WEBSITE_PUBLIC, "favicon.ico"));
    expect(ico.readUInt16LE(0)).toBe(0);
    expect(ico.readUInt16LE(2)).toBe(1);
    const count = ico.readUInt16LE(4);
    const sizes: number[] = [];
    for (let i = 0; i < count; i += 1) {
      sizes.push(ico[6 + i * 16] || 256);
    }
    expect(sizes).toEqual([48, 32, 16]);
  });
});
