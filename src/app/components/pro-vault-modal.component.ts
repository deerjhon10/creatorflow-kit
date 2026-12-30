import { Component, EventEmitter, Output, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  LucideAngularModule,
  Lock,
  Check,
  X,
  Sparkles,
  Zap,
  Building2,
  ArrowUpRight,
  ArrowLeft,
  Send,
  Mail,
  Copy,
  CheckCircle2,
  AlertCircle
} from 'lucide-angular';
import { environment } from '../../environments/environment';
import { I18nService } from '../services/i18n.service';

type PlanId = 'personal' | 'agency';

@Component({
  selector: 'app-pro-vault-modal',
  standalone: true,
  imports: [FormsModule, LucideAngularModule],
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
              {{ showOrderForm() ? t().pro.orderForm.title : t().pro.title }}
            </h2>
            <p class="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400 max-w-2xl">
              {{ showOrderForm() ? t().pro.orderForm.subtitle : t().pro.subtitle }}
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
          @if (!showOrderForm()) {
            <!-- Cover Preview Banner -->
            <div class="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-950">
              <img
                src="creatorflow-cover.jpg"
                alt="CreatorFlow Pro Vault Preview"
                class="w-full h-44 sm:h-52 object-cover"
              />
            </div>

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

                @if (env.proCheckoutUrl) {
                  <a
                    [href]="env.proCheckoutUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 px-4 py-2.5 text-sm font-semibold text-white transition-colors"
                  >
                    {{ t().pro.buyPersonal }}
                    <lucide-icon [img]="ArrowUpRightIcon" class="w-4 h-4"></lucide-icon>
                  </a>
                } @else {
                  <button
                    type="button"
                    (click)="openOrderForm('personal')"
                    class="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 px-4 py-2.5 text-sm font-semibold text-white transition-colors"
                  >
                    {{ t().pro.buyPersonal }}
                    <lucide-icon [img]="ArrowUpRightIcon" class="w-4 h-4"></lucide-icon>
                  </button>
                }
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

                @if (env.agencyCheckoutUrl || env.proCheckoutUrl) {
                  <a
                    [href]="env.agencyCheckoutUrl || env.proCheckoutUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="mt-5 inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 px-4 py-2.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100 transition-colors"
                  >
                    {{ t().pro.buyAgency }}
                    <lucide-icon [img]="ArrowUpRightIcon" class="w-4 h-4"></lucide-icon>
                  </a>
                } @else {
                  <button
                    type="button"
                    (click)="openOrderForm('agency')"
                    class="mt-5 inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 px-4 py-2.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100 transition-colors"
                  >
                    {{ t().pro.buyAgency }}
                    <lucide-icon [img]="ArrowUpRightIcon" class="w-4 h-4"></lucide-icon>
                  </button>
                }
              </div>
            </div>

            <!-- Custom Setup / Support Fallback -->
            <div class="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-950/50 px-4 py-3 text-xs text-zinc-600 dark:text-zinc-400">
              <span>
                Need custom n8n setup, invoice, or direct support?
                <a [href]="'mailto:' + env.salesEmail" class="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline ms-1">{{ env.salesEmail }}</a>
              </span>
              <button
                type="button"
                (click)="openOrderForm('agency')"
                class="font-semibold text-zinc-800 dark:text-zinc-200 hover:text-indigo-500 underline"
              >
                {{ t().pro.orderForm.title }}
              </button>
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
          } @else {
            <!-- Order Request & Early Access Form -->
            <div class="max-w-xl mx-auto space-y-5">
              <button
                type="button"
                (click)="backToPlans()"
                class="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
              >
                <lucide-icon [img]="ArrowLeftIcon" class="w-3.5 h-3.5"></lucide-icon>
                {{ t().pro.orderForm.backBtn }}
              </button>

              @if (orderSubmitted()) {
                <div class="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6 space-y-4">
                  <div class="flex items-start gap-3">
                    <lucide-icon [img]="CheckCircle2Icon" class="w-6 h-6 text-emerald-500 shrink-0 mt-0.5"></lucide-icon>
                    <div>
                      <h3 class="text-base font-bold text-zinc-900 dark:text-zinc-50">
                        {{ t().pro.orderForm.successTitle }}
                      </h3>
                      <p class="mt-1 text-sm text-zinc-700 dark:text-zinc-300">
                        {{ t().pro.orderForm.successBody }}
                        <span class="font-semibold text-indigo-600 dark:text-indigo-300">{{ selectedPlanLabel() }}</span>.
                      </p>
                    </div>
                  </div>

                  <div class="pt-3 border-t border-emerald-500/20 space-y-2.5">
                    <p class="text-xs text-zinc-600 dark:text-zinc-400">
                      {{ t().pro.orderForm.fallbackHint }}
                    </p>
                    <div class="flex flex-wrap items-center gap-2">
                      <a
                        [href]="mailtoHref()"
                        class="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 px-3.5 py-2 text-xs font-semibold hover:opacity-90"
                      >
                        <lucide-icon [img]="MailIcon" class="w-3.5 h-3.5"></lucide-icon>
                        {{ t().pro.orderForm.mailtoBtn }}
                      </a>
                      <button
                        type="button"
                        (click)="copySalesEmail()"
                        class="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3.5 py-2 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-700"
                      >
                        <lucide-icon [img]="emailCopied() ? CheckIcon : CopyIcon" class="w-3.5 h-3.5"></lucide-icon>
                        {{ emailCopied() ? t().pro.orderForm.emailCopied : env.salesEmail }}
                      </button>
                    </div>
                  </div>
                </div>
              } @else {
                <form (ngSubmit)="submitOrderRequest()" class="space-y-4">
                  <div>
                    <label class="block text-xs font-semibold text-zinc-600 dark:text-zinc-400 mb-1.5">
                      {{ t().pro.orderForm.planLabel }}
                    </label>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        (click)="selectedPlan.set('personal')"
                        [class]="
                          selectedPlan() === 'personal'
                            ? 'rounded-xl border border-indigo-500 bg-indigo-500/10 px-3.5 py-2.5 text-xs font-semibold text-indigo-600 dark:text-indigo-300 text-start'
                            : 'rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 px-3.5 py-2.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 text-start'
                        "
                      >
                        {{ t().pro.orderForm.planPersonal }}
                      </button>
                      <button
                        type="button"
                        (click)="selectedPlan.set('agency')"
                        [class]="
                          selectedPlan() === 'agency'
                            ? 'rounded-xl border border-indigo-500 bg-indigo-500/10 px-3.5 py-2.5 text-xs font-semibold text-indigo-600 dark:text-indigo-300 text-start'
                            : 'rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 px-3.5 py-2.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 text-start'
                        "
                      >
                        {{ t().pro.orderForm.planAgency }}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label class="block text-xs font-semibold text-zinc-600 dark:text-zinc-400 mb-1">
                      {{ t().pro.orderForm.fullNameLabel }}
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      [ngModel]="buyerName()"
                      (ngModelChange)="buyerName.set($event)"
                      [placeholder]="t().pro.orderForm.fullNamePlaceholder"
                      required
                      class="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                    />
                  </div>

                  <div>
                    <label class="block text-xs font-semibold text-zinc-600 dark:text-zinc-400 mb-1">
                      {{ t().pro.orderForm.emailLabel }}
                    </label>
                    <input
                      type="email"
                      name="email"
                      [ngModel]="buyerEmail()"
                      (ngModelChange)="buyerEmail.set($event)"
                      [placeholder]="t().pro.orderForm.emailPlaceholder"
                      required
                      class="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                    />
                  </div>

                  <div>
                    <label class="block text-xs font-semibold text-zinc-600 dark:text-zinc-400 mb-1">
                      {{ t().pro.orderForm.noteLabel }}
                    </label>
                    <textarea
                      name="note"
                      rows="3"
                      [ngModel]="buyerNote()"
                      (ngModelChange)="buyerNote.set($event)"
                      [placeholder]="t().pro.orderForm.notePlaceholder"
                      class="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-3.5 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                    ></textarea>
                  </div>

                  @if (formError()) {
                    <div class="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-600 dark:text-rose-300 space-y-2">
                      <div class="flex items-start gap-2">
                        <lucide-icon [img]="AlertCircleIcon" class="w-4 h-4 shrink-0 mt-0.5"></lucide-icon>
                        <span>{{ formError() }}</span>
                      </div>
                      <div class="flex flex-wrap items-center gap-2 pt-1">
                        <a
                          [href]="mailtoHref()"
                          class="inline-flex items-center gap-1.5 rounded-lg bg-rose-600 text-white px-3 py-1.5 text-xs font-semibold hover:bg-rose-500"
                        >
                          <lucide-icon [img]="MailIcon" class="w-3.5 h-3.5"></lucide-icon>
                          {{ t().pro.orderForm.mailtoBtn }}
                        </a>
                        <button
                          type="button"
                          (click)="copySalesEmail()"
                          class="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/30 px-3 py-1.5 text-xs font-medium"
                        >
                          <lucide-icon [img]="CopyIcon" class="w-3.5 h-3.5"></lucide-icon>
                          {{ emailCopied() ? t().pro.orderForm.emailCopied : env.salesEmail }}
                        </button>
                      </div>
                    </div>
                  }

                  <button
                    type="submit"
                    [disabled]="isSubmitting()"
                    class="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 px-4 py-3 text-sm font-semibold text-white transition-colors"
                  >
                    <lucide-icon [img]="SendIcon" class="w-4 h-4"></lucide-icon>
                    {{ isSubmitting() ? t().pro.orderForm.submittingBtn : t().pro.orderForm.submitBtn }}
                  </button>
                </form>
              }
            </div>
          }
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

  readonly showOrderForm = signal(false);
  readonly selectedPlan = signal<PlanId>('personal');
  readonly buyerName = signal('');
  readonly buyerEmail = signal('');
  readonly buyerNote = signal('');
  readonly isSubmitting = signal(false);
  readonly orderSubmitted = signal(false);
  readonly formError = signal('');
  readonly emailCopied = signal(false);

  readonly selectedPlanLabel = computed(() =>
    this.selectedPlan() === 'agency' ? 'Agency White-Label — $79' : 'Personal — $29'
  );

  readonly mailtoHref = computed(() => {
    const subject = encodeURIComponent(`CreatorFlow Pro Vault Order: ${this.selectedPlanLabel()}`);
    const body = encodeURIComponent(
      `Name: ${this.buyerName().trim()}\nEmail: ${this.buyerEmail().trim()}\nPlan: ${this.selectedPlanLabel()}\nNote: ${this.buyerNote().trim() || 'N/A'}`
    );
    return `mailto:${this.env.salesEmail}?subject=${subject}&body=${body}`;
  });

  readonly LockIcon = Lock;
  readonly CheckIcon = Check;
  readonly XIcon = X;
  readonly SparklesIcon = Sparkles;
  readonly ZapIcon = Zap;
  readonly Building2Icon = Building2;
  readonly ArrowUpRightIcon = ArrowUpRight;
  readonly ArrowLeftIcon = ArrowLeft;
  readonly SendIcon = Send;
  readonly MailIcon = Mail;
  readonly CopyIcon = Copy;
  readonly CheckCircle2Icon = CheckCircle2;
  readonly AlertCircleIcon = AlertCircle;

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

  openOrderForm(plan: PlanId): void {
    this.selectedPlan.set(plan);
    this.orderSubmitted.set(false);
    this.formError.set('');
    this.showOrderForm.set(true);
  }

  backToPlans(): void {
    this.showOrderForm.set(false);
    this.formError.set('');
  }

  async submitOrderRequest(): Promise<void> {
    this.formError.set('');
    const name = this.buyerName().trim();
    const email = this.buyerEmail().trim();

    if (!name || !email) {
      this.formError.set(this.t().pro.orderForm.requiredError);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      this.formError.set(this.t().pro.orderForm.invalidEmailError);
      return;
    }

    this.isSubmitting.set(true);
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(this.env.salesEmail)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          _subject: `CreatorFlow Pro Vault Order: ${this.selectedPlanLabel()}`,
          _template: 'table',
          name,
          email,
          plan: this.selectedPlanLabel(),
          note: this.buyerNote().trim() || 'None'
        })
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      this.orderSubmitted.set(true);
    } catch {
      this.formError.set(this.t().pro.orderForm.fallbackHint);
    } finally {
      this.isSubmitting.set(false);
    }
  }

  async copySalesEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.env.salesEmail);
      this.emailCopied.set(true);
      setTimeout(() => this.emailCopied.set(false), 2000);
    } catch {
      // Clipboard blocked in restricted contexts
    }
  }
}
