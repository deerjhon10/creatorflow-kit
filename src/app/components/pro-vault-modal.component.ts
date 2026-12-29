import { Component, EventEmitter, Output, inject } from '@angular/core';
import { LucideAngularModule, Lock, Check, X, Sparkles, Zap, Building2, ArrowUpRight } from 'lucide-angular';
import { environment } from '../../environments/environment';
import { I18nService } from '../services/i18n.service';

@Component({
  selector: 'app-pro-vault-modal',
  standalone: true,
  imports: [LucideAngularModule],
  template: `
    <div
      class="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/75 backdrop-blur-sm p-4 overflow-y-auto"
      (click)="close.emit()"
    >
      <div
        class="relative w-full max-w-4xl rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xl overflow-hidden my-8"
        (click)="$event.stopPropagation()"
      >
        <!-- Header -->
        <div class="flex items-start justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 p-6 bg-gradient-to-r from-indigo-500/10 via-violet-500/5 to-transparent">
          <div>
            <span class="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/15 px-3 py-1 text-xs font-medium text-indigo-600 dark:text-indigo-300 border border-indigo-500/25">
              <lucide-icon [img]="SparklesIcon" class="w-3.5 h-3.5"></lucide-icon>
              {{ t().pro.badge }}
            </span>
            <h2 class="mt-3 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              {{ t().pro.title }}
            </h2>
            <p class="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400 max-w-2xl">
              {{ t().pro.subtitle }}
            </p>
          </div>
          <button
            type="button"
            (click)="close.emit()"
            class="rounded-lg p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
            [attr.aria-label]="t().pro.close"
          >
            <lucide-icon [img]="XIcon" class="w-5 h-5"></lucide-icon>
          </button>
        </div>

        <div class="p-6 space-y-8 max-h-[75vh] overflow-y-auto">
          <!-- Pricing Cards -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Personal Tier -->
            <div class="rounded-xl border border-indigo-500/40 bg-indigo-50/40 dark:bg-indigo-950/20 p-5 flex flex-col justify-between">
              <div>
                <div class="flex items-center justify-between">
                  <h3 class="font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                    <lucide-icon [img]="ZapIcon" class="w-4 h-4 text-indigo-500"></lucide-icon>
                    {{ t().pro.personalTier }}
                  </h3>
                  <span class="text-xs font-medium px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-600 dark:text-indigo-300">
                    Popular
                  </span>
                </div>
                <div class="mt-3 flex items-baseline gap-1.5">
                  <span class="text-3xl font-bold text-zinc-900 dark:text-white">{{ t().pro.personalPrice }}</span>
                  <span class="text-xs text-zinc-500 dark:text-zinc-400">{{ t().pro.oneTime }}</span>
                </div>
                <p class="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
                  {{ t().pro.personalDesc }}
                </p>
              </div>
              <a
                [href]="env.proCheckoutUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 px-4 py-2.5 text-sm font-semibold text-white transition-colors"
              >
                {{ t().pro.buyPersonal }}
                <lucide-icon [img]="ArrowUpRightIcon" class="w-4 h-4"></lucide-icon>
              </a>
            </div>

            <!-- Agency Tier -->
            <div class="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/50 p-5 flex flex-col justify-between">
              <div>
                <div class="flex items-center justify-between">
                  <h3 class="font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                    <lucide-icon [img]="Building2Icon" class="w-4 h-4 text-violet-500"></lucide-icon>
                    {{ t().pro.agencyTier }}
                  </h3>
                  <span class="text-xs font-medium px-2 py-0.5 rounded-full bg-violet-500/15 text-violet-600 dark:text-violet-300">
                    White-Label
                  </span>
                </div>
                <div class="mt-3 flex items-baseline gap-1.5">
                  <span class="text-3xl font-bold text-zinc-900 dark:text-white">{{ t().pro.agencyPrice }}</span>
                  <span class="text-xs text-zinc-500 dark:text-zinc-400">{{ t().pro.oneTime }}</span>
                </div>
                <p class="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
                  {{ t().pro.agencyDesc }}
                </p>
              </div>
              <a
                [href]="env.agencyCheckoutUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="mt-5 inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 px-4 py-2.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100 transition-colors"
              >
                {{ t().pro.buyAgency }}
                <lucide-icon [img]="ArrowUpRightIcon" class="w-4 h-4"></lucide-icon>
              </a>
            </div>
          </div>

          <!-- Comparison Table -->
          <div>
            <h3 class="text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-3">
              {{ t().pro.comparisonTitle }}
            </h3>
            <div class="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
              <table class="w-full text-sm text-start">
                <thead class="bg-zinc-100/80 dark:bg-zinc-800/60 text-zinc-700 dark:text-zinc-300">
                  <tr>
                    <th class="py-3 px-4 font-semibold text-start">{{ t().pro.featureCol }}</th>
                    <th class="py-3 px-4 font-semibold text-start">{{ t().pro.freeCol }}</th>
                    <th class="py-3 px-4 font-semibold text-start text-indigo-600 dark:text-indigo-400">{{ t().pro.proCol }}</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-zinc-200 dark:divide-zinc-800">
                  @for (row of comparisonRows; track row.feature) {
                    <tr class="bg-white dark:bg-zinc-900/50">
                      <td class="py-3 px-4 font-medium text-zinc-800 dark:text-zinc-200">{{ row.feature }}</td>
                      <td class="py-3 px-4 text-zinc-500 dark:text-zinc-400">{{ row.free }}</td>
                      <td class="py-3 px-4 font-medium text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                        <lucide-icon [img]="CheckIcon" class="w-4 h-4 shrink-0"></lucide-icon>
                        {{ row.pro }}
                      </td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          </div>

          <!-- Locked Pro Workflows Preview -->
          <div>
            <h3 class="text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-3">
              {{ t().pro.workflowsTitle }}
            </h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              @for (wf of lockedWorkflows; track wf.title) {
                <div class="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/60 p-4 opacity-90 hover:border-indigo-500/40 transition-colors">
                  <div class="flex items-center justify-between gap-2 mb-2">
                    <span class="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-500/20">
                      <lucide-icon [img]="LockIcon" class="w-3 h-3"></lucide-icon>
                      {{ t().pro.lockedBadge }}
                    </span>
                    <span class="text-[11px] font-mono text-zinc-400">{{ wf.nodes }} nodes</span>
                  </div>
                  <h4 class="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{{ wf.title }}</h4>
                  <p class="mt-1 text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">{{ wf.desc }}</p>
                </div>
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ProVaultModalComponent {
  @Output() close = new EventEmitter<void>();

  private readonly i18n = inject(I18nService);
  readonly t = this.i18n.t;
  readonly env = environment;

  readonly LockIcon = Lock;
  readonly CheckIcon = Check;
  readonly XIcon = X;
  readonly SparklesIcon = Sparkles;
  readonly ZapIcon = Zap;
  readonly Building2Icon = Building2;
  readonly ArrowUpRightIcon = ArrowUpRight;

  readonly comparisonRows = [
    { feature: 'Web Repurposer Studio (Demo + BYOK)', free: 'Included', pro: 'Included + Custom Templates' },
    { feature: 'EN / FR / AR (Auto-RTL) Support', free: 'Included', pro: 'Included' },
    { feature: 'n8n AI Workflows', free: '3 Starter Workflows', pro: '15+ Production AI Agent Workflows' },
    { feature: 'Auto-Posting Webhooks (LinkedIn / X / Notion)', free: 'Manual Copy / Export', pro: '1-Click Webhook Auto-Publish' },
    { feature: 'Client White-Label License', free: 'Personal / MIT', pro: 'Agency Commercial Rights ($79)' }
  ];

  readonly lockedWorkflows = [
    {
      title: 'LinkedIn Auto-Publisher + Carousel Builder',
      desc: 'Generates hook variants, formats carousel slides, and publishes on schedule via webhook.',
      nodes: 14
    },
    {
      title: 'X Thread Scheduler & Engagement Loop',
      desc: 'Splits threads under 280 chars, auto-replies with CTA link after 30 mins.',
      nodes: 11
    },
    {
      title: 'Notion Content OS Two-Way Sync',
      desc: 'Turns approved Notion database items into 4 ready assets and writes back status.',
      nodes: 16
    },
    {
      title: 'YouTube Channel Monitor -> Full Pack',
      desc: 'Watches new uploads, pulls transcripts, and emails weekly ready-to-post drafts.',
      nodes: 13
    },
    {
      title: 'Podcast Audio -> Clips & Newsletter Agent',
      desc: 'Transcribes episodes, extracts 3 viral hooks, and drafts your Substack issue.',
      nodes: 18
    },
    {
      title: 'Multi-Client Agency Brand Router',
      desc: 'Routes webhook payloads by client ID to custom brand voice prompts and Slack approvals.',
      nodes: 15
    }
  ];
}
