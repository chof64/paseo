// Modified in 2026-2027 for Concurrent (@chof64/concurrent)
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { renderWebProbe } from "./test-web-probe";

const CANONICAL_SVG = readFileSync(
  path.resolve(import.meta.dirname, "../../../../../assets/brand/marks/concurrent-white.svg"),
  "utf8",
);
const CANONICAL_PATH = CANONICAL_SVG.match(/d="([^"]+)"/)?.[1] ?? "";

describe("PaseoLogo", () => {
  it("renders the canonical filled Concurrent mark and tracks theme foreground color", async () => {
    const result = await renderWebProbe(`
      import React from "react";
      import { renderToStaticMarkup } from "react-dom/server";
      import { StyleSheet, UnistylesRuntime } from "react-native-unistyles";
      import { PaseoLogo } from "./src/components/icons/paseo-logo";

      StyleSheet.configure({
        themes: {
          light: { colors: { foreground: "#111111" } },
          dark: { colors: { foreground: "#eeeeee" } },
        },
        settings: { initialTheme: "light" },
      });

      const explicit = renderToStaticMarkup(<PaseoLogo size={24} color="#123456" />);
      const light = renderToStaticMarkup(<PaseoLogo size={32} />);
      const cropped = renderToStaticMarkup(<PaseoLogo size={72} cropped />);
      UnistylesRuntime.setTheme("dark");
      const dark = renderToStaticMarkup(<PaseoLogo size={32} />);
      console.log(JSON.stringify({ explicit, light, cropped, dark }));
    `);

    expect(result.status, result.stderr).toBe(0);
    const rendered = JSON.parse(result.stdout) as {
      explicit: string;
      light: string;
      cropped: string;
      dark: string;
    };

    expect(CANONICAL_PATH.length).toBeGreaterThan(0);
    expect(rendered.explicit).toContain('width="24"');
    expect(rendered.explicit).toContain('height="24"');
    expect(rendered.explicit).toContain('viewBox="0 0 700 700"');
    expect(rendered.explicit).toContain(`d="${CANONICAL_PATH}"`);
    expect(rendered.explicit).toContain('fill="#123456"');

    expect(rendered.cropped).toContain('width="72"');
    expect(rendered.cropped).toContain('viewBox="86 86 528 528"');

    expect(rendered.light).toContain('width="32"');
    expect(rendered.light).toContain('fill="#111111"');
    expect(rendered.dark).toContain('fill="#eeeeee"');
  });

  it("renders the Concurrent lockup (mark + wordmark) and tracks theme foreground color", async () => {
    const result = await renderWebProbe(`
      import React from "react";
      import { renderToStaticMarkup } from "react-dom/server";
      import { StyleSheet, UnistylesRuntime } from "react-native-unistyles";
      import { PaseoLockup } from "./src/components/icons/paseo-logo";

      StyleSheet.configure({
        themes: {
          light: { colors: { foreground: "#111111" } },
          dark: { colors: { foreground: "#eeeeee" } },
        },
        settings: { initialTheme: "light" },
      });

      const explicit = renderToStaticMarkup(<PaseoLockup height={22} color="#123456" />);
      const light = renderToStaticMarkup(<PaseoLockup height={22} />);
      UnistylesRuntime.setTheme("dark");
      const dark = renderToStaticMarkup(<PaseoLockup height={22} />);
      console.log(JSON.stringify({ explicit, light, dark }));
    `);

    expect(result.status, result.stderr).toBe(0);
    const rendered = JSON.parse(result.stdout) as {
      explicit: string;
      light: string;
      dark: string;
    };

    expect(rendered.explicit).toContain('height="22"');
    expect(rendered.explicit).toContain(`d="${CANONICAL_PATH}"`);
    expect(rendered.explicit).toContain('fill="#123456"');
    expect(rendered.explicit).toContain("Concurrent");

    expect(rendered.light).toContain('fill="#111111"');
    expect(rendered.light).toContain("Concurrent");
    expect(rendered.dark).toContain('fill="#eeeeee"');
  });
});
