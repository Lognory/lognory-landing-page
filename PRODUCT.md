# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui, Three.js, `next-intl` (`tr`, `en`, `de`)

## Users

- **Primary — Non-technical small business owners ("küçük esnaf"):** Neighborhood café and bakery owners, barbers and salons, auto repair and service shops, local boutiques, and clinics who want an approachable AI assistant to take care of daily messages, appointments, stock reminders, and evening register summaries without any technical setup.
- **Secondary — Software developers & technical integrators (Companion Service Page):** Engineers using Python and C# (.NET) who want Lognory's structured log storage engine as an additional service—either standalone or connected to Lognory AI agents.

## Product Purpose

Lognory is an everyday AI assistant platform built for small businesses, paired with a separate companion Python & C# log storage platform. On the main storefront, shopkeepers understand how Lognory handles routine business tasks in plain, human language. On the dedicated `/log-platform` route, developers explore and integrate Lognory's Python and C# log storage engine.

## Brand Commitments

- **Visual Direction ("Sapphire Commerce"):** Pure White (`#FFFFFF`), Cool Slate (`#F8FAFC`), Vibrant Sapphire Blue (`#2563EB`), and Deep Midnight Navy (`#0B1221` / `#0F172A`) at the Stripe / Square / Shopify craft bar.
- **Hero Centerpiece:** Silky Three.js GLSL flowing light-wave canvas behind a clean interactive Shop Assistant UI preview—never blocky 3D props or dark developer jargon on the main storefront.

## Positioning

- **Main Surface (`/[locale]`):** Speaks 100% in small-business language—zero developer jargon (`SDK`, `JSON`, `WAL`, `trace_id`, `Python`, `C#` never appear outside the subtle bridge link).
- **Companion Surface (`/[locale]/log-platform`):** Presents Lognory's Python and C# log storage platform cleanly as an additional technical service.

## Capabilities and Constraints

- Two-page localized architecture (`/[locale]` and `/[locale]/log-platform`) in `tr`, `en`, and `de` via `next-intl`.
- Full SEO coverage for both routes: localized metadata, `hreflang` alternates, dynamic OpenGraph images, `sitemap.xml`, `robots.txt`, and structured JSON-LD.
- Waitlist persistence via `POST /api/waitlist` with Zod validation, duplicate handling, optional `WAITLIST_WEBHOOK_URL` forwarding, and local JSON storage (`data/waitlist.json`).

## Evidence on Hand

Pre-launch waitlist phase. No live customer counts, testimonials, logos, pricing tiers, or production benchmarks exist yet—NEVER fabricate them. Label all interactive workflow, chat, and log previews clearly as examples.

## Product Principles

1. **Zero jargon for shopkeepers:** Every headline, control, and example on the main page must make sense to a neighborhood shop owner in under three seconds.
2. **Owner stays in charge:** Show clearly how Lognory asks approval for sensitive actions and provides a plain evening summary.
3. **Clean separation of audiences:** Keep Python & C# log storage documentation and SDK tools on `/[locale]/log-platform`.
4. **Native trilingual quality & zero fake proof:** Idiomatic Turkish, English, and German without invented claims.
