---
name: Chem-ElectroLabs
description: Pixel-art learning adventure for high-school electrochemistry.
colors:
  primary: "#9b7bff"
  primary-deep: "#7955e8"
  primary-surface: "#292340"
  secondary: "#c7ff4a"
  secondary-surface: "#263716"
  anode-orange: "#ffad5a"
  anode-surface: "#392719"
  cathode-cyan: "#61e8ff"
  cathode-surface: "#12343d"
  neutral-bg: "#090a18"
  neutral-panel: "#11142a"
  neutral-raised: "#191e3c"
  neutral-text: "#f7f6ff"
  neutral-copy: "#dddaf0"
  neutral-muted: "#aaa8c6"
  neutral-border: "#45416f"
typography:
  display:
    fontFamily: "Pixelify Sans, monospace"
    fontSize: "clamp(1.75rem, 4vw, 2.7rem)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Pixelify Sans, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Plus Jakarta Sans, Inter, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Pixelify Sans, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 700
    lineHeight: 1.25
rounded:
  none: "0px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.secondary}"
    textColor: "#10120a"
    rounded: "{rounded.none}"
    padding: "12px 16px"
    height: "44px"
  button-secondary:
    backgroundColor: "{colors.neutral-raised}"
    textColor: "{colors.neutral-text}"
    rounded: "{rounded.none}"
    padding: "12px 16px"
    height: "44px"
  input:
    backgroundColor: "#0c1022"
    textColor: "{colors.neutral-text}"
    rounded: "{rounded.none}"
    height: "44px"
  navigation-active:
    backgroundColor: "#202536"
    textColor: "{colors.secondary}"
    rounded: "{rounded.none}"
    height: "44px"
  panel:
    backgroundColor: "{colors.neutral-panel}"
    textColor: "{colors.neutral-copy}"
    rounded: "{rounded.none}"
    padding: "20px"
---

# Design System: Chem-ElectroLabs

## Overview

**Creative North Star: “The Pixel Chemistry Quest”**

Chem-ElectroLabs turns electrochemistry study into a focused retro game journey. A midnight navy canvas, fine pixel grid, sparse lime stars, and violet navigation frame original chemistry lab illustrations. The visual world is playful at the edges while lesson text and chemical notation remain easy to read.

Pixel lettering belongs to headings and compact labels. Plus Jakarta Sans carries paragraphs, controls, and tables. Inline SVG geometry depicts the lab, electrodes, ions, and electron path. Existing lesson and quiz behavior remains the source of progress and feedback.

**Key Characteristics:**
- Dark navy pixel canvas with a restrained grid and scattered stars.
- Violet navigation; lime electrons and progress; orange anode/oxidation; cyan cathode/reduction.
- Crisp inline vector chemistry scenes and square, tactile controls.
- Readable sans-serif body and formula content.

## Colors

The palette pairs a deep night-lab background with bright, role-specific electrochemistry accents.

### Primary
- **Arcade Violet** (`{colors.primary}`): Brand navigation, borders, and the active path.
- **Deep Violet** (`{colors.primary-deep}`): Darker violet action and interaction surfaces.
- **Violet Panel Tint** (`{colors.primary-surface}`): Supporting surfaces behind violet-labeled information.

### Secondary
- **Electron Lime** (`{colors.secondary}`): Electron paths, current, progress, and primary calls to action.
- **Lime Shadow Surface** (`{colors.secondary-surface}`): Subdued success and progress background.

### Tertiary
- **Anode Orange** (`{colors.anode-orange}`): Anode and oxidation labels.
- **Oxidation Surface** (`{colors.anode-surface}`): Background for oxidation and caution content.
- **Cathode Cyan** (`{colors.cathode-cyan}`): Cathode and reduction labels, links, and focus outline.
- **Reduction Surface** (`{colors.cathode-surface}`): Background for reduction content.

### Neutral
- **Night Canvas** (`{colors.neutral-bg}`): Main page background.
- **Lab Panel** (`{colors.neutral-panel}`): Cards, navigation, and content surfaces.
- **Raised Panel** (`{colors.neutral-raised}`): Secondary control and hover surface.
- **Bright Chalk** (`{colors.neutral-text}`): High-priority text and headings.
- **Soft Chalk** (`{colors.neutral-copy}`): Paragraphs and general content.
- **Muted Lavender** (`{colors.neutral-muted}`): Supporting labels and inactive navigation.
- **Violet Slate** (`{colors.neutral-border}`): Structural borders and dividers.

### Named Rules
**The Chemistry Color Rule.** Keep orange for anode/oxidation, cyan for cathode/reduction, and lime for electrons/current/progress wherever those meanings appear.

## Typography

