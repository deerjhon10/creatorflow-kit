import { Injectable, effect, signal } from '@angular/core';
import {
  AppLanguage,
  ByokConfig,
  CustomVoicePreset,
  GenerationRecord
} from '../models/creatorflow.models';

const KEYS = {
  THEME: 'cf_theme',
  UI_LANG: 'cf_ui_lang',
  HISTORY: 'cf_history',
  BYOK: 'cf_byok_config',
  CUSTOM_VOICES: 'cf_custom_voices'
} as const;

@Injectable({ providedIn: 'root' })
export class StorageService {
  readonly theme = signal<'dark' | 'light'>(this.readTheme());
  readonly uiLanguage = signal<AppLanguage>(this.readLanguage());
  readonly history = signal<GenerationRecord[]>(this.readJson<GenerationRecord[]>(KEYS.HISTORY, []));
  readonly byokConfig = signal<ByokConfig>(
    this.readJson<ByokConfig>(KEYS.BYOK, {
      provider: 'openai',
      apiKey: '',
      model: 'gpt-4o-mini'
    })
  );
  readonly customVoices = signal<CustomVoicePreset[]>(
    this.readJson<CustomVoicePreset[]>(KEYS.CUSTOM_VOICES, [])
  );

  constructor() {
    effect(() => {
      const currentTheme = this.theme();
      const root = document.documentElement;
      if (currentTheme === 'dark') {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
      this.writeRaw(KEYS.THEME, currentTheme);
    });

    effect(() => {
      const lang = this.uiLanguage();
      const root = document.documentElement;
      root.lang = lang;
      root.dir = lang === 'ar' ? 'rtl' : 'ltr';
      this.writeRaw(KEYS.UI_LANG, lang);
    });
  }

  toggleTheme(): void {
    this.theme.update((t) => (t === 'dark' ? 'light' : 'dark'));
  }

  setLanguage(lang: AppLanguage): void {
    this.uiLanguage.set(lang);
  }

  saveGeneration(record: GenerationRecord): void {
    this.history.update((items) => {
      const next = [record, ...items.filter((item) => item.id !== record.id)].slice(0, 40);
      this.writeJson(KEYS.HISTORY, next);
      return next;
    });
  }

  deleteGeneration(id: string): void {
    this.history.update((items) => {
      const next = items.filter((item) => item.id !== id);
      this.writeJson(KEYS.HISTORY, next);
      return next;
    });
  }

  clearHistory(): void {
    this.history.set([]);
    this.writeJson(KEYS.HISTORY, []);
  }

  updateByokConfig(config: ByokConfig): void {
    this.byokConfig.set(config);
    this.writeJson(KEYS.BYOK, config);
  }

  addCustomVoice(voice: CustomVoicePreset): void {
    this.customVoices.update((list) => {
      const next = [...list, voice];
      this.writeJson(KEYS.CUSTOM_VOICES, next);
      return next;
    });
  }

  removeCustomVoice(id: string): void {
    this.customVoices.update((list) => {
      const next = list.filter((v) => v.id !== id);
      this.writeJson(KEYS.CUSTOM_VOICES, next);
      return next;
    });
  }

  private readTheme(): 'dark' | 'light' {
    const raw = this.readRaw(KEYS.THEME);
    if (raw === 'light' || raw === 'dark') {
      return raw;
    }
    return 'dark';
  }

  private readLanguage(): AppLanguage {
    const raw = this.readRaw(KEYS.UI_LANG);
    if (raw === 'en' || raw === 'fr' || raw === 'ar') {
      return raw;
    }
    return 'en';
  }

  private readRaw(key: string): string | null {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  private writeRaw(key: string, value: string): void {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Ignore storage quota errors in private browsing
    }
  }

  private readJson<T>(key: string, fallback: T): T {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : fallback;
    } catch {
      return fallback;
    }
  }

  private writeJson(key: string, value: unknown): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors
    }
  }
}
