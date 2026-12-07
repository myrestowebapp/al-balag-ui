---
name: BALAG Editorial
colors:
  surface: '#fcf9f8'
  surface-dim: '#dcd9d9'
  surface-bright: '#fcf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f2'
  surface-container: '#f0eded'
  surface-container-high: '#eae7e7'
  surface-container-highest: '#e5e2e1'
  on-surface: '#1b1b1c'
  on-surface-variant: '#4d4351'
  inverse-surface: '#303030'
  inverse-on-surface: '#f3f0ef'
  outline: '#7f7383'
  outline-variant: '#d0c2d3'
  surface-tint: '#843ab4'
  primary: '#4e0078'
  on-primary: '#ffffff'
  primary-container: '#6a1b9a'
  on-primary-container: '#da9cff'
  inverse-primary: '#e4b5ff'
  secondary: '#006d43'
  on-secondary: '#ffffff'
  secondary-container: '#75f8b3'
  on-secondary-container: '#007147'
  tertiary: '#4e0076'
  on-tertiary: '#ffffff'
  tertiary-container: '#6c169c'
  on-tertiary-container: '#db9bff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#f4d9ff'
  primary-fixed-dim: '#e4b5ff'
  on-primary-fixed: '#2f004b'
  on-primary-fixed-variant: '#6a1b9a'
  secondary-fixed: '#78fbb6'
  secondary-fixed-dim: '#59de9b'
  on-secondary-fixed: '#002111'
  on-secondary-fixed-variant: '#005232'
  tertiary-fixed: '#f5d9ff'
  tertiary-fixed-dim: '#e5b4ff'
  on-tertiary-fixed: '#30004b'
  on-tertiary-fixed-variant: '#6c179d'
  background: '#fcf9f8'
  on-background: '#1b1b1c'
  surface-variant: '#e5e2e1'
typography:
  display-lg:
    fontFamily: Noto Sans Malayalam
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 38px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Noto Sans Malayalam
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 34px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Noto Sans Malayalam
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  headline-sm:
    fontFamily: Poppins
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
  title-md:
    fontFamily: Noto Sans Malayalam
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Noto Sans Malayalam
    fontSize: 17px
    fontWeight: '400'
    lineHeight: 29px
  body-md:
    fontFamily: Noto Sans Malayalam
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 25px
  body-sm:
    fontFamily: Poppins
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-lg:
    fontFamily: Poppins
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-md:
    fontFamily: Poppins
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Poppins
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
    letterSpacing: 0.03em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1rem
  margin: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2rem
---

## Brand & Style

This design system shapes a premium, modern, and minimal digital publishing experience for a Malayalam literary magazine mobile application. It bridges the quiet dignity of traditional Malayalam print periodicals with the fluid ergonomics of contemporary mobile reading.

- **Target Audience:** Malayalam readers, literary enthusiasts, and cultural audiences seeking long-form essays, poetry, fiction, and curated editorial features on Android mobile devices (393 × 852 px baseline).
- **Emotional Response:** Calm focus, cultural pride, intellectual warmth, and effortless readability. The interface recedes during reading while maintaining a refined, collectible magazine presence during discovery.
- **Design Style:** **Minimalism** paired with **Corporate / Modern** editorial clarity. Clean white reading surfaces sit over a soft lavender-tinted canvas, accented by deep royal purple and emerald green. Subtle ambient shadows and generous whitespace replace heavy borders, creating a distraction-free literary sanctuary.

## Colors

The palette balances regal literary heritage with crisp, modern legibility:

- **Primary (`#6A1B9A` — Deep Royal Purple):** Used for primary actions, active navigation states, featured issue badges, and editorial section markers.
- **Primary Light (`#9C4DCC`):** Used sparingly in subtle linear gradients for featured issue banners, subscription highlights, and hover/pressed states.
- **Secondary / Accent (`#00A86B` — Emerald Green):** Reserved for positive reading milestones, "New Issue" indicators, bookmark confirmations, and audio/read-aloud controls.
- **Canvas Background (`#F7F6FF` — Soft Lavender Tint):** Provides a gentle, eye-friendly backdrop behind cards and navigation chrome, reducing starkness.
- **Surface (`#FFFFFF` — Clean White):** Dedicated to article reading canvases, story cards, and bottom sheets to maximize contrast for Malayalam script.
- **Text Hierarchy:** Primary text uses `#1F1F1F` for high-contrast, glare-free reading; secondary text (bylines, timestamps, metadata) uses `#6B7280`.

## Typography

Typography is the core of this design system, pairing **Noto Sans Malayalam** for all literary content with **Poppins** for English UI chrome, navigation, and metadata.

