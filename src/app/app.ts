import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import {
  LucideAngularModule,
  Sparkles,
  Sun,
  Moon,
  History,
  Github,
  Lock,
  Wand2,
  KeyRound,
  Cpu,
  CheckCircle2,
  AlertCircle,
  Trash2,
  Plus,
  Globe,
  ShieldCheck,
  Zap,
  Layers
} from 'lucide-angular';
import { environment } from '../environments/environment';
import {
  AiProvider,
  AppLanguage,
  GenerationRecord,
  RepurposedAssets,
  TargetLength,
  TonePreset
} from './models/creatorflow.models';
import { I18nService } from './services/i18n.service';
import { PROVIDER_MODELS, RepurposeEngineService, SAMPLE_PRESETS } from './services/repurpose-engine.service';
import { StorageService } from './services/storage.service';
import { OutputStudioComponent } from './components/output-studio.component';
import { HistoryDrawerComponent } from './components/history-drawer.component';
import { ProVaultModalComponent } from './components/pro-vault-modal.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    FormsModule,
    LucideAngularModule,
    OutputStudioComponent,
    HistoryDrawerComponent,
    ProVaultModalComponent
  ],
  template: `
    <div class="min-h-screen flex flex-col bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
      <!-- Top Navbar -->
      <header class="sticky top-0 z-40 border-b border-zinc-200/80 dark:border-zinc-800/80 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 via-violet-500 to-pink-500 flex items-center justify-center text-white font-bold text-sm shadow-sm">
              CF
            </div>
            <span class="font-bold tracking-tight text-base text-zinc-900 dark:text-white">
              CreatorFlow <span class="text-indigo-500">Kit</span>
            </span>
            <span class="hidden md:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-mono bg-zinc-100 dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800">
              v{{ env.demoVersion }}
            </span>
          </div>

          <div class="flex items-center gap-2 sm:gap-3">
            <!-- Language Switcher -->
            <div class="inline-flex items-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100/80 dark:bg-zinc-900 p-0.5">
              @for (langOpt of languages; track langOpt) {
                <button
                  type="button"
                  (click)="switchUiLanguage(langOpt)"
                  [class]="
                    storage.uiLanguage() === langOpt
                      ? 'px-2 py-1 rounded-md text-xs font-semibold bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white shadow-xs uppercase'
                      : 'px-2 py-1 rounded-md text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200 uppercase'
                  "
                >
                  {{ langOpt }}
                </button>
              }
            </div>

            <!-- Theme Toggle -->
            <button
              type="button"
              (click)="storage.toggleTheme()"
              class="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              aria-label="Toggle theme"
            >
              <lucide-icon [img]="storage.theme() === 'dark' ? SunIcon : MoonIcon" class="w-4 h-4"></lucide-icon>
            </button>

            <!-- History Drawer Toggle -->
            <button
              type="button"
              (click)="showHistory.set(true)"
              class="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-200 transition-colors"
            >
              <lucide-icon [img]="HistoryIcon" class="w-3.5 h-3.5 text-indigo-500"></lucide-icon>
              <span class="hidden sm:inline">{{ t().nav.history }}</span>
              @if (storage.history().length > 0) {
                <span class="px-1.5 py-0.2 rounded-full bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 text-[10px] font-mono">
                  {{ storage.history().length }}
                </span>
              }
            </button>

            <!-- GitHub Link -->
            <a
              [href]="env.githubRepoUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-200 transition-colors"
            >
              <lucide-icon [img]="GithubIcon" class="w-3.5 h-3.5"></lucide-icon>
              {{ t().nav.github }}
            </a>

            <!-- Get Pro CTA -->
            <button
              type="button"
              (click)="openProModal()"
              class="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition-colors"
            >
              <lucide-icon [img]="LockIcon" class="w-3.5 h-3.5"></lucide-icon>
              {{ t().nav.getPro }}
            </button>
          </div>
        </div>
      </header>

      <!-- Hero Strip -->
      <section class="border-b border-zinc-200/70 dark:border-zinc-800/70 bg-gradient-to-b from-indigo-500/5 via-transparent to-transparent">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
          <div class="max-w-3xl">
            <span class="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-600 dark:text-indigo-300">
              <lucide-icon [img]="SparklesIcon" class="w-3.5 h-3.5"></lucide-icon>
              {{ t().hero.badge }}
            </span>

            <h1 class="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white leading-tight">
              {{ t().hero.title }}<span class="bg-gradient-to-r from-indigo-500 via-violet-500 to-pink-500 bg-clip-text text-transparent">{{ t().hero.titleHighlight }}</span>
            </h1>

            <p class="mt-3 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {{ t().hero.subtitle }}
            </p>

            <!-- 3 Crisp Value Bullets -->
            <div class="mt-5 flex flex-wrap gap-3 text-xs font-medium text-zinc-700 dark:text-zinc-300">
              <span class="inline-flex items-center gap-1.5 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-3 py-1.5">
                <lucide-icon [img]="ZapIcon" class="w-3.5 h-3.5 text-amber-500"></lucide-icon>
                {{ t().hero.bullet1 }}
              </span>
              <span class="inline-flex items-center gap-1.5 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-3 py-1.5">
                <lucide-icon [img]="ShieldCheckIcon" class="w-3.5 h-3.5 text-emerald-500"></lucide-icon>
                {{ t().hero.bullet2 }}
              </span>
              <span class="inline-flex items-center gap-1.5 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-3 py-1.5">
                <lucide-icon [img]="GlobeIcon" class="w-3.5 h-3.5 text-indigo-500"></lucide-icon>
                {{ t().hero.bullet3 }}
              </span>
            </div>

            <!-- Hero CTAs -->
            <div class="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                (click)="runQuickDemo()"
                class="inline-flex items-center gap-2 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:opacity-90 px-5 py-2.5 text-sm font-semibold shadow-sm transition-opacity"
              >
                <lucide-icon [img]="Wand2Icon" class="w-4 h-4"></lucide-icon>
                {{ t().hero.ctaDemo }}
              </button>
              <button
                type="button"
                (click)="openProModal()"
                class="inline-flex items-center gap-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 px-5 py-2.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100 transition-colors"
              >
                <lucide-icon [img]="LayersIcon" class="w-4 h-4 text-indigo-500"></lucide-icon>
                {{ t().hero.ctaPro }}
              </button>
              <span class="text-xs text-zinc-500 dark:text-zinc-400">
                {{ t().hero.privacyNote }}
              </span>
            </div>
          </div>
        </div>
      </section>

      <!-- Main Repurposer Workspace -->
      <main id="workspace" class="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <!-- Left Column: Input + Controls -->
          <div class="lg:col-span-5 space-y-5">
            <!-- Input Card -->
            <div class="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 p-5 shadow-sm">
              <div class="flex items-center justify-between gap-2 mb-3">
                <h2 class="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                  {{ t().workspace.inputTitle }}
                </h2>
                @if (sourceText().length > 0) {
                  <button
                    type="button"
                    (click)="sourceText.set('')"
                    class="inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-rose-500 transition-colors"
                  >
                    <lucide-icon [img]="Trash2Icon" class="w-3.5 h-3.5"></lucide-icon>
                    {{ t().workspace.clear }}
                  </button>
                }
              </div>

              <!-- 3 Sample Content Presets -->
              <div class="mb-3">
                <span class="block text-[11px] font-medium text-zinc-500 dark:text-zinc-400 mb-1.5">
                  {{ t().workspace.samplesLabel }}
                </span>
                <div class="flex flex-wrap gap-1.5">
                  @for (sample of samples; track sample.id) {
                    <button
                      type="button"
                      (click)="loadSample(sample.id)"
                      class="rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 hover:border-indigo-500/60 hover:text-indigo-600 dark:hover:text-indigo-400 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:text-zinc-300 transition-colors"
                    >
                      {{ getSampleLabel(sample.labelKey) }}
                    </button>
                  }
                </div>
              </div>

              <textarea
                [ngModel]="sourceText()"
                (ngModelChange)="sourceText.set($event)"
                rows="7"
                [placeholder]="t().workspace.inputPlaceholder"
                class="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-3.5 text-sm leading-relaxed text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 resize-y"
              ></textarea>

              <div class="mt-2 flex items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                <span>{{ wordCount() }} {{ t().workspace.words }}</span>
                <span>{{ sourceText().length }} {{ t().workspace.chars }}</span>
              </div>
            </div>

            <!-- Controls Card -->
            <div class="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 p-5 shadow-sm space-y-4">
              <h2 class="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                {{ t().workspace.controlsTitle }}
              </h2>

              <!-- Tone / Brand Voice -->
              <div>
                <label class="block text-xs font-semibold text-zinc-600 dark:text-zinc-400 mb-1.5">
                  {{ t().workspace.toneLabel }}
                </label>
                <div class="grid grid-cols-2 gap-2">
                  @for (toneOpt of tones; track toneOpt) {
                    <button
                      type="button"
                      (click)="selectedTone.set(toneOpt)"
                      [class]="
                        selectedTone() === toneOpt
                          ? 'rounded-lg border border-indigo-500 bg-indigo-500/10 px-3 py-2 text-xs font-semibold text-indigo-600 dark:text-indigo-300 text-start transition-colors'
                          : 'rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 px-3 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:border-zinc-300 dark:hover:border-zinc-700 text-start transition-colors'
                      "
                    >
                      {{ t().workspace.tones[toneOpt] }}
                    </button>
                  }
                </div>

                <!-- Optional Custom Brand Voice Preset -->
                <div class="mt-2.5 flex gap-2">
                  <input
                    type="text"
                    [ngModel]="customVoiceDraft()"
                    (ngModelChange)="customVoiceDraft.set($event)"
                    [placeholder]="t().workspace.customVoicePlaceholder"
                    class="flex-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                  />
                  <button
                    type="button"
                    (click)="saveCustomVoice()"
                    class="inline-flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 px-2.5 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-200"
                  >
                    <lucide-icon [img]="PlusIcon" class="w-3.5 h-3.5"></lucide-icon>
                    {{ t().workspace.saveVoice }}
                  </button>
                </div>

                @if (storage.customVoices().length > 0) {
                  <div class="mt-2 flex flex-wrap gap-1.5">
                    @for (cv of storage.customVoices(); track cv.id) {
                      <span
                        (click)="activeCustomVoice.set(activeCustomVoice() === cv.name ? '' : cv.name)"
                        [class]="
                          activeCustomVoice() === cv.name
                            ? 'inline-flex items-center gap-1.5 cursor-pointer rounded-full bg-violet-500/15 border border-violet-500/40 px-2.5 py-0.5 text-[11px] font-medium text-violet-600 dark:text-violet-300'
                            : 'inline-flex items-center gap-1.5 cursor-pointer rounded-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 px-2.5 py-0.5 text-[11px] text-zinc-600 dark:text-zinc-300'
                        "
                      >
                        {{ cv.name }}
                        <button
                          type="button"
                          (click)="storage.removeCustomVoice(cv.id); $event.stopPropagation()"
                          class="hover:text-rose-500"
                        >
                          ×
                        </button>
                      </span>
                    }
                  </div>
                }
              </div>

              <!-- Output Language & Target Length -->
              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="block text-xs font-semibold text-zinc-600 dark:text-zinc-400 mb-1.5">
                    {{ t().workspace.outputLangLabel }}
                  </label>
                  <select
                    [ngModel]="outputLanguage()"
                    (ngModelChange)="outputLanguage.set($event)"
                    class="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 px-3 py-2 text-xs font-medium text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                  >
                    <option value="en">English (EN)</option>
                    <option value="fr">Français (FR)</option>
                    <option value="ar">العربية (AR • RTL)</option>
                  </select>
                </div>

                <div>
                  <label class="block text-xs font-semibold text-zinc-600 dark:text-zinc-400 mb-1.5">
                    {{ t().workspace.lengthLabel }}
                  </label>
                  <select
                    [ngModel]="targetLength()"
                    (ngModelChange)="targetLength.set($event)"
                    class="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 px-3 py-2 text-xs font-medium text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                  >
                    <option value="concise">{{ t().workspace.lengths.concise }}</option>
                    <option value="standard">{{ t().workspace.lengths.standard }}</option>
                    <option value="deep">{{ t().workspace.lengths.deep }}</option>
                  </select>
                </div>
              </div>

              <!-- Dual Engine Mode -->
              <div class="pt-2 border-t border-zinc-200 dark:border-zinc-800">
                <label class="block text-xs font-semibold text-zinc-600 dark:text-zinc-400 mb-1.5">
                  {{ t().workspace.engineLabel }}
                </label>
                <div class="grid grid-cols-2 gap-2 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800">
                  <button
                    type="button"
                    (click)="engineMode.set('demo')"
                    [class]="
                      engineMode() === 'demo'
                        ? 'rounded-lg bg-white dark:bg-zinc-800 py-2 text-xs font-semibold text-zinc-900 dark:text-white shadow-xs flex items-center justify-center gap-1.5'
                        : 'rounded-lg py-2 text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200 flex items-center justify-center gap-1.5'
                    "
                  >
                    <lucide-icon [img]="CpuIcon" class="w-3.5 h-3.5 text-emerald-500"></lucide-icon>
                    {{ t().workspace.demoMode }}
                  </button>
                  <button
                    type="button"
                    (click)="engineMode.set('byok')"
                    [class]="
                      engineMode() === 'byok'
                        ? 'rounded-lg bg-white dark:bg-zinc-800 py-2 text-xs font-semibold text-zinc-900 dark:text-white shadow-xs flex items-center justify-center gap-1.5'
                        : 'rounded-lg py-2 text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200 flex items-center justify-center gap-1.5'
                    "
                  >
                    <lucide-icon [img]="KeyRoundIcon" class="w-3.5 h-3.5 text-indigo-500"></lucide-icon>
                    {{ t().workspace.byokMode }}
                  </button>
                </div>

                @if (engineMode() === 'byok') {
                  <div class="mt-3 space-y-3 rounded-xl border border-indigo-500/25 bg-indigo-500/5 p-3.5">
                    <div class="grid grid-cols-2 gap-2.5">
                      <div>
                        <label class="block text-[11px] font-semibold text-zinc-600 dark:text-zinc-400 mb-1">
                          {{ t().workspace.providerLabel }}
                        </label>
                        <select
                          [ngModel]="storage.byokConfig().provider"
                          (ngModelChange)="onProviderChange($event)"
                          class="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-2.5 py-1.5 text-xs text-zinc-900 dark:text-zinc-100"
                        >
                          <option value="openai">OpenAI</option>
                          <option value="gemini">Google Gemini</option>
                          <option value="openrouter">OpenRouter</option>
                        </select>
                      </div>
                      <div>
                        <label class="block text-[11px] font-semibold text-zinc-600 dark:text-zinc-400 mb-1">
                          {{ t().workspace.modelLabel }}
                        </label>
                        <select
                          [ngModel]="storage.byokConfig().model"
                          (ngModelChange)="onModelChange($event)"
                          class="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-2.5 py-1.5 text-xs text-zinc-900 dark:text-zinc-100"
                        >
                          @for (m of availableModels(); track m) {
                            <option [value]="m">{{ m }}</option>
                          }
                        </select>
                      </div>
                    </div>

                    <div>
                      <label class="block text-[11px] font-semibold text-zinc-600 dark:text-zinc-400 mb-1">
                        {{ t().workspace.apiKeyLabel }}
                      </label>
                      <input
                        type="password"
                        [ngModel]="storage.byokConfig().apiKey"
                        (ngModelChange)="onApiKeyChange($event)"
                        [placeholder]="t().workspace.apiKeyPlaceholder"
                        class="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-1.5 text-xs font-mono text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                      />
                      <p class="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400">
                        {{ t().workspace.apiKeyHint }}
                      </p>
                    </div>
                  </div>
                }
              </div>

              @if (errorMessage()) {
                <div class="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-600 dark:text-rose-300 flex items-start gap-2">
                  <lucide-icon [img]="AlertCircleIcon" class="w-4 h-4 shrink-0 mt-0.5"></lucide-icon>
                  <span>{{ errorMessage() }}</span>
                </div>
              }

              <!-- Generate CTA -->
              <button
                type="button"
                [disabled]="isGenerating()"
                (click)="generateAssets()"
                class="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 disabled:opacity-60 px-4 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 flex items-center justify-center gap-2 transition-all"
              >
                <lucide-icon [img]="Wand2Icon" class="w-4 h-4" [class.animate-spin]="isGenerating()"></lucide-icon>
                {{ isGenerating() ? t().workspace.generatingBtn : t().workspace.generateBtn }}
              </button>
            </div>
          </div>

          <!-- Right Column: Output Studio -->
          <div class="lg:col-span-7">
            <app-output-studio
              [assets]="currentAssets()"
              (saveRequested)="saveCurrentToHistory()"
              (notify)="showToast($event)"
            />
          </div>
        </div>
      </main>

      <!-- Footer -->
      <footer class="border-t border-zinc-200 dark:border-zinc-800/80 py-6 text-xs text-zinc-500 dark:text-zinc-400">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-4">
          <div class="flex items-center gap-2">
            <span class="font-semibold text-zinc-700 dark:text-zinc-300">CreatorFlow Kit</span>
            <span>•</span>
            <span>MIT Open-Source Starter + Pro n8n Vault</span>
          </div>
          <div class="flex items-center gap-4">
            <a [href]="'mailto:' + env.supportEmail" class="hover:text-zinc-900 dark:hover:text-zinc-200">
              {{ env.supportEmail }}
            </a>
            <button type="button" (click)="openProModal()" class="text-indigo-600 dark:text-indigo-400 font-medium hover:underline">
              {{ t().nav.proVault }}
            </button>
          </div>
        </div>
      </footer>

      <!-- Toast Notification -->
      @if (toastMessage()) {
        <div class="fixed bottom-5 end-5 z-50 flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-zinc-900 text-white px-4 py-2.5 text-xs font-medium shadow-xl">
          <lucide-icon [img]="CheckCircle2Icon" class="w-4 h-4 text-emerald-400"></lucide-icon>
          {{ toastMessage() }}
        </div>
      }

      <!-- History Drawer -->
      @if (showHistory()) {
        <app-history-drawer
          (close)="showHistory.set(false)"
          (select)="loadFromHistory($event)"
        />
      }

      <!-- Pro Vault Modal -->
      @if (showProModal()) {
        <app-pro-vault-modal (close)="closeProModal()" />
      }
    </div>
  `
})
export class AppComponent {
  readonly storage = inject(StorageService);
  private readonly i18n = inject(I18nService);
  private readonly engine = inject(RepurposeEngineService);
  private readonly router = inject(Router);

