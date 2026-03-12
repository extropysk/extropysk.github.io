# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Extropy (extropy.sk) — a company landing page built with Astro 5, Tailwind CSS 3, and TypeScript. Single-page site deployed to GitHub Pages.

## Commands

- `npm run dev` — Start dev server (localhost:3000)
- `npm run build` — Production build to `./dist/`
- `npm run preview` — Preview production build locally
- `npm run format` — Format with Prettier (Astro + Tailwind plugins)
- `npm run clean` — Remove `dist`, `.astro`, and `node_modules`

## Architecture

- **Single page**: `src/pages/index.astro` is the only page, composing section components
- **Components**: All in `src/components/` as `.astro` files — header, splash, intro, compatibility, footer, etc.
- **Theming**: CSS variables defined in `src/styles/theme.css` (light/dark), mapped to Tailwind classes in `tailwind.config.cjs`. Dark mode uses `data-theme` attribute on `<html>`
- **Path alias**: `~/*` maps to `src/*` (configured in tsconfig.json)
- **Image processing**: Built-in `astro:assets` with Sharp (`Picture` component from `astro:assets`)
- **Icons**: `astro-icon` v1 — local SVGs in `src/icons/`, Iconify packs (`@iconify-json/mdi`, `@iconify-json/simple-icons`). Import from `astro-icon/components`. Use `name="pack:icon"` format (no `pack` prop).
- **Content collections**: `src/content/showcase/` JSON entries using Content Layer API (`glob` loader) with schema in `src/content/config.ts`
- **Font**: Inter Variable loaded via `@fontsource-variable/inter`

## Tailwind Configuration

- `tailwindcss-fluid-type` plugin replaces default `fontSize` core plugin
- Custom colors (`primary`, `secondary`), text colors (`default`, `offset`), and background colors are all CSS variable-driven — edit `theme.css` to change the palette
- Global `svg[data-icon] { width: auto; }` in `global.css` ensures astro-icon SVGs scale properly with height classes
