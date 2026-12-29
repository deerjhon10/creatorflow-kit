export type AppLanguage = 'en' | 'fr' | 'ar';

export type TonePreset = 'founder' | 'b2b' | 'educational' | 'viral';

export type TargetLength = 'concise' | 'standard' | 'deep';

export type EngineMode = 'demo' | 'byok';

export type AiProvider = 'openai' | 'gemini' | 'openrouter';

export type OutputTab = 'linkedin' | 'x_thread' | 'newsletter' | 'video_script';

export interface NewsletterAsset {
  subject: string;
  previewText: string;
  summary: string;
  bullets: string[];
  cta: string;
}

export interface VideoScriptAsset {
  durationEstimate: string;
  hook: string;
  visualCues: string;
  voiceover: string;
}

export interface RepurposedAssets {
  linkedin: string;
  xThread: string[];
  newsletter: NewsletterAsset;
  videoScript: VideoScriptAsset;
}

export interface GenerationRecord {
  id: string;
  createdAt: number;
  title: string;
  sourceSnippet: string;
  sourceText: string;
  tone: TonePreset;
  language: AppLanguage;
  length: TargetLength;
  mode: EngineMode;
  assets: RepurposedAssets;
}

export interface CustomVoicePreset {
  id: string;
  name: string;
  instruction: string;
}

export interface ByokConfig {
  provider: AiProvider;
  apiKey: string;
  model: string;
}

export interface SamplePreset {
  id: string;
  labelKey: string;
  badge: string;
  content: Record<AppLanguage, string>;
}
