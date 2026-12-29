import { Component, EventEmitter, Output, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule, History, Search, Trash2, ArrowUpRight, X } from 'lucide-angular';
import { GenerationRecord } from '../models/creatorflow.models';
import { I18nService } from '../services/i18n.service';
import { StorageService } from '../services/storage.service';

@Component({
  selector: 'app-history-drawer',
  standalone: true,
  imports: [FormsModule, LucideAngularModule],
  template: `
    <div
      class="fixed inset-0 z-50 flex justify-end bg-zinc-950/65 backdrop-blur-xs"
      (click)="close.emit()"
    >
      <aside
        class="w-full max-w-md h-full bg-white dark:bg-zinc-900 border-s border-zinc-200 dark:border-zinc-800 shadow-2xl flex flex-col"
        (click)="$event.stopPropagation()"
      >
        <div class="flex items-center justify-between px-5 py-4 border-b border-zinc-200 dark:border-zinc-800">
          <div class="flex items-center gap-2 font-semibold text-zinc-900 dark:text-zinc-100">
            <lucide-icon [img]="HistoryIcon" class="w-4 h-4 text-indigo-500"></lucide-icon>
            {{ t().history.title }}
            <span class="text-xs px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400">
              {{ storage.history().length }}
            </span>
          </div>
          <button
            type="button"
            (click)="close.emit()"
            class="p-1.5 rounded-lg text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            <lucide-icon [img]="XIcon" class="w-4 h-4"></lucide-icon>
          </button>
        </div>

        <div class="p-4 border-b border-zinc-200 dark:border-zinc-800">
          <div class="relative">
            <lucide-icon
              [img]="SearchIcon"
              class="w-4 h-4 text-zinc-400 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none"
            ></lucide-icon>
            <input
              type="text"
              [ngModel]="query()"
              (ngModelChange)="query.set($event)"
              [placeholder]="t().history.searchPlaceholder"
              class="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 ps-10 pe-3 py-2 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
            />
          </div>
        </div>

        <div class="flex-1 overflow-y-auto p-4 space-y-3">
          @if (filteredHistory().length === 0) {
            <div class="text-center py-12 px-4">
              <p class="text-sm text-zinc-500 dark:text-zinc-400">{{ t().history.empty }}</p>
            </div>
          } @else {
            @for (item of filteredHistory(); track item.id) {
              <div class="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/60 p-3.5 hover:border-indigo-500/40 transition-colors">
                <div class="flex items-center justify-between gap-2 text-[11px] text-zinc-500 dark:text-zinc-400 mb-1.5">
                  <span class="uppercase font-mono px-1.5 py-0.5 rounded bg-zinc-200/70 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                    {{ item.language }} • {{ item.tone }}
                  </span>
                  <span>{{ formatDate(item.createdAt) }}</span>
                </div>
                <p class="text-sm font-medium text-zinc-900 dark:text-zinc-100 line-clamp-2">
                  {{ item.sourceSnippet }}
                </p>
                <div class="mt-3 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    (click)="select.emit(item)"
                    class="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    {{ t().history.load }}
                    <lucide-icon [img]="ArrowUpRightIcon" class="w-3.5 h-3.5"></lucide-icon>
                  </button>
                  <button
                    type="button"
                    (click)="storage.deleteGeneration(item.id)"
                    class="inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-rose-500 transition-colors"
                  >
                    <lucide-icon [img]="Trash2Icon" class="w-3.5 h-3.5"></lucide-icon>
                    {{ t().history.delete }}
                  </button>
                </div>
              </div>
            }
          }
        </div>

        @if (storage.history().length > 0) {
          <div class="p-4 border-t border-zinc-200 dark:border-zinc-800">
            <button
              type="button"
              (click)="storage.clearHistory()"
              class="w-full rounded-lg border border-rose-500/30 text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 py-2 text-xs font-semibold transition-colors"
            >
              {{ t().history.clearAll }}
            </button>
          </div>
        }
      </aside>
    </div>
  `
})
export class HistoryDrawerComponent {
  @Output() close = new EventEmitter<void>();
  @Output() select = new EventEmitter<GenerationRecord>();

  readonly storage = inject(StorageService);
  private readonly i18n = inject(I18nService);
  readonly t = this.i18n.t;

  readonly query = signal('');
  readonly HistoryIcon = History;
  readonly SearchIcon = Search;
  readonly Trash2Icon = Trash2;
  readonly ArrowUpRightIcon = ArrowUpRight;
  readonly XIcon = X;

  readonly filteredHistory = computed(() => {
    const q = this.query().trim().toLowerCase();
    const list = this.storage.history();
    if (!q) return list;
    return list.filter(
      (item) =>
        item.sourceSnippet.toLowerCase().includes(q) ||
        item.tone.toLowerCase().includes(q) ||
        item.language.toLowerCase().includes(q)
    );
  });

  formatDate(ts: number): string {
    return new Date(ts).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}
