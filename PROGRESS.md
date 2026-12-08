# PROGRESS

## Done
- [x] M0: Next.js app scaffolded, `html-to-image` installed, `.continue/` rules active.

## Next
- [x] M1: Create `src/types/quiga.ts` and `src/data/decks.ts` with typed decks for all 5 groups, 3 depths, 3 languages, and fallback follow-ups.
- [ ] M2: Build Screen 1 (`src/components/VibeSelector.tsx`) and wire state machine in `src/app/page.tsx`.
- [x] M3: Build `/api/followup/route.ts` and Screen 2 (`src/components/CardDeck.tsx`) with Next Card, Go Deeper, and Shift Vibe.
- [ ] M4 Part 1: Create `src/components/TakeawayGenerator.tsx`
- [x] M4 Part 2: Implement additional features or fix bugs
- [x] M5: Run `npm run lint` and `npm run build`, fix any errors, and verify end-to-end in browser.

## Next
- [x] M4: Update `src/app/page.tsx` to render `<TakeawayGenerator>` when `screen === 'takeaway'`.

- [x] M6: Automated answer-driven SVG object backdrops & Vercel-ready fallback
