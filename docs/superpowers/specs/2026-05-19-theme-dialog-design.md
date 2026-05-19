# Theme Customization Dialog — Design Spec

## Overview

Replace the existing inline `ThemeEditor` in the builder's left sidebar with a "Customize Theme" button that opens a full-screen dialog. All theme changes apply live to the canvas. The dialog covers: three named colors, a Google Fonts picker, button shape, and mood (light/dark).

---

## Data Model

### `SiteTheme` (expanded from current)

```ts
interface SiteTheme {
  primaryColor: string    // hex — CTA buttons
  secondaryColor: string  // hex — section backgrounds
  accentColor: string     // hex — decorative bars, icons, markers
  font: string            // Google Font name, e.g. "Playfair Display"
  buttonShape: 'sharp' | 'rounded'
  mood: 'light' | 'dark'
}
```

**Backward-compat defaults** (applied when reading DB records that only have the old `{ primaryColor, font }` shape):

| Field | Default |
|---|---|
| `secondaryColor` | `#F1F5F9` |
| `accentColor` | same as `primaryColor` |
| `font` | old `'sans'` → `"Inter"`, old `'serif'` → `"Playfair Display"`, missing → `"Inter"` |
| `buttonShape` | `'rounded'` |
| `mood` | `'light'` |

A `migrateTheme(raw)` helper in `src/lib/defaults.ts` applies these defaults at read time so no DB migration is required.

---

## Components

### `ThemeButton` (replaces `ThemeEditor`)

Location: `src/components/builder/ThemeButton.tsx`

Rendered at the bottom of the left sidebar in `BuilderShell`. Contains:
- A full-width "🎨 Customize Theme" button that opens `ThemeDialog`
- A read-only status chip below: three small color dots (primary / secondary / accent) + font name + button shape — always visible so the current theme is legible without opening the dialog

### `ThemeDialog`

Location: `src/components/builder/ThemeDialog.tsx`

A shadcn `Dialog` (modal, centered). Receives `theme` and `onChange` — every control fires `onChange` immediately (live preview). The "Done" button just closes the dialog; there is no explicit Apply step.

**Dialog sections:**

1. **Colors** — three rows (Primary, Secondary, Accent), each with:
   - Label + description (e.g. "Buttons & CTAs")
   - Six preset color swatches
   - Hex input with a colored square preview; validates on blur (ignores invalid hex)

2. **Font** — searchable combobox:
   - Text input filters the bundled font list (`src/lib/googleFonts.ts`, ~1,500 entries) as the user types
   - List items render their name in their own typeface via a dynamically injected `<link>` tag (per-font, deduplicated)
   - Selected font highlighted with a blue left border
   - Preview strip below the list shows "The Quick Brown Fox" + alphabet in the selected font

3. **Buttons** — two-option toggle: Sharp (4px radius) / Rounded (9999px radius)

4. **Mood** — two-option toggle: Light / Dark

### Font loading

**Builder (client-side):** `src/lib/loadGoogleFont.ts` — a singleton helper that maintains a `Set<string>` of already-injected fonts. Calling `loadGoogleFont("Playfair Display")` checks the set, then injects a `<link>` tag into `document.head`. Called from `ThemeDialog` on every font selection.

**Public site (server-side):** `app/r/[slug]/page.tsx` renders a `<link>` tag directly in the Server Component JSX. Next.js App Router hoists it to `<head>` automatically:

```tsx
<link
  rel="stylesheet"
  href={`https://fonts.googleapis.com/css2?family=${encodeURIComponent(theme.font)}:wght@400;600;700&display=swap`}
/>
```

### `src/lib/googleFonts.ts`

Exports a sorted `string[]` of ~1,500 Google Font names, sourced from the `google-fonts-complete` npm package or an equivalent static JSON. No API key required.

---

## Section updates

All section components receive the expanded `SiteTheme`. Changes:

| Element | Was | Now |
|---|---|---|
| Decorative rule bars (`w-10 h-1`) | `primaryColor` | `accentColor` |
| Contact / reservations icons | `primaryColor` | `accentColor` |
| Menu category marker | `primaryColor` | `accentColor` |
| CTA button backgrounds | `primaryColor` | `primaryColor` (unchanged) |
| Button `borderRadius` | hardcoded (`rounded-full` / class) | inline style from `buttonShape` |
| Heading font family | `theme.font === 'serif'` class | `fontFamily: theme.font` inline style |
| Alternating section backgrounds | hardcoded `bg-white` / `bg-gray-50` | sections that were `bg-gray-50` use `secondaryColor`; sections that were `bg-white` stay white |
| Dark mood | n/a | when `mood === 'dark'`: section wrapper gets dark `bg` + light `color` overrides |

Button radius values: `sharp` → `4px`, `rounded` → `9999px`.

---

## Sidebar layout change

`BuilderShell.tsx`: swap `<ThemeEditor … />` for `<ThemeButton … />`. Pass `theme` and `setTheme` — the dialog state (`open` / `setOpen`) lives inside `ThemeButton`.

---

## Public site

`app/r/[slug]/page.tsx` (or the layout wrapping it): call `loadGoogleFont(site.data.theme.font)` before rendering sections so the font is available immediately.

---

## Backward compatibility

`migrateTheme` is called in two places:
1. `src/lib/db.ts` when deserializing a site row
2. The builder page server component before passing `site` to `BuilderShell`

This ensures old DB records always surface a fully-typed `SiteTheme` with no undefined fields.

---

## Out of scope (v1)

- Dark mode in section components is included (mood toggle present, sections check `theme.mood`)
- Font weight / size controls
- Custom uploaded fonts
