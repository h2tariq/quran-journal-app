# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Quran Journal App — a Quran web reader with an integrated slide-out notes panel. Built with Next.js (App Router), TypeScript, Tailwind CSS v4, and zustand for state. Local-only (no auth/database). Licensed under MIT (author: h2tariq).

## Commands

- `npm run dev` — Start dev server
- `npm run build` — Production build (all 114 surah pages statically generated)
- `npm run lint` — Run ESLint

## Architecture

- **Data**: `quran-json` npm package provides Arabic + English text. Loaded at build time via Server Components. Zero API calls.
- **State**: Zustand stores in `src/stores/` — `notes-store.ts` (localStorage-persisted notes) and `ui-store.ts` (panel/selection state).
- **Routing**: `/` (surah browser), `/surah/[id]` (reader). All 114 surah pages are statically generated via `generateStaticParams`.
- **Components**: Server Components for data loading, Client Components (`"use client"`) for interactivity (search, notes, ayah selection).

## Design

Warm minimal aesthetic: cream background (`#FAF7F2`), muted gold accent (`#C4A265`), Amiri font for Arabic, Inter for English.