  readonly t = this.i18n.t;
  readonly env = environment;

  readonly languages: AppLanguage[] = ['en', 'fr', 'ar'];
  readonly tones: TonePreset[] = ['founder', 'b2b', 'educational', 'viral'];
  readonly samples = SAMPLE_PRESETS;

  readonly sourceText = signal('');
  readonly selectedTone = signal<TonePreset>('founder');
  readonly outputLanguage = signal<AppLanguage>('en');
  readonly targetLength = signal<TargetLength>('standard');
  readonly engineMode = signal<'demo' | 'byok'>('demo');
  readonly customVoiceDraft = signal('');
  readonly activeCustomVoice = signal('');

  readonly isGenerating = signal(false);
  readonly errorMessage = signal('');
  readonly currentAssets = signal<RepurposedAssets | null>(null);
  readonly showHistory = signal(false);
  readonly showProModal = signal(false);
  readonly toastMessage = signal('');

  readonly wordCount = computed(() => {
    const trimmed = this.sourceText().trim();
    return trimmed ? trimmed.split(/\s+/).length : 0;
  });

  readonly availableModels = computed(() => PROVIDER_MODELS[this.storage.byokConfig().provider]);

  // Lucide Icons
  readonly SparklesIcon = Sparkles;
  readonly SunIcon = Sun;
  readonly MoonIcon = Moon;
  readonly HistoryIcon = History;
  readonly GithubIcon = Github;
  readonly LockIcon = Lock;
  readonly Wand2Icon = Wand2;
  readonly KeyRoundIcon = KeyRound;
  readonly CpuIcon = Cpu;
  readonly CheckCircle2Icon = CheckCircle2;
  readonly AlertCircleIcon = AlertCircle;
  readonly Trash2Icon = Trash2;
  readonly PlusIcon = Plus;
  readonly GlobeIcon = Globe;
  readonly ShieldCheckIcon = ShieldCheck;
  readonly ZapIcon = Zap;
  readonly LayersIcon = Layers;

