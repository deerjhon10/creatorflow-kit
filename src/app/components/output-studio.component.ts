import { Component, EventEmitter, Input, Output, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  LucideAngularModule,
  Linkedin,
  Twitter,
  Mail,
  Video,
  Copy,
  Check,
  Download,
  Bookmark,
  Sparkles,
  Plus,
  Trash2
} from 'lucide-angular';
import { OutputTab, RepurposedAssets } from '../models/creatorflow.models';
import { I18nService } from '../services/i18n.service';

@Component({
  selector: 'app-output-studio',
  standalone: true,
  imports: [FormsModule, LucideAngularModule],
  template: `
    <div class="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 shadow-sm flex flex-col h-full min-h-[560px]">
      <!-- Studio Header -->
      <div class="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <h2 class="text-base font-semibold text-zinc-900 dark:text-zinc-100">
            {{ t().studio.title }}
          </h2>
          <p class="text-xs text-zinc-500 dark:text-zinc-400">
            {{ t().studio.subtitle }}
          </p>
        </div>

        @if (assets) {
          <div class="flex flex-wrap items-center gap-2">
            <button
              type="button"
              (click)="saveRequested.emit()"
              class="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-200 transition-colors"
            >
              <lucide-icon [img]="BookmarkIcon" class="w-3.5 h-3.5 text-indigo-500"></lucide-icon>
              {{ t().studio.saveHistory }}
            </button>
            <button
              type="button"
              (click)="exportMarkdown()"
              class="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-200 transition-colors"
            >
              <lucide-icon [img]="DownloadIcon" class="w-3.5 h-3.5"></lucide-icon>
              {{ t().studio.exportMd }}
            </button>
            <button
              type="button"
              (click)="exportJson()"
              class="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-200 transition-colors"
            >
              <lucide-icon [img]="DownloadIcon" class="w-3.5 h-3.5"></lucide-icon>
              {{ t().studio.exportJson }}
            </button>
          </div>
        }
      </div>

      <!-- Tabs -->
      <div class="flex items-center gap-1 px-4 pt-3 border-b border-zinc-200 dark:border-zinc-800 overflow-x-auto">
        @for (tab of tabItems; track tab.id) {
          <button
            type="button"
            (click)="activeTab.set(tab.id)"
            [class]="
              activeTab() === tab.id
                ? 'inline-flex items-center gap-2 px-3.5 py-2.5 text-xs font-semibold border-b-2 border-indigo-500 text-indigo-600 dark:text-indigo-400 whitespace-nowrap transition-colors'
                : 'inline-flex items-center gap-2 px-3.5 py-2.5 text-xs font-medium border-b-2 border-transparent text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 whitespace-nowrap transition-colors'
            "
          >
            <lucide-icon [img]="tab.icon" class="w-3.5 h-3.5"></lucide-icon>
            {{ t().studio.tabs[tab.id] }}
          </button>
        }
      </div>

      <!-- Studio Body -->
      <div class="flex-1 p-5 flex flex-col">
        @if (!assets) {
          <div class="flex-1 flex flex-col items-center justify-center text-center py-14 px-6">
            <div class="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-4">
              <lucide-icon [img]="SparklesIcon" class="w-6 h-6 text-indigo-500"></lucide-icon>
            </div>
            <h3 class="text-base font-semibold text-zinc-900 dark:text-zinc-100">
              {{ t().studio.emptyStateTitle }}
            </h3>
            <p class="mt-1.5 text-sm text-zinc-500 dark:text-zinc-400 max-w-sm">
              {{ t().studio.emptyStateBody }}
            </p>
          </div>
        } @else {
          <!-- Toolbar inside tab -->
          <div class="flex items-center justify-between gap-2 mb-3">
            <span class="text-[11px] text-zinc-500 dark:text-zinc-400">
              {{ t().studio.inlineEditHint }}
            </span>
            <button
              type="button"
              (click)="copyCurrentTab()"
              class="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 px-3 py-1.5 text-xs font-semibold text-white transition-colors"
            >
              <lucide-icon [img]="copiedTab() === activeTab() ? CheckIcon : CopyIcon" class="w-3.5 h-3.5"></lucide-icon>
              {{ copiedTab() === activeTab() ? t().studio.copied : t().studio.copy }}
            </button>
          </div>

          <!-- Tab 1: LinkedIn -->
          @if (activeTab() === 'linkedin') {
            <textarea
              [(ngModel)]="assets.linkedin"
              rows="14"
              class="w-full flex-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-4 text-sm leading-relaxed text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 resize-y"
            ></textarea>
          }

          <!-- Tab 2: X / Twitter Thread -->
          @if (activeTab() === 'x_thread') {
            <div class="space-y-3 overflow-y-auto max-h-[520px] pe-1">
              @for (tweet of assets.xThread; track $index; let i = $index) {
                <div class="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-3.5">
                  <div class="flex items-center justify-between gap-2 mb-2">
                    <span class="text-xs font-mono font-semibold text-indigo-600 dark:text-indigo-400">
                      Tweet {{ i + 1 }} / {{ assets.xThread.length }}
                    </span>
                    <div class="flex items-center gap-2">
                      <span
                        [class]="
                          tweet.length > 280
                            ? 'text-[11px] font-mono px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-500 font-semibold'
                            : 'text-[11px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                        "
                      >
                        {{ tweet.length }} / 280
                      </span>
                      @if (assets.xThread.length > 1) {
                        <button
                          type="button"
                          (click)="removeTweet(i)"
                          class="p-1 text-zinc-400 hover:text-rose-500 transition-colors"
                          title="Remove tweet"
                        >
                          <lucide-icon [img]="Trash2Icon" class="w-3.5 h-3.5"></lucide-icon>
                        </button>
                      }
                    </div>
                  </div>
                  <textarea
                    [ngModel]="tweet"
                    (ngModelChange)="updateTweet(i, $event)"
                    rows="3"
                    class="w-full bg-transparent text-sm leading-relaxed text-zinc-900 dark:text-zinc-100 focus:outline-none resize-none"
                  ></textarea>
                </div>
              }

              <button
                type="button"
                (click)="addTweet()"
                class="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-zinc-300 dark:border-zinc-700 px-3 py-2 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:border-indigo-500 hover:text-indigo-500 transition-colors"
              >
                <lucide-icon [img]="PlusIcon" class="w-3.5 h-3.5"></lucide-icon>
                Add Tweet
              </button>
            </div>
          }

          <!-- Tab 3: Newsletter Digest -->
          @if (activeTab() === 'newsletter') {
            <div class="space-y-4 overflow-y-auto max-h-[520px] pe-1">
              <div>
                <label class="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-1">
                  {{ t().studio.subjectLabel }}
                </label>
                <input
                  type="text"
                  [(ngModel)]="assets.newsletter.subject"
                  class="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 px-3.5 py-2.5 text-sm font-medium text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                />
              </div>

              <div>
                <label class="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-1">
                  {{ t().studio.previewLabel }}
                </label>
                <input
                  type="text"
                  [(ngModel)]="assets.newsletter.previewText"
                  class="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 px-3.5 py-2 text-sm text-zinc-700 dark:text-zinc-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                />
              </div>

              <div>
                <label class="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-1">
                  {{ t().studio.summaryLabel }}
                </label>
                <textarea
                  [(ngModel)]="assets.newsletter.summary"
                  rows="3"
                  class="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-3.5 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                ></textarea>
              </div>

              <div>
                <label class="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-1.5">
                  {{ t().studio.bulletsLabel }}
                </label>
                <div class="space-y-2">
                  @for (bullet of assets.newsletter.bullets; track $index; let i = $index) {
                    <input
                      type="text"
                      [ngModel]="bullet"
                      (ngModelChange)="updateBullet(i, $event)"
                      class="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                    />
                  }
                </div>
              </div>

              <div>
                <label class="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-1">
                  {{ t().studio.ctaLabel }}
                </label>
                <input
                  type="text"
                  [(ngModel)]="assets.newsletter.cta"
                  class="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 px-3.5 py-2 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                />
              </div>
            </div>
          }

          <!-- Tab 4: Short Video Script -->
          @if (activeTab() === 'video_script') {
            <div class="space-y-4 overflow-y-auto max-h-[520px] pe-1">
              <div class="flex items-center justify-between">
                <label class="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                  {{ t().studio.hookLabel }}
                </label>
                <span class="text-xs font-mono px-2 py-0.5 rounded-full bg-violet-500/15 text-violet-600 dark:text-violet-300">
                  ~{{ assets.videoScript.durationEstimate }}
                </span>
              </div>
              <input
                type="text"
                [(ngModel)]="assets.videoScript.hook"
                class="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 px-3.5 py-2.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
              />

              <div>
                <label class="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-1">
                  {{ t().studio.visualCuesLabel }}
                </label>
                <textarea
                  [(ngModel)]="assets.videoScript.visualCues"
                  rows="4"
                  class="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-3.5 text-xs font-mono leading-relaxed text-zinc-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                ></textarea>
              </div>

              <div>
                <label class="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-1">
                  {{ t().studio.voiceoverLabel }}
                </label>
                <textarea
                  [(ngModel)]="assets.videoScript.voiceover"
                  rows="5"
                  class="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-3.5 text-sm leading-relaxed text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                ></textarea>
              </div>
            </div>
          }
        }
      </div>
    </div>
  `
})
export class OutputStudioComponent {
  @Input() assets: RepurposedAssets | null = null;
  @Output() saveRequested = new EventEmitter<void>();
  @Output() notify = new EventEmitter<string>();

