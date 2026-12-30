---
name: Lognory
description: Sapphire Commerce design system — crisp pure white, slate-50, vibrant sapphire blue, and midnight navy visual language built to Stripe / Square / Shopify craft standards.
colors:
  sapphire-blue: "#2563EB"
  sapphire-blue-hover: "#1D4ED8"
  sapphire-blue-soft: "#EFF6FF"
  sky-accent: "#38BDF8"
  pure-white: "#FFFFFF"
  slate-subtle: "#F8FAFC"
  slate-muted: "#F1F5F9"
  midnight-navy: "#0B1221"
  midnight-elevated: "#111C33"
  ink-primary: "#0F172A"
  ink-secondary: "#475569"
  ink-muted: "#64748B"
  rule-subtle: "#E2E8F0"
  rule-strong: "#CBD5E1"
  rule-navy: "#1E293B"
  emerald-text: "#047857"
  emerald-soft: "#ECFDF5"
typography:
  display:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 800
    lineHeight: 1.06
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.02em"
rounded:
  md: "8px"
  lg: "12px"
  xl: "16px"
  2xl: "24px"
  full: "9999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  2xl: "64px"
components:
  button-primary:
    backgroundColor: "{colors.sapphire-blue}"
    textColor: "{colors.pure-white}"
    rounded: "{rounded.md}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.sapphire-blue-hover}"
  button-dark:
    backgroundColor: "{colors.ink-primary}"
    textColor: "{colors.pure-white}"
    rounded: "{rounded.md}"
    padding: "12px 24px"
  input-default:
    backgroundColor: "{colors.pure-white}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.md}"
    padding: "10px 14px"
---

# Design System: Lognory

## Overview

**Creative North Star: "Sapphire Commerce"**

Lognory pairs the effortless clarity of modern commerce platforms (Stripe, Square, Shopify) with an engineering-grade companion log engine. Crisp pure white (`#FFFFFF`) and cool slate (`#F8FAFC`) surfaces keep the small-business storefront airy and unmistakably modern, anchored by vibrant sapphire blue (`#2563EB`) primary actions and a silky Three.js GLSL flowing light-wave canvas behind a realistic product preview. Deep midnight navy (`#0B1221` / `#111C33`) grounds the closing waitlist conversion block and the companion developer log platform (`/[locale]/log-platform`).

**Key Characteristics:**
- Pure white (`#FFFFFF`) and cool slate (`#F8FAFC`) alternating sections divided by razor-crisp `1px` `#E2E8F0` hairlines.
- Vibrant sapphire blue (`#2563EB`) reserved for primary CTAs, active tabs, and product highlights.
- Silky Three.js GLSL flowing sapphire/sky light mesh (`StripeMeshCanvas`) framing an interactive floating white UI window in the hero.
- Full shadcn/ui component coverage (`Select`, `Tabs`, `Accordion`, `Card`, `Input`, `Label`, `Textarea`, `Badge`, `Sheet`, `Button`).

## Colors

### Primary
- **Sapphire Blue** (`#2563EB`): Primary CTA buttons, brand accent block, active hero tabs, numbered step circles, and link accents.
- **Sapphire Blue Hover** (`#1D4ED8`): Hover state for primary buttons and active text links inside `#EFF6FF` chips.

### Secondary
- **Sky Accent** (`#38BDF8`): Bright telemetry and highlight accents inside midnight-navy dark surfaces (`#0B1221`).
- **Emerald Text / Soft** (`#047857` / `#ECFDF5`): Confirmed appointment/order outcomes and success alerts.

### Neutral
- **Pure White** (`#FFFFFF`): Hero canvas, sticky translucent header, elevated cards, and FAQ/How-It-Works sections.
- **Slate Subtle** (`#F8FAFC`) & **Slate Muted** (`#F1F5F9`): Alternating section bands, tab bar tracks, and chat bubbles.
- **Midnight Navy** (`#0B1221`) & **Midnight Elevated** (`#111C33`): Closing waitlist container, structured log vault, and SDK code panel.
- **Ink Primary** (`#0F172A`), **Ink Secondary** (`#475569`), **Ink Muted** (`#64748B`): High-contrast slate typography.
- **Rule Subtle** (`#E2E8F0`) & **Rule Strong** (`#CBD5E1`): Clean hairline borders.

### Named Rules
**The Clear Commerce Surface Rule.** Keep light storefront surfaces crisp white and cool slate (`#FFFFFF` / `#F8FAFC`) with `1px` `#E2E8F0` borders; reserve midnight navy (`#0B1221`) strictly for high-focus conversion blocks and developer code/log surfaces.

## Typography

**Display Font:** Manrope (`600`, `700`, `800`)
**Body Font:** Inter (`400`, `500`, `600`)
**Mono Font (Companion Page Only):** JetBrains Mono (`tabular-nums`)

**Character:** Tightly tracked geometric-humanist display headings paired with ultra-legible neutral UI body text.

### Hierarchy
- **Display** (`800`, `clamp(2.3rem, 4.1vw, 3.75rem)`, `1.06`, `-0.03em`): Hero headline, bare with zero kicker above.
- **Headline** (`700`, `1.875rem–2.25rem`, `1.1`, `-0.025em`): Section headings.
- **Title** (`700`, `1.125rem`, `1.3`): Card titles, step titles, and sector names.
- **Body** (`400`, `1rem`, `1.6`): Descriptions, dialogue steps, and FAQ answers.

## Layout

Sticky `64px` translucent white navbar (`bg-white/90 backdrop-blur-md`) over a centered `max-w-7xl` layout (`12-column` grid). All anchor sections use `scroll-mt-16`.

## Elevation & Depth

Cards use ultra-light hairline borders (`1px solid #E2E8F0`) and subtle `shadow-[0_1px_2px_rgba(15,23,42,0.03)]` at rest; the floating hero product UI over the Three.js mesh uses a clean diffused elevation shadow (`0 24px 48px -16px rgba(15,23,42,0.18)`).

## Shapes

Modern `8px` (`rounded-lg`) for inputs, buttons, and inner tabs; `16px–24px` (`rounded-2xl` / `rounded-3xl`) for cards, mesh containers, and closing navy frames; `9999px` for status badges.

## Components

### Buttons
- **Primary:** `#2563EB` fill, `#FFFFFF` text, `8px` radius, `12px 24px` padding, `#1D4ED8` hover.
- **Outline:** `#FFFFFF` fill, `1px solid #CBD5E1`, `#0F172A` text, `#F8FAFC` hover.

### Inputs & Select
- **Input / SelectTrigger:** `#FFFFFF` fill, `1px solid #CBD5E1`, `8px` radius, `#0F172A` text, `#64748B` placeholder, `#2563EB` focus ring.
- **SelectItem:** `#EFF6FF` focus/checked fill with `#1D4ED8` text and `#2563EB` check icon.

## Do's and Don'ts

### Do:
- **Do** keep all interactive controls built on shadcn/ui primitives.
- **Do** keep the main page free of developer jargon and mark example flows clearly.
- **Do** preserve generous whitespace and crisp `1px` `#E2E8F0` dividers.

### Don't:
- **Don't** add eyebrow kickers above headings or decorative `01 / 02` prefixes.
- **Don't** use muddy warm/beige backgrounds or native unstyled `<select>` popovers.
- **Don't** fabricate customer counts, testimonials, or unverified claims.
