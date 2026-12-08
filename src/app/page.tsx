'use client';

import { useState } from 'react';
import { VibeSelector } from '@/components/VibeSelector';
import CardDeck from '@/components/CardDeck';
import TakeawayGenerator from '@/components/TakeawayGenerator';
import { getSessionDeck } from '@/data/decks';
import { DepthType, SessionConfig, TalkCard } from '@/types/quiga';

type ScreenState = 'selector' | 'deck' | 'takeaway';

const DEFAULT_CONFIG: SessionConfig = {
  group: 'Friends',
  depth: 'Light & Playful',
  language: 'English',
};

export default function HomePage() {
  const [screen, setScreen] = useState<ScreenState>('selector');
  const [sessionConfig, setSessionConfig] = useState<SessionConfig>(DEFAULT_CONFIG);
  const [deck, setDeck] = useState<TalkCard[]>([]);
  const [playedCards, setPlayedCards] = useState<TalkCard[]>([]);

  const handleStart = (config: SessionConfig) => {
    setSessionConfig(config);
    setDeck(getSessionDeck(config.group, config.depth, config.language));
    setPlayedCards([]);
    setScreen('deck');
  };

  const handleShiftVibe = (newDepth: DepthType, currentIndex: number) => {
    const updatedConfig: SessionConfig = { ...sessionConfig, depth: newDepth };
    const replacementDeck = getSessionDeck(
      updatedConfig.group,
      newDepth,
      updatedConfig.language
    );
    setSessionConfig(updatedConfig);
    setDeck((prev) => [
      ...prev.slice(0, currentIndex + 1),
      ...replacementDeck.slice(currentIndex + 1),
    ]);
  };

  const handleComplete = (cards: TalkCard[]) => {
    setPlayedCards(cards);
    setScreen('takeaway');
  };

  const handleRestart = () => {
    setScreen('selector');
    setPlayedCards([]);
  };

  return (
    <main className="min-h-screen bg-stone-50 text-stone-900 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-[480px]">
        {screen === 'selector' && <VibeSelector onStart={handleStart} />}

        {screen === 'deck' && (
          <CardDeck
            config={sessionConfig}
            deck={deck}
            onShiftVibe={handleShiftVibe}
            onComplete={handleComplete}
            onReset={handleRestart}
          />
        )}

        {screen === 'takeaway' && (
          <TakeawayGenerator
            config={sessionConfig}
            playedCards={playedCards.length > 0 ? playedCards : deck}
            onRestart={handleRestart}
          />
        )}
      </div>
    </main>
  );
}
