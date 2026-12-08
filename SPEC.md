# SPEC: Quiga Talk Cards+

## Tech Stack
- Next.js (App Router), TypeScript, Tailwind CSS, `html-to-image`.
- Mobile-first UI (max-width `480px` centered container on desktop, full-screen on mobile).
- Offline-resilient: Full curated decks + pre-cached AI follow-ups in `src/data/decks.ts`, plus `/api/followup` POST route calling `http://localhost:11434/api/generate` (`qwen2.5-coder:7b`) with instant fallback if unreachable.

## Screen 1: Vibe Selector
- **Who's Talking**: `Friends` | `Couples` | `Family` | `Team` | `Solo`
- **Energy / Depth**: `Light & Playful` | `Warm & Nostalgic` | `Deep & Honest`
- **Language**: `English` | `한국어` | `Tagalog`
- Button: **Start Session** -> loads 5-card arc (`Spark`, `Explore`, `Reflect`, `Connect`, `Closing`).

## Screen 2: Interactive Card Deck
- Displays current card (`Card X of 5`), stage badge, and question text.
- **Go Deeper (AI Follow-Up):** Expandable 1-line note input + "Generate Follow-Up" button -> shows tailored follow-up prompt below main card.
- **Shift Vibe:** Switch depth mid-session, swapping remaining unplayed cards to the new depth.
- **Next Card:** Advances to next card; on Card 5, button reads **Finish Session** and opens Screen 3.

## Screen 3: Session Takeaway Card Generator
- Pick **1 favorite question** from the 5 cards played + optional 1-sentence memory/takeaway (max 120 chars).
- Toggle `9:16 Story` vs `1:1 Square` preview + **Download PNG** (`toPng` from `html-to-image`).