**Display Font:** Pixelify Sans (monospace fallback)
**Body Font:** Plus Jakarta Sans (Inter and system sans-serif fallbacks)
**Label/Mono Font:** Pixelify Sans for compact labels; chemical formulas keep their math renderer or body face.

**Character:** Pixelify Sans gives headings a playful game identity. The sans-serif body face preserves long-form readability and clear scientific notation.

### Hierarchy
- **Display** (700, responsive 1.75–2.7rem, 1.12 line height): Hero and primary lesson titles.
- **Headline** (700, 1.5rem, 1.2 line height): Section headings.
- **Title** (700, approximately 1.25rem): Card and content titles.
- **Body** (400, 1rem, 1.6 line height): Paragraphs, lesson content, and descriptions.
- **Label** (700, 0.9rem): Navigation and short state labels; never use pixel text for paragraphs.

### Named Rules
**The Readable Formula Rule.** Use a clear sans-serif or math renderer for paragraphs, tables, reactions, and formulas; reserve pixel lettering for headings and compact labels.

## Layout

The application uses a centered content frame up to 82rem wide with responsive page gutters. Home hero content is a two-column copy-and-illustration composition that stacks on narrow screens. The shared header switches to a compact mobile menu below the extra-large breakpoint; touch controls are at least 44px tall. Glossary tables use a minimum width and horizontal scrolling on phones. The lesson page centers its content in a narrower 5xl frame and groups module objectives, progress, and lesson material in vertical sections.

The common spacing rhythm follows 8px increments, with tighter 12px gaps and larger 24px/32px section separations.

## Elevation & Depth

Depth is structural and tactile: dark tonal panels, visible violet borders, and hard square offset shadows. Keep shadows crisp and directional on controls and prominent panels; avoid blurred glass effects.

### Shadow Vocabulary
- **Tactile action** (`4px 4px 0 #03040d`): Primary and secondary buttons.
- **Hero slab** (`8px 8px 0 #03040d`): Home hero panel.
- **Small badge lift** (`3px 3px 0 #03040d`): Compact active navigation and brand mark.

### Named Rules
**The Pixel Depth Rule.** Use a hard, square offset shadow with an outlined surface; keep the background and panel hierarchy visible beneath it.

## Shapes

The interface uses square corners throughout the shared pixel world. Borders are visible and generally 1–2px; primary panels and the hero use stronger violet outlines. Progress tracks, buttons, inputs, chips, and cards follow the same squared silhouette.

## Components

### Buttons
- **Shape:** Square corners (0px), with a hard offset shadow on main actions.
- **Primary:** Electron-lime background with near-black text; 12px by 16px padding and a 44px minimum height.
- **Hover / Focus:** Small stepped lift on hover; cyan 3px visible focus outline with 3px offset.
- **Secondary:** Raised navy surface with a violet border and bright text.
- **Danger:** Dark rose surface with a light rose border and readable pale text.

### Chips
- **Style:** Compact squared labels on dark tonal surfaces with a border.
- **State:** Active lesson navigation uses lime text and border; completed lesson steps use lime; simulation steps use orange.

### Cards / Containers
- **Corner Style:** Square (0px).
- **Background:** Dark navy panel or raised panel.
- **Shadow Strategy:** Hard offset shadow on prominent panels and interactive elements.
- **Border:** Violet or violet-slate full border; semantic panels use their role color.
- **Internal Padding:** Commonly 16–32px depending on content density.

### Inputs / Fields
- **Style:** Dark input surface, light text, squared violet-slate border, 44px minimum height.
- **Focus:** 3px cyan visible outline with 3px offset.
- **Error / Disabled:** Existing components retain their established states; preserve their copy and behavior.

### Navigation
- **Style:** Pixelify Sans labels with icon and text. Inactive links are muted lavender; active route gets a lime border, text, and square offset shadow.
- **Mobile treatment:** Compact brand with hamburger and logout actions; navigation opens in a dark full-width dropdown.

### Pixel Lab Scene
The home hero uses crisp inline SVG geometry for the lamp, voltaic cell, salt bridge, Zn²⁺/Cu²⁺ ion mascots, electrode labels, and electron direction. Keep its chemical role colors consistent and preserve its accessible title and description.

## Do's and Don'ts

### Do:
- **Do** use the established color meanings for electrode roles and electrons.
- **Do** keep formulas and lesson paragraphs in readable sans-serif or math text.
- **Do** preserve horizontal scrolling for wide chemistry tables on mobile.
- **Do** provide visible keyboard focus and honor reduced-motion preferences.
- **Do** use original inline SVG or CSS pixel assets.

### Don't:
- **Don't** use pixel lettering for long passages, tables, or equations.
- **Don't** blur shadows or add glass-like surfaces to pixel panels.
- **Don't** add decorative mascots, imagery, or game scoring that changes chemistry content or learning rules.
