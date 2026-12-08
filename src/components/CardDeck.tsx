'use client';

import { useState } from 'react';
import { DepthType, SessionConfig, TalkCard } from '@/types/quiga';

interface CardDeckProps {
  config: SessionConfig;
  deck: TalkCard[];
  onShiftVibe: (newDepth: DepthType, currentIndex: number) => void;
  onComplete: (playedCards: TalkCard[]) => void;
  onReset: () => void;
}

const DEPTHS: DepthType[] = ['Light & Playful', 'Warm & Nostalgic', 'Deep & Honest'];

export default function CardDeck({
  config,
  deck,
  onShiftVibe,
  onComplete,
  onReset,
}: CardDeckProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [played, setPlayed] = useState<TalkCard[]>([]);
  const [showNote, setShowNote] = useState(false);
  const [note, setNote] = useState('');
  const [followUp, setFollowUp] = useState<string | null>(null);
  const [loadingFollowUp, setLoadingFollowUp] = useState(false);

  const currentCard = deck[currentIndex];
  if (!currentCard) return null;

  const isLastCard = currentIndex === deck.length - 1;

  const handleGenerateFollowUp = async () => {
    setLoadingFollowUp(true);
    try {
      const res = await fetch('/api/followup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cardId: currentCard.id,
          question: currentCard.question,
          stage: currentCard.stage,
          group: config.group,
          depth: config.depth,
          language: config.language,
          note: note.trim() || undefined,
        }),
      });
      if (!res.ok) throw new Error('API error');
      const data = await res.json();
      setFollowUp(data.followUp || currentCard.fallbackFollowUp);
    } catch {
      setFollowUp(currentCard.fallbackFollowUp);
    } finally {
      setLoadingFollowUp(false);
    }
  };

  const handleNext = () => {
    const updatedPlayed = [...played, currentCard];
    setPlayed(updatedPlayed);
    setFollowUp(null);
    setNote('');
    setShowNote(false);

    if (isLastCard) {
      onComplete(updatedPlayed);
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-md border border-stone-200 p-6 space-y-5">
      {/* Top Bar */}
      <div className="flex items-center justify-between text-xs font-medium text-stone-500">
        <span>
          Card {currentIndex + 1} of {deck.length}
        </span>
        <span className="px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 font-semibold">
          {currentCard.stage}
        </span>
        <button
          type="button"
          onClick={onReset}
          className="text-stone-400 hover:text-stone-700 underline"
        >
          Exit
        </button>
      </div>

      {/* Main Question Card */}
      <div className="min-h-[160px] flex items-center justify-center rounded-xl bg-stone-50 border border-stone-200 p-6 text-center">
        <p className="text-lg font-semibold leading-relaxed text-stone-900">
          {currentCard.question}
        </p>
      </div>

      {/* Go Deeper (AI Follow-Up) */}
      <div className="space-y-2">
        {!showNote && !followUp && (
          <button
            type="button"
            onClick={() => setShowNote(true)}
            className="w-full py-2.5 px-4 rounded-xl border border-indigo-200 bg-indigo-50/60 text-indigo-700 text-sm font-medium hover:bg-indigo-100 transition"
          >
            + Go Deeper (AI Follow-Up)
          </button>
        )}

        {showNote && (
          <div className="flex gap-2">
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Optional: where did the chat go?"
              className="flex-1 rounded-xl border border-stone-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              type="button"
              onClick={handleGenerateFollowUp}
              disabled={loadingFollowUp}
              className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 disabled:opacity-50"
            >
              {loadingFollowUp ? '...' : 'Ask'}
            </button>
          </div>
        )}

        {followUp && (
          <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-sm text-amber-950">
            <p className="text-xs font-semibold uppercase tracking-wide text-amber-700 mb-1">
              Follow-Up Prompt
            </p>
            <p>{followUp}</p>
          </div>
        )}
      </div>

      {/* Shift Vibe Mid-Session */}
      <div className="pt-2 border-t border-stone-100 flex items-center justify-between gap-3">
        <label htmlFor="shift-vibe" className="text-xs font-medium text-stone-500">
          Shift Vibe:
        </label>
        <select
          id="shift-vibe"
          value={config.depth}
          onChange={(e) => onShiftVibe(e.target.value as DepthType, currentIndex)}
          className="rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-medium text-stone-700"
        >
          {DEPTHS.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </div>

      {/* Primary Progression CTA */}
      <button
        type="button"
        onClick={handleNext}
        className="w-full py-3 rounded-xl bg-indigo-600 text-white font-semibold text-sm hover:bg-indigo-700 transition"
      >
        {isLastCard ? 'Finish Session' : 'Next Card'}
      </button>
    </div>
  );
}
