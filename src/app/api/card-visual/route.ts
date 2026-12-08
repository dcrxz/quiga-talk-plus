import { NextResponse } from 'next/server';

interface Palette {
  from: string;
  via: string;
  to: string;
  accent: string;
}

const OBJECT_FALLBACKS: { keywords: string[]; label: string; svgInner: string; palette: Palette }[] = [
  {
    keywords: ['christmas', 'holiday', 'gift', 'tree', 'december', 'santa'],
    label: 'Christmas Tree',
    palette: { from: '#064e3b', via: '#047857', to: '#b91c1c', accent: '#fde047' },
    svgInner: `<polygon points="100,22 55,82 78,82 42,132 72,132 32,175 168,175 128,132 158,132 122,82 145,82" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/><rect x="88" y="175" width="24" height="18" fill="currentColor"/><circle cx="100" cy="16" r="6" fill="currentColor"/><circle cx="85" cy="105" r="4" fill="currentColor"/><circle cx="118" cy="118" r="4" fill="currentColor"/><circle cx="75" cy="152" r="4" fill="currentColor"/><circle cx="125" cy="155" r="4" fill="currentColor"/>`,
  },
  {
    keywords: ['travel', 'trip', 'flight', 'bucket', 'adventure', 'world', 'fly'],
    label: 'Paper Airplane',
    palette: { from: '#0f172a', via: '#0369a1', to: '#0d9488', accent: '#bae6fd' },
    svgInner: `<polygon points="24,95 178,34 134,166 96,124 148,64 76,114" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/><line x1="96" y1="124" x2="96" y2="162" stroke="currentColor" stroke-width="4"/>`,
  },
  {
    keywords: ['coffee', 'drink', 'late', 'night', 'talk', 'chat', 'cafe'],
    label: 'Steaming Mug',
    palette: { from: '#451a03', via: '#92400e', to: '#b45309', accent: '#fde68a' },
    svgInner: `<rect x="48" y="76" width="88" height="84" rx="12" fill="none" stroke="currentColor" stroke-width="4"/><path d="M136 92 H156 A16 16 0 0 1 156 136 H136" fill="none" stroke="currentColor" stroke-width="4"/><path d="M72 58 Q66 44 74 32 M92 58 Q86 44 94 32 M112 58 Q106 44 114 32" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>`,
  },
  {
    keywords: ['love', 'heart', 'partner', 'relationship', 'miss', 'care', 'family'],
    label: 'Heart Emblem',
    palette: { from: '#4c0519', via: '#be123c', to: '#9333ea', accent: '#fbcfe8' },
    svgInner: `<path d="M100 168 C40 124 24 84 48 56 C68 34 92 48 100 66 C108 48 132 34 152 56 C176 84 160 124 100 168 Z" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linejoin="round"/>`,
  },
  {
    keywords: ['zombie', 'run', 'game', 'win', 'hill', 'fight', 'survive'],
    label: 'Mountain Peak',
    palette: { from: '#1e1b4b', via: '#4338ca', to: '#7c3aed', accent: '#c7d2fe' },
    svgInner: `<polygon points="20,168 88,48 124,108 144,78 184,168" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/><polyline points="72,76 88,88 104,74" fill="none" stroke="currentColor" stroke-width="3.5"/><line x1="88" y1="48" x2="88" y2="24" stroke="currentColor" stroke-width="3.5"/><polygon points="88,24 114,31 88,38" fill="currentColor"/>`,
  },
];

const isHex = (val: unknown): val is string =>
  typeof val === 'string' && /^#[0-9a-fA-F]{6}$/.test(val.trim());

function sanitizeSvgInner(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const cleaned = raw
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
    .replace(/on\w+="[^"]*"/gi, '')
    .replace(/<\/?svg[^>]*>/gi, '')
    .trim();
  if (!cleaned || !/<(path|circle|rect|polygon|polyline|line|ellipse)\b/i.test(cleaned)) {
    return null;
  }
  return cleaned;
}

function pickFallback(text: string) {
  const lower = text.toLowerCase();
  const matched = OBJECT_FALLBACKS.find((item) =>
    item.keywords.some((kw) => lower.includes(kw))
  );
  if (matched) return matched;
  let hash = 0;
  for (let i = 0; i < lower.length; i++) hash = (hash * 31 + lower.charCodeAt(i)) >>> 0;
  return OBJECT_FALLBACKS[hash % OBJECT_FALLBACKS.length];
}

export async function POST(request: Request) {
  let question = '';
  let quote = '';
  let group = 'Friends';
  let depth = 'Light & Playful';

  try {
    const body = await request.json();
    question = String(body.question || '');
    quote = String(body.quote || '');
    group = String(body.group || 'Friends');
    depth = String(body.depth || 'Light & Playful');
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const fallback = pickFallback(`${question} ${quote}`);

  try {
    const prompt = [
      `You are an SVG icon artist. Based on the card topic and answer below, pick ONE concrete physical object that represents it (e.g. a Christmas tree, airplane, coffee mug, campfire, camera, crown, trophy, heart, mountain, book).`,
      `Topic: "${question}"`,
      quote ? `Answer/Memory: "${quote}"` : '',
      `Group: ${group} (${depth})`,
      `Draw that object cleanly inside a 200x200 coordinate box using ONLY basic SVG elements (<path>, <circle>, <rect>, <polygon>, <line>) with stroke="currentColor" stroke-width="4" fill="none".`,
      `Return ONLY valid JSON with these exact keys:`,
      `{"objectName":"Christmas Tree","svgInner":"<polygon points='100,20 40,160 160,160' stroke='currentColor' stroke-width='4' fill='none'/>","from":"#064e3b","via":"#047857","to":"#b91c1c","accent":"#fde047"}`,
    ]
      .filter(Boolean)
      .join('\n');

    const res = await fetch('http://localhost:11434/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'qwen2.5-coder:7b',
        prompt,
        format: 'json',
        stream: false,
      }),
      signal: AbortSignal.timeout(process.env.OLLAMA_BASE_URL ? 8000 : 1200),
    });

    if (!res.ok) throw new Error(`Ollama status ${res.status}`);
    const data = await res.json();
    const parsed = JSON.parse(data.response || '{}');
    const svgInner = sanitizeSvgInner(parsed.svgInner);

    if (svgInner && isHex(parsed.from) && isHex(parsed.via) && isHex(parsed.to) && isHex(parsed.accent)) {
      return NextResponse.json({
        objectName: String(parsed.objectName || 'Topic Emblem').slice(0, 32),
        svgInner,
        palette: {
          from: parsed.from.trim(),
          via: parsed.via.trim(),
          to: parsed.to.trim(),
          accent: parsed.accent.trim(),
        },
        source: 'ollama',
      });
    }
  } catch {
    // Fall through to keyword-matched object fallback
  }

  return NextResponse.json({
    objectName: fallback.label,
    svgInner: fallback.svgInner,
    palette: fallback.palette,
    source: 'fallback',
  });
}
