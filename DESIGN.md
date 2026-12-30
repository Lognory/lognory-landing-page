---
name: Lognory
description: Obsidian Sapphire design system — Linear/Vercel-inspired dark engineering observability UI for Python and C# (.NET) log monitoring and structured storage.
colors:
  sapphire-blue: "#2563EB"
  sapphire-bright: "#3B82F6"
  sapphire-hover: "#1D4ED8"
  obsidian-base: "#090C10"
  obsidian-elevated: "#0E1319"
  obsidian-panel: "#11161D"
  obsidian-input: "#0D1117"
  ink-primary: "#F8FAFC"
  ink-secondary: "#94A3B8"
  ink-muted: "#64748B"
  rule-subtle: "#1E2733"
  rule-strong: "#2A3646"
  log-info: "#10B981"
  log-warn: "#F59E0B"
  log-error: "#F43F5E"
typography:
  display:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "3.45rem"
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
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.md}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.sapphire-hover}"
  input-dark:
    backgroundColor: "{colors.obsidian-input}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.md}"
    padding: "10px 14px"
---

# Design System: Lognory

## Overview

**Creative North Star: "Obsidian Sapphire"**

Lognory is an engineering-grade dark observability design system built strictly for Python and C# (.NET) log monitoring and structured storage. Inspired by Linear and Vercel dark surfaces, it pairs deep carbon-slate grounds (`#090C10`) and elevated monitor panels (`#11161D`) with crisp `1px` borders (`#1E2733`), high-contrast white typography (`#F8FAFC`), electric sapphire primary controls (`#2563EB` / `#3B82F6`), and semantic severity tokens (`#10B981` INFO, `#F59E0B` WARN, `#F43F5E` ERROR).

**Key Characteristics:**
- Deep carbon-slate dark canvas (`#090C10`) layered with a subtle Three.js GLSL sapphire light-ribbon background behind the hero live monitor.
- Crisp `1px` structural hairline borders (`#1E2733` / `#2A3646`) separating toolbars, histogram strips, and structured log rows.
- Semantic log severity badges (`INFO`, `WARN`, `ERROR`) strictly reserved for operational telemetry.
- Full `shadcn/ui` interactive primitives (`Tabs`, `Accordion`, `Card`, `Input`, `Badge`, `Sheet`, `Button`).

## Colors

### Primary
- **Sapphire Blue** (`#2563EB`) & **Sapphire Bright** (`#3B82F6`): Primary SDK CTAs, active filter buttons, brand accent, and focus rings.
- **Sapphire Hover** (`#1D4ED8`): Hover state for primary buttons.

### Semantic Telemetry
- **Log Info** (`#10B981`): `LIVE` streaming status and `INFO` log badges/bars.
- **Log Warn** (`#F59E0B`): `WARN` log badges and histogram bars.
- **Log Error** (`#F43F5E`): `ERROR` log badges and histogram bars.

### Neutral
- **Obsidian Base** (`#090C10`), **Obsidian Elevated** (`#0E1319`), **Obsidian Panel** (`#11161D`), **Obsidian Input** (`#0D1117`).
- **Ink Primary** (`#F8FAFC`), **Ink Secondary** (`#94A3B8`), **Ink Muted** (`#64748B`).
- **Rule Subtle** (`#1E2733`) & **Rule Strong** (`#2A3646`).

### Named Rules
**The Telemetry Color Discipline Rule.** Emerald, amber, and rose appear strictly inside live log severity badges, status indicators, and volume bars—never as generic card gradients or decorative badges.

## Typography

**Display Font:** Manrope (`600`, `700`, `800`)
**Body Font:** Inter (`400`, `500`, `600`)
**Mono Font:** JetBrains Mono (`tabular-nums`, strictly for log rows, query filters, timestamps, and Python/C# SDK snippets)

### Hierarchy
- **Display** (`800`, `clamp(2.25rem, 3.8vw, 3.45rem)`, `1.06`, `-0.03em`): Hero headline, bare with zero eyebrow kicker.
- **Headline** (`700`, `1.875rem–2.25rem`, `1.1`, `-0.025em`): Section titles.
- **Body** (`400`, `1rem`, `1.6`): Section explanations and technical answers.
- **Label / Mono** (`500`, `0.75rem`, `tabular-nums`): Log timestamps, severity pills, search syntax, and code snippets.

## Layout

Sticky translucent dark navbar (`bg-[#090C10]/85 backdrop-blur-md border-b border-[#1E2733]`) above a `max-w-7xl` 12-column grid. Sections alternate gently between `#090C10`, `#0B0F14`, and `#0E1319` divided by crisp `1px` `#1E2733` borders.

## Elevation & Depth

Surfaces rely on subtle background luminance steps (`#090C10` → `#0E1319` → `#11161D`) and crisp `1px` borders; the hero Live Log Monitor window adds a deep dark anchor shadow (`0 28px 60px -15px rgba(0, 0, 0, 0.75)`) over the subtle GLSL wave.

## Shapes

Crisp `8px` (`rounded-lg`) for inputs, buttons, and filter pills; `16px–24px` (`rounded-2xl` / `rounded-3xl`) for monitor windows and feature cards; `9999px` for status pills.

## Components

### Buttons & Inputs
- **Primary (`primary`):** `#2563EB` fill, `#FFFFFF` text, `8px` radius, `#1D4ED8` hover.
- **Input / SelectTrigger:** `#0D1117` fill, `1px solid #263140`, `#F8FAFC` text, `#64748B` placeholder, `#3B82F6` focus outline.

### Live Log Monitor
- **Toolbar:** Interactive `LIVE` toggle pill, monospace query search input, severity filter buttons (`Tümü`, `INFO`, `WARN`, `ERROR`).
- **Histogram:** 34-bar semantic severity timeline that dims non-selected levels during filtering.
- **Log Rows:** Expandable monospace rows revealing formatted JSON payloads.

## Do's and Don'ts

### Do:
- **Do** keep copy strictly focused on Python and C# log monitoring and storage.
- **Do** label sample streams clearly (`Örnek Akış`, `Sample Stream`, `Beispiel-Stream`).
- **Do** preserve `tabular-nums` alignment across timestamps and log attributes.

### Don't:
- **Don't** add eyebrow kickers above headings or purple/pink AI neon glows.
- **Don't** mix small-business or AI-agent copy into the log monitor storefront.
- **Don't** fabricate throughput numbers or customer logos.
