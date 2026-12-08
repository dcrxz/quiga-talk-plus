'use client';

import { useRef, useState } from 'react';
import { toPng } from 'html-to-image';
import { SessionConfig, TalkCard } from '@/types/quiga';

interface TakeawayGeneratorProps {
  config: SessionConfig;
  playedCards: TalkCard[];
  onRestart: () => void;
}

export default function TakeawayGenerator({
  config,
  playedCards,
  onRestart,
}: TakeawayGeneratorProps) {
  const [selectedId, setSelectedId] = useState<string>(playedCards[0]?.id || '');
  const [quote, setQuote] = useState('');
  const [aspect, setAspect] = useState<'9:16' | '1:1'>('9:16');
  const [downloading, setDownloading] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const selectedCard =
    playedCards.find((c) => c.id === selectedId) || playedCards[0];

  const handleDownload = async () => {
    if (!cardRef.current) return;
    setDownloading(true);
    try {
      const dataUrl = await toPng(cardRef.current, {
        pixelRatio: 3,
        cacheBust: true,
      });
      const link = document.createElement('a');
      link.download = 'quiga-takeaway.png';
      link.href = dataUrl;
      link.click();
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-md border border-stone-200 p-6 space-y-5">
      <div className="text-center space-y-1">
        <h2 className="text-xl font-bold text-stone-900">Session Takeaway</h2>
        <p className="text-xs text-stone-500">
          Pick a favorite prompt & export a shareable card
        </p>
      </div>

      {/* Favorite Question Picker */}
      <div className="space-y-1.5">
        <label
          htmlFor="favorite-card"
          className="block text-xs font-semibold text-stone-700"
        >
          Favorite Prompt
        </label>
        <select
          id="favorite-card"
          value={selectedId}
          onChange={(e) => setSelectedId(e.target.value)}
          className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm text-stone-800"
        >
          {playedCards.map((card, idx) => (
            <option key={card.id} value={card.id}>
              {idx + 1}. {card.question}
            </option>
          ))}
        </select>
      </div>

      {/* 1-Sentence Memory Input */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs">
          <label htmlFor="takeaway-note" className="font-semibold text-stone-700">
            Group Memory (Optional)
          </label>
          <span className="text-stone-400">{quote.length}/120</span>
        </div>
        <input
          id="takeaway-note"
          type="text"
          maxLength={120}
          value={quote}
          onChange={(e) => setQuote(e.target.value)}
          placeholder="Add a 1-sentence group takeaway..."
          className="w-full rounded-xl border border-stone-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* Aspect Ratio Toggle */}
      <div className="flex justify-center gap-2">
        <button
          type="button"
          onClick={() => setAspect('9:16')}
          className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition ${
            aspect === '9:16'
              ? 'bg-indigo-600 text-white'
              : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
          }`}
        >
          9:16 Story
        </button>
        <button
          type="button"
          onClick={() => setAspect('1:1')}
          className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition ${
            aspect === '1:1'
              ? 'bg-indigo-600 text-white'
              : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
          }`}
        >
          1:1 Square
        </button>
      </div>

      {/* Exportable Visual Card */}
      <div className="flex justify-center">
        <div
          ref={cardRef}
          className={`${
            aspect === '9:16'
              ? 'aspect-[9/16] w-[260px]'
              : 'aspect-square w-[300px]'
          } rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 text-white p-6 flex flex-col justify-between shadow-lg`}
        >
          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-widest text-indigo-100">
              Quiga Talk Cards+
            </p>
            <div className="flex flex-wrap gap-1.5">
              <span className="px-2 py-0.5 rounded-full bg-white/20 text-[10px] font-semibold">
                {config.group}
              </span>
              <span className="px-2 py-0.5 rounded-full bg-white/20 text-[10px] font-semibold">
                {config.depth}
              </span>
            </div>
          </div>

          <div className="space-y-3 my-auto py-3">
            <p className="text-base font-bold leading-snug">
              “{selectedCard?.question}”
            </p>
            {quote.trim() && (
              <p className="text-xs italic text-indigo-100 bg-black/20 rounded-xl p-2.5 leading-relaxed">
                {quote.trim()}
              </p>
            )}
          </div>

          <div className="pt-2 border-t border-white/20 flex items-center justify-between text-[10px] font-medium text-indigo-100">
            <span>{config.language}</span>
            <span>talk.quiga.io</span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="space-y-2 pt-1">
        <button
          type="button"
          onClick={handleDownload}
          disabled={downloading}
          className="w-full py-3 rounded-xl bg-indigo-600 text-white font-semibold text-sm hover:bg-indigo-700 transition disabled:opacity-50"
        >
          {downloading ? 'Exporting...' : 'Download PNG'}
        </button>
        <button
          type="button"
          onClick={onRestart}
          className="w-full py-2.5 rounded-xl border border-stone-300 text-stone-700 font-medium text-xs hover:bg-stone-50 transition"
        >
          Start New Session
        </button>
      </div>
    </div>
  );
}