  constructor() {
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => {
        if (e.urlAfterRedirects.startsWith('/pro')) {
          this.showProModal.set(true);
        }
      });
  }

  switchUiLanguage(lang: AppLanguage): void {
    this.storage.setLanguage(lang);
    this.outputLanguage.set(lang);
  }

  loadSample(sampleId: string): void {
    const found = SAMPLE_PRESETS.find((s) => s.id === sampleId);
    if (!found) return;
    const lang = this.storage.uiLanguage();
    this.sourceText.set(found.content[lang]);
    this.outputLanguage.set(lang);
    this.errorMessage.set('');
  }

  getSampleLabel(labelKey: string): string {
    const ws = this.t().workspace as unknown as Record<string, string>;
    return ws[labelKey] ?? labelKey;
  }

  saveCustomVoice(): void {
    const name = this.customVoiceDraft().trim();
    if (!name) return;
    this.storage.addCustomVoice({
      id: `${Date.now()}`,
      name,
      instruction: name
    });
    this.activeCustomVoice.set(name);
    this.customVoiceDraft.set('');
  }

  onProviderChange(provider: AiProvider): void {
    const current = this.storage.byokConfig();
    this.storage.updateByokConfig({
      ...current,
      provider,
      model: PROVIDER_MODELS[provider][0]
    });
  }

  onModelChange(model: string): void {
    const current = this.storage.byokConfig();
    this.storage.updateByokConfig({ ...current, model });
  }

  onApiKeyChange(apiKey: string): void {
    const current = this.storage.byokConfig();
    this.storage.updateByokConfig({ ...current, apiKey });
  }

  async runQuickDemo(): Promise<void> {
    if (!this.sourceText().trim()) {
      this.loadSample(SAMPLE_PRESETS[0].id);
    }
    this.engineMode.set('demo');
    await this.generateAssets();
    document.getElementById('workspace')?.scrollIntoView({ behavior: 'smooth' });
  }

  async generateAssets(): Promise<void> {
    this.errorMessage.set('');
    const text = this.sourceText().trim();
    if (!text) {
      this.errorMessage.set(this.t().workspace.emptyInputError);
      return;
    }

    if (this.engineMode() === 'byok' && !this.storage.byokConfig().apiKey.trim()) {
      this.errorMessage.set(this.t().workspace.missingKeyError);
      return;
    }

    this.isGenerating.set(true);
    try {
      const assets =
        this.engineMode() === 'demo'
          ? await this.engine.generateDemo({
              sourceText: text,
              tone: this.selectedTone(),
              language: this.outputLanguage(),
              length: this.targetLength(),
              customVoice: this.activeCustomVoice() || undefined
            })
          : await this.engine.generateByok({
              sourceText: text,
              tone: this.selectedTone(),
              language: this.outputLanguage(),
              length: this.targetLength(),
              customVoice: this.activeCustomVoice() || undefined,
              config: this.storage.byokConfig()
            });

      this.currentAssets.set(assets);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Generation failed. Check your API key or network.';
      this.errorMessage.set(msg);
    } finally {
      this.isGenerating.set(false);
    }
  }

  saveCurrentToHistory(): void {
    const assets = this.currentAssets();
    const text = this.sourceText().trim();
    if (!assets || !text) return;

    const record: GenerationRecord = {
      id: `cf_${Date.now()}`,
      createdAt: Date.now(),
      title: text.slice(0, 48),
      sourceSnippet: text.slice(0, 110),
      sourceText: text,
      tone: this.selectedTone(),
      language: this.outputLanguage(),
      length: this.targetLength(),
      mode: this.engineMode(),
      assets: structuredClone(assets)
    };
    this.storage.saveGeneration(record);
    this.showToast(this.t().studio.saved);
  }

  loadFromHistory(record: GenerationRecord): void {
    this.sourceText.set(record.sourceText);
    this.selectedTone.set(record.tone);
    this.outputLanguage.set(record.language);
    this.targetLength.set(record.length);
    this.currentAssets.set(structuredClone(record.assets));
    this.showHistory.set(false);
  }

  openProModal(): void {
    this.showProModal.set(true);
  }

  closeProModal(): void {
    this.showProModal.set(false);
    if (this.router.url.startsWith('/pro')) {
      void this.router.navigateByUrl('/');
    }
  }

  showToast(msg: string): void {
    this.toastMessage.set(msg);
    setTimeout(() => {
      if (this.toastMessage() === msg) {
        this.toastMessage.set('');
      }
    }, 2600);
  }
}