  private readonly i18n = inject(I18nService);
  readonly t = this.i18n.t;

  readonly activeTab = signal<OutputTab>('linkedin');
  readonly copiedTab = signal<OutputTab | null>(null);

  readonly CopyIcon = Copy;
  readonly CheckIcon = Check;
  readonly DownloadIcon = Download;
  readonly BookmarkIcon = Bookmark;
  readonly SparklesIcon = Sparkles;
  readonly PlusIcon = Plus;
  readonly Trash2Icon = Trash2;

  readonly tabItems: Array<{ id: OutputTab; icon: typeof Linkedin }> = [
    { id: 'linkedin', icon: Linkedin },
    { id: 'x_thread', icon: Twitter },
    { id: 'newsletter', icon: Mail },
    { id: 'video_script', icon: Video }
  ];

  updateTweet(index: number, value: string): void {
    if (!this.assets) return;
    this.assets.xThread[index] = value;
  }

  addTweet(): void {
    if (!this.assets) return;
    const nextNum = this.assets.xThread.length + 1;
    this.assets.xThread.push(`${nextNum}/${nextNum} `);
  }

  removeTweet(index: number): void {
    if (!this.assets || this.assets.xThread.length <= 1) return;
    this.assets.xThread.splice(index, 1);
  }

  updateBullet(index: number, value: string): void {
    if (!this.assets) return;
    this.assets.newsletter.bullets[index] = value;
  }

