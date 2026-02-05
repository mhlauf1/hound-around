# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Hound Around Resort website - a boutique pet hospitality business in Cottage Grove, MN offering daycare, boarding, grooming, and self-serve dog wash services.

## Tech Stack

- **Framework:** Next.js 16.1.6 (App Router)
- **Language:** TypeScript 5 (strict mode)
- **UI:** React 19.2.3
- **Styling:** Tailwind CSS 4
- **Linting:** ESLint 9 with Next.js presets

## Commands

```bash
npm run dev      # Start development server (localhost:3000)
npm run build    # Production build
npm start        # Run production server
npm run lint     # Run ESLint
```

## Architecture

- `app/` - Next.js App Router pages and layouts
- `public/` - Static assets
- `.claude/SPEC.md` - Brand specification document (MUST READ for design work)

### Path Alias

`@/*` maps to the project root for imports.

## Brand Guidelines

**Reference `.claude/SPEC.md` for all design decisions.** Key points:

- **Brand Position:** "Sophistication without pretension" - luxury hotel meets neighborhood warmth
- **Color Palette:**
  - Warm Cream `#FAF7F2` (primary background)
  - Rich Terracotta `#C4704B` (CTAs, accents)
  - Deep Forest `#2D4A3E` (headlines, footer)
  - Charcoal `#3D3D3D` (body text)
- **Typography:** Geist Sans (body), Geist Mono (code/numbers)
- **Design Principles:** Warm sophistication, generous whitespace, authentic warmth, quiet confidence

## Business Context

- **Location:** 8607 W Point Douglas Rd S, Cottage Grove, MN 55016
- **Phone:** 651-788-9797
- **Key Differentiators:** Live webcams (only facility in SE Metro), suites not kennels, family-owned since 2013
- **Services:** Daycare, boarding, full-service grooming, self-serve dog wash
