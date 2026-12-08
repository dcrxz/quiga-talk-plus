export type GroupType = 'Friends' | 'Couples' | 'Family' | 'Team' | 'Solo';

export type DepthType = 'Light & Playful' | 'Warm & Nostalgic' | 'Deep & Honest';

export type LanguageType = 'English' | '한국어' | 'Tagalog';

export type CardStage = 'Spark' | 'Explore' | 'Reflect' | 'Connect' | 'Closing';

export interface TalkCard {
  id: string;
  stage: CardStage;
  question: string;
  fallbackFollowUp: string;
}

export interface SessionConfig {
  group: GroupType;
  depth: DepthType;
  language: LanguageType;
}