  async copyCurrentTab(): Promise<void> {
    if (!this.assets) return;
    const tab = this.activeTab();
    const text = this.formatTabText(tab, this.assets);
    try {
      await navigator.clipboard.writeText(text);
      this.copiedTab.set(tab);
      this.notify.emit(this.t().studio.copied);
      setTimeout(() => {
        if (this.copiedTab() === tab) this.copiedTab.set(null);
      }, 2000);
    } catch {
      this.notify.emit('Clipboard copy failed');
    }
  }

  exportMarkdown(): void {
    if (!this.assets) return;
    const md = [
      `# CreatorFlow Kit — Repurposed Content Pack`,
      `\n## LinkedIn Post\n\n${this.assets.linkedin}`,
      `\n## X / Twitter Thread\n\n${this.assets.xThread.map((tw, idx) => `### Tweet ${idx + 1}\n${tw}`).join('\n\n')}`,
      `\n## Newsletter Digest\n\n**Subject:** ${this.assets.newsletter.subject}\n**Preview:** ${this.assets.newsletter.previewText}\n\n${this.assets.newsletter.summary}\n\n${this.assets.newsletter.bullets.map((b) => `- ${b}`).join('\n')}\n\n**CTA:** ${this.assets.newsletter.cta}`,
      `\n## Short Video Script (${this.assets.videoScript.durationEstimate})\n\n**Hook:** ${this.assets.videoScript.hook}\n\n**Visual Cues:**\n${this.assets.videoScript.visualCues}\n\n**Voiceover:**\n${this.assets.videoScript.voiceover}`
    ].join('\n');

    this.downloadFile('creatorflow-pack.md', md, 'text/markdown;charset=utf-8');
    this.notify.emit('Exported creatorflow-pack.md');
  }

  exportJson(): void {
    if (!this.assets) return;
    this.downloadFile('creatorflow-pack.json', JSON.stringify(this.assets, null, 2), 'application/json;charset=utf-8');
    this.notify.emit('Exported creatorflow-pack.json');
  }

  private formatTabText(tab: OutputTab, assets: RepurposedAssets): string {
    switch (tab) {
      case 'linkedin':
        return assets.linkedin;
      case 'x_thread':
        return assets.xThread.join('\n\n---\n\n');
      case 'newsletter':
        return `Subject: ${assets.newsletter.subject}\nPreview: ${assets.newsletter.previewText}\n\n${assets.newsletter.summary}\n\n${assets.newsletter.bullets.map((b) => `• ${b}`).join('\n')}\n\n${assets.newsletter.cta}`;
      case 'video_script':
        return `HOOK (${assets.videoScript.durationEstimate}): ${assets.videoScript.hook}\n\nVISUAL CUES:\n${assets.videoScript.visualCues}\n\nVOICEOVER:\n${assets.videoScript.voiceover}`;
    }
  }

  private downloadFile(filename: string, content: string, mimeType: string): void {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }
}
