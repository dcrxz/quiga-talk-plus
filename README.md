# Quiga Talk Cards+ — AI-Guided Conversation & Reflection Deck

Built by **Darwin Ernest Cruz** (`dcrxz.com`) as an AI Orchestration product prototype extending [`talk.quiga.io`](https://talk.quiga.io) for **circuscompany**.

## Product Thesis (Gi-Di-Ma-Bal-ja)
- **Planning (Gihoek):** Solves mid-session conversation stalls and zero post-game shareability on `talk.quiga.io` via a 5-stage progressive arc (`Spark` → `Explore` → `Reflect` → `Connect` → `Closing`), live **Shift Vibe** depth switching, and localized decks (`English` & `Tagalog`).
- **Design (Dijain):** Mobile-first 3-screen flow (`VibeSelector` → `CardDeck` → `TakeawayGenerator`) with dynamic answer-driven SVG object watermarks and `9:16` / `1:1` PNG export (`html-to-image`).
- **Marketing (Maketing):** Converts played sessions into branded, shareable takeaway cards (`talk.quiga.io`) with zero external asset overhead.
- **Development & AI Orchestration (Bal-ja):** Architected with `SPEC.md` + `AGENTS.md` milestones (`M1`–`M6`) using Continue.dev and local Ollama (`qwen2.5-coder:7b`) on Nobara Linux, featuring fault-tolerant API routes (`/api/followup` & `/api/card-visual`) with deterministic offline fallbacks.

## Local & Cloud Execution
- **Local LLM Mode:** Run `ollama serve` with `qwen2.5-coder:7b` on `localhost:11434` (or set `OLLAMA_BASE_URL`) for live generative follow-ups and topic-object SVGs.
- **Cloud Demo Mode (Vercel):** Automatically fails over in <1.2s to curated multilingual follow-ups and keyword-matched vector objects when `localhost:11434` is unreachable.