- **Malayalam Editorial Scale:** Malayalam script features tall ascenders, descenders, and complex conjuncts. Body text (`body-lg` at `17px` / `29px` line height) is tuned for sustained mobile reading without crowding. Headlines (`display-lg` at `28px`, `headline-lg` at `24px`) establish clear magazine hierarchy.
- **English UI Scale:** **Poppins** handles buttons, category chips, timestamps, and settings labels (`label-lg` through `label-sm`), providing geometric clarity that complements the rounded forms of Malayalam script.
- **Mobile-First Sizing:** All display sizes are capped at `28px` to fit comfortably within the `393px` viewport width without awkward line breaks.

## Layout & Spacing

The layout uses a **4-column fluid grid** tailored for the `393 × 852 px` Android mobile viewport, with `16px` (`1rem`) outer margins and `16px` (`1rem`) column gutters.

- **Editorial Rhythm:** Generous vertical breathing room (`space-lg` / `24px` between major sections, `space-md` / `16px` between cards) prevents visual fatigue and gives each article cover room to breathe.
- **Reading Canvas:** Inside article views, content spans the full 4-column width with `20px`–`24px` horizontal padding to maintain an optimal `345px`–`353px` measure for Malayalam prose.
- **Adaptation:** On wider tablet viewports (`>= 600px`), the grid expands to 8 columns with `24px` margins, allowing magazine issue grids to reflow from 1-column lists into 2-column editorial cards while keeping article reading widths capped for comfort.

## Elevation & Depth

Hierarchy is communicated through **tonal layers** and **ambient shadows** rather than heavy borders:

- **Surface Layering:** The `#F7F6FF` lavender-tinted canvas sits at the base, while `#FFFFFF` cards and reading sheets float cleanly above it.
- **Ambient Shadows:** Cards and floating controls use soft, diffused shadows tinted with deep purple (`rgba(106, 27, 154, 0.06)` to `0.10`) and a `12px`–`20px` blur radius with `4px` vertical offset. This creates a gentle, paper-like lift.
- **Subtle Outlines:** Where separation is needed on white surfaces (such as input fields or dividers), use ultra-light `1px` borders in `#E5E7EB` or `rgba(106, 27, 154, 0.08)`.

## Shapes

This design system adopts a **Rounded (`2`)** shape language, balancing modern Android friendliness with editorial refinement:

- **Cards & Containers:** Standard cards use `12px` (`0.75rem`) to `16px` (`1rem`, `rounded-lg`) corner radii, softening the grid without feeling overly playful.
- **Buttons & Chips:** Primary buttons use `12px` (`0.75rem`) radius, while category filter chips and status badges use full pill rounding (`9999px`) for quick visual scanning.
- **Bottom Sheets & Modals:** Top corners use `24px` (`1.5rem`, `rounded-xl`) to anchor smoothly to the bottom of the `393 × 852 px` screen.

## Components

All components use editable vector-based SVG icons (`24 × 24 px` grid, `1.75px` stroke weight) and adhere to minimum `48 × 48 px` touch targets.

- **Buttons:**
  - *Primary:* Solid `#6A1B9A` fill, `#FFFFFF` Poppins `label-lg` text, `12px` radius, subtle purple ambient shadow.
  - *Secondary / Ghost:* Transparent fill with `#6A1B9A` text and `1px` border at `20%` opacity.
  - *Accent Action:* `#00A86B` fill reserved for "Read Now" or "Download Issue" CTAs.
- **Chips:** Pill-shaped (`9999px` radius) with `8px` vertical and `14px` horizontal padding. Unselected chips use `#FFFFFF` with `#6B7280` text; selected chips use `#6A1B9A` at `10%` opacity with `#6A1B9A` bold text.
- **Cards (Editorial & Issue):** `#FFFFFF` surface, `16px` corner radius, `16px` internal padding, and soft ambient shadow. Feature a 16:9 or 3:4 cover thumbnail, Malayalam `headline-md` title, `body-md` excerpt, and `label-md` author/read-time metadata.
- **Lists:** Clean vertical stacks with `12px` gaps. Article list items pair a `72 × 72 px` rounded (`12px`) thumbnail with Malayalam title and English metadata.
- **Input Fields:** `#FFFFFF` background, `12px` radius, `1px` `#E5E7EB` border (transitions to `1.5px` `#6A1B9A` on focus), `14px` vertical padding.
- **Checkboxes & Radio Buttons:** `20 × 20 px` hit targets with `#6A1B9A` active fill and crisp white checkmarks.
- **Reading Toolbar (Product-Specific):** A floating or docked bottom bar on article screens offering font-size adjustment (`A-` / `A+`), bookmark toggle (`#00A86B` active state), and share action, keeping the reading canvas distraction-free.