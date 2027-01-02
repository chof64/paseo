<!-- Modified in 2026-2027 for Concurrent (@chof64/concurrent) -->

# Brand assets

Canonical marks, lockups, and wordmark font for **Concurrent** and **Paseo Hub**. These are the source assets for the icons across the app, desktop client, website, docs, and Hub.

## Brand architecture

- **Concurrent** (3×3 geometric mark): the local client, daemon, CLI, SDK, and small account features (sign-in, share links, tunnels).
- **Paseo Hub** (flower mark): the software factory, team features, hosted service, and paid plans (`Hub Free`, `Hub Solo`, `Hub Team`).
- **Hub** (flower mark + `Hub`): used only where the main mark is already on screen, such as inside the Hub dashboard header.

## Specifications

### Marks

Both marks sit on a `700 × 700` viewBox centered to a ~`528`-unit ink footprint:

- **Concurrent (`marks/concurrent-*.svg`)**: filled 3×3 grid (top-left rounded square + 8 circles) normalized `0.88×` from the `1024 × 1024` source icon's `600`-unit grid into a `528`-unit footprint (`86..614`).
- **Paseo Hub (`marks/paseo-hub-*.svg`)**: five-petal looped flower (variant A) with a `12°` clockwise petal lean, single-line `50` stroke width and `527` footprint.

Colors:

- `white` (`#FFFFFF`) for dark surfaces (`#101615`, `#101010`, `#000000`)
- `black` (`#000000`) for light surfaces
- `green` (`#20744A`) brand accent

### Lockups

All lockups (`lockups/*.svg`) share a `144`-unit height (`140`-unit ink height with a `2`-unit margin on all sides) so stacked lockups align cleanly:

- **Font**: Plus Jakarta Sans SemiBold (`600`), bundled in `fonts/PlusJakartaSans-SemiBold.ttf` under the SIL Open Font License 1.1 (`fonts/OFL.txt`).
- **Outlined text**: lockup SVGs outline the wordmark to `<path>` elements so they render identically everywhere without the font installed.
- **Proportions**: marks are `15%` larger against text and `20%` closer than the original website header baseline (`24 px` box, `12 px` gap, `18 px` text).
- **Optical balance**: in the `concurrent` lockup, the filled 3×3 mark is scaled to `90%` so `Concurrent`, `Paseo Hub`, and `Hub` sit at equal visual weight when shown together.

## Files

```text
assets/brand/
  build.mjs                     Regenerates all marks and lockups
  build-app-icons.mjs           Regenerates desktop, mobile, favicon, and website icons
  app-icons/
    concurrent-lit.png
    concurrent-dev-lit.png
  fonts/
    PlusJakartaSans-SemiBold.ttf
    OFL.txt
  marks/
    concurrent-white.svg
    concurrent-black.svg
    concurrent-green.svg
    paseo-hub-white.svg
    paseo-hub-black.svg
    paseo-hub-green.svg
  lockups/
    concurrent-white.svg
    concurrent-black.svg
    paseo-hub-white.svg
    paseo-hub-black.svg
    hub-white.svg
    hub-black.svg
```

## Regenerate

```sh
node assets/brand/build.mjs
```

## App icons

`build-app-icons.mjs` renders every desktop, mobile, PWA, app favicon, and website icon from `marks/concurrent-white.svg`: the white 3×3 Concurrent mark on a black tile, and a blueprint tile for desktop development builds. Regenerate them after changing the mark:

```sh
node assets/brand/build-app-icons.mjs
```

The icons that ship are flat. Each platform masks and lights its own icons, so lit artwork ends up lit twice. `app-icons/` keeps a lit version of the two desktop icons, a baked approximation of macOS Liquid Glass. Nothing uses them.

Standard tiles preserve the `600 / 1024` (`58.6%`) mark scale from the `1024 × 1024` source icon. Small targets (`≤ 32 px` desktop PNG/ICO/ICNS slots and `48 px` favicons) use the canonical `528 / 700` (`75.4%`) optical scale so dots and gaps remain crisp at `16 px`–`32 px`.

The packaged Mac app (`packages/desktop/assets/icon.icon`) and the iOS app (`packages/app/assets/images/Concurrent.icon`) take their icons from Icon Composer documents the script writes. Xcode's `actool` (26 or later) compiles them into live Liquid Glass layers plus dark, tinted, clear, and pre-26 fallback assets. iOS builds use only `Concurrent.icon`; `packages/app/assets/images/icon.png` serves the root Expo `icon` field and Android legacy icons.

Android uses separate `android-icon-foreground.png` and `android-icon-monochrome.png` layers sized to `44%` canvas ink so the 3×3 mark's `1.384×` circumscribed circle fits inside the `66 dp` circular safe zone on a `108 dp` adaptive canvas. The web manifest splits rounded `purpose: "any"` icons from full-bleed opaque `purpose: "maskable"` icons sized to `56%` ink inside the central `80%` safe circle.

To see what Apple renders from either Icon Composer document without packaging the app, export it with Icon Composer's command line tool on a Mac:

```sh
"/Applications/Xcode.app/Contents/Applications/Icon Composer.app/Contents/Executables/ictool" \
  packages/app/assets/images/Concurrent.icon --export-image --output-file icon.png \
  --platform iOS --rendition Default --width 1024 --height 1024 --scale 1
```

`--rendition` also takes `Dark`, `TintedLight`, `TintedDark`, `ClearLight`, and `ClearDark`.
