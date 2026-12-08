import { NextResponse } from 'next/server';
import { getFallbackFollowUp } from '@/data/decks';
import { DepthType, GroupType, LanguageType } from '@/types/quiga';

export async function POST(request: Request) {
  let cardId = '';
  let language: LanguageType = 'English';

  try {
    const body = await request.json();
    cardId = body.cardId || '';
    language = (body.language as LanguageType) || 'English';
    const question: string = body.question || '';
    const group: GroupType = body.group || 'Friends';
    const depth: DepthType = body.depth || 'Light & Playful';
    const note: string | undefined = body.note;

    const prompt = [
      `You are a warm conversation card game host for ${group} (${depth} vibe).`,
      `Original card question: "${question}"`,
      note ? `Player context/answer: "${note}"` : '',
      `Write ONE short, engaging follow-up question (max 20 words) in ${language} to keep their conversation going.`,
      `Output ONLY the follow-up question text—no quotes, no intro, no explanations.`,
    ]
      .filter(Boolean)
      .join('\n');

    const res = await fetch('http://localhost:11434/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'qwen2.5-coder:7b',
        prompt,
        stream: false,
      }),
      signal: AbortSignal.timeout(process.env.OLLAMA_BASE_URL ? 4500 : 1200),
    });

    if (!res.ok) throw new Error(`Ollama status ${res.status}`);

    const data = await res.json();
    const cleaned = (data.response || '')
      .trim()
      .replace(/^["'“”]+|["'“”]+$/g, '');

    if (!cleaned) throw new Error('Empty Ollama response');

    return NextResponse.json({ followUp: cleaned, source: 'ollama' });
  } catch {
    const fallbackFollowUp = getFallbackFollowUp(cardId, language);
    return NextResponse.json({ followUp: fallbackFollowUp, source: 'fallback' });
  }
}
