import { Injectable } from '@angular/core';
import {
  AiProvider,
  AppLanguage,
  ByokConfig,
  RepurposedAssets,
  SamplePreset,
  TargetLength,
  TonePreset
} from '../models/creatorflow.models';

export const SAMPLE_PRESETS: SamplePreset[] = [
  {
    id: 'saas-launch',
    labelKey: 'sample1',
    badge: 'SaaS Story',
    content: {
      en: `Six months ago I was paying $140/month across four different AI writing and scheduling tools just to turn my weekly YouTube videos into social posts. Most of them locked my templates behind paywalls and still sounded robotic. So I spent two weekends building a lightweight, privacy-first workflow: 100% browser-based repurposing paired with 3 simple n8n automations. Result: I cut my weekly distribution time from 4 hours to 12 minutes, grew my LinkedIn impressions by 3.2x, and eliminated every recurring SaaS bill. The best tools don't rent you your own workflow—they give you the keys.`,
      fr: `Il y a six mois, je payais 140 $/mois répartis sur quatre outils d'écriture et de planification IA juste pour transformer mes vidéos YouTube hebdomadaires en posts sociaux. La plupart verrouillaient mes modèles et sonnaient encore trop robotiques. J'ai donc passé deux week-ends à construire un workflow léger et privé : un studio 100 % navigateur couplé à 3 automatisations n8n simples. Résultat : j'ai réduit mon temps de distribution de 4 heures à 12 minutes par semaine, multiplié mes impressions LinkedIn par 3,2 et supprimé tous mes abonnements SaaS.`,
      ar: `قبل ستة أشهر كنت أدفع 140 دولاراً شهرياً عبر أربع أدوات كتابة ونشر مختلفة لمجرد تحويل فيديوهاتي الأسبوعية على يوتيوب إلى منشورات اجتماعية. معظمها كان يقيّد القوالب ويبدو آلياً. لذلك خصصت عطلتين لبناء سير عمل خفيف يحافظ على الخصوصية: استوديو يعمل بالكامل داخل المتصفح مع 3 مسارات أتمتة في n8n. النتيجة: قلّصت وقت النشر الأسبوعي من 4 ساعات إلى 12 دقيقة، وضاعفت وصولي على لينكدإن 3.2 مرات مع إلغاء كل الاشتراكات الشهرية.`
    }
  },
  {
    id: 'ai-workflow',
    labelKey: 'sample2',
    badge: 'Transcript',
    content: {
      en: `Here is the exact 3-step content flywheel we use for every podcast episode. Step 1: Extract the core contrarian insight—the one thing your audience believes that is actually costing them time. Step 2: Turn that single insight into a 5-tweet thread with concrete numbers, a narrative LinkedIn post, and a 45-second vertical video hook. Step 3: Route the approved draft via webhook into Notion and schedule it automatically. Consistency isn't about working harder every morning; it's about building a system once that compounds every week.`,
      fr: `Voici le flywheel de contenu en 3 étapes que nous utilisons pour chaque épisode de podcast. Étape 1 : Extraire l'idée contre-intuitive centrale — ce que votre audience croit mais qui lui fait perdre du temps. Étape 2 : Transformer cette idée en un thread X de 5 tweets avec des chiffres concrets, un post LinkedIn narratif et un hook vidéo de 45 secondes. Étape 3 : Envoyer le brouillon validé via webhook vers Notion et planifier automatiquement. La régularité ne vient pas de l'effort quotidien, mais d'un système construit une seule fois.`,
      ar: `إليك نظام المحتوى من 3 خطوات الذي نستخدمه لكل حلقة بودكاست. الخطوة 1: استخراج الفكرة الجوهرية المخالفة للمألوف والتي يضيع فيها الجمهور وقته. الخطوة 2: تحويل هذه الفكرة الواحدة إلى سلسلة من 5 تغريدات بأرقام حقيقية، ومنشور لينكدإن قصصي، وخطاف فيديو قصير مدته 45 ثانية. الخطوة 3: إرسال المسودة المعتمدة عبر Webhook إلى Notion وجدولتها تلقائياً. الاستمرارية لا تعني العمل بجهد أكبر كل صباح، بل بناء نظام مرة واحدة يتضاعف أثره كل أسبوع.`
    }
  },
  {
    id: 'b2b-growth',
    labelKey: 'sample3',
    badge: 'B2B Memo',
    content: {
      en: `Most B2B teams have a distribution problem, not a creation problem. They spend 15 hours researching a flagship whitepaper or case study, publish it once on Tuesday, and wonder why pipeline didn't move. High-performing teams treat every flagship asset as a content tree: 1 deep-dive memo becomes 4 social angles, 1 founder POV email, and 2 short Loom/Reels breakdowns. When you repurpose systematically, your best ideas reach buyers on the exact channel they check before a buying decision.`,
      fr: `La plupart des équipes B2B ont un problème de distribution, pas de création. Elles passent 15 heures sur un livre blanc ou une étude de cas, le publient une seule fois le mardi, puis s'étonnent que le pipeline ne bouge pas. Les équipes performantes traitent chaque actif majeur comme un arbre de contenu : 1 mémo approfondi devient 4 angles sociaux, 1 email fondateur et 2 vidéos courtes. En recyclant systématiquement, vos meilleures idées atteignent vos acheteurs sur le canal qu'ils consultent avant d'acheter.`,
      ar: `معظم فرق B2B لديها مشكلة توزيع وليست مشكلة صناعة محتوى. يقضون 15 ساعة في إعداد دراسة حالة أو تقرير معمّق، ثم ينشرونه مرة واحدة ويتساءلون لماذا لم تتحرك المبيعات. الفرق الناجحة تتعامل مع كل مقال رئيسي كشجرة محتوى: تقرير واحد يتحول إلى 4 زوايا نشر اجتماعية، ورسالة بريدية للمؤسس، ومقطعي فيديو قصيرين. إعادة التدوير المنهجية توصل أفضل أفكارك للعملاء في القناة التي يتصفحونها قبل قرار الشراء.`
    }
  }
];

export const PROVIDER_MODELS: Record<AiProvider, string[]> = {
  openai: ['gpt-4o-mini', 'gpt-4o', 'gpt-4.1-mini'],
  gemini: ['gemini-2.5-flash', 'gemini-2.5-pro'],
  openrouter: ['openai/gpt-4o-mini', 'anthropic/claude-3.5-sonnet', 'google/gemini-2.5-flash']
};

@Injectable({ providedIn: 'root' })
export class RepurposeEngineService {
  async generateDemo(params: {
    sourceText: string;
    tone: TonePreset;
    language: AppLanguage;
    length: TargetLength;
    customVoice?: string;
  }): Promise<RepurposedAssets> {
    await new Promise((resolve) => setTimeout(resolve, 650));

    const clean = params.sourceText.replace(/\s+/g, ' ').trim();
    const sentences = this.splitSentences(clean);
    const lead = sentences[0] ?? clean.slice(0, 140);
    const second = sentences[1] ?? lead;
    const third = sentences[2] ?? sentences[sentences.length - 1] ?? lead;
    const keywords = this.extractKeywords(clean, 3);
    const tagLine = keywords.map((k) => `#${k.replace(/[^a-zA-Z0-9\u0600-\u06FF]/g, '')}`).join(' ');

    if (params.language === 'fr') {
      return this.buildFrenchDemo(lead, second, third, tagLine, params.tone, params.length, params.customVoice);
    }
    if (params.language === 'ar') {
      return this.buildArabicDemo(lead, second, third, tagLine, params.tone, params.length, params.customVoice);
    }
    return this.buildEnglishDemo(lead, second, third, tagLine, params.tone, params.length, params.customVoice);
  }

  async generateByok(params: {
    sourceText: string;
    tone: TonePreset;
    language: AppLanguage;
    length: TargetLength;
    customVoice?: string;
    config: ByokConfig;
  }): Promise<RepurposedAssets> {
    const { provider, apiKey, model } = params.config;
    if (!apiKey.trim()) {
      throw new Error('Missing API key');
    }

    const systemPrompt = `You are CreatorFlow Kit, an expert SaaS copywriter and content strategist.
Repurpose the user's input into 4 publish-ready assets in ${params.language.toUpperCase()} language.
Tone: ${params.tone}${params.customVoice ? ` (Custom voice note: ${params.customVoice})` : ''}.
Target length: ${params.length}.
Return ONLY valid JSON matching this exact schema (no markdown fences, no commentary):
{
  "linkedin": "string (formatted with hook, line breaks, 3 bullets, CTA)",
  "xThread": ["1/N ...", "2/N ...", "..."],
  "newsletter": {
    "subject": "string",
    "previewText": "string",
    "summary": "string",
    "bullets": ["string", "string", "string"],
    "cta": "string"
  },
  "videoScript": {
    "durationEstimate": "45s",
    "hook": "string",
    "visualCues": "string",
    "voiceover": "string"
  }
}
CRITICAL RULE: Every item in "xThread" MUST be 280 characters or fewer.`;

    const userPrompt = `Source content:\n${params.sourceText.trim()}`;

    let rawText = '';
    if (provider === 'gemini') {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey.trim())}`;
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: `${systemPrompt}\n\n${userPrompt}` }] }],
          generationConfig: { temperature: 0.7, responseMimeType: 'application/json' }
        })
      });
      if (!res.ok) {
        const errBody = await res.text();
        throw new Error(`Gemini API error (${res.status}): ${errBody.slice(0, 180)}`);
      }
      const data = (await res.json()) as {
        candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
      };
      rawText = data.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
    } else {
      const endpoint =
        provider === 'openrouter'
          ? 'https://openrouter.ai/api/v1/chat/completions'
          : 'https://api.openai.com/v1/chat/completions';

      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey.trim()}`
      };
      if (provider === 'openrouter') {
        headers['HTTP-Referer'] = window.location.origin;
        headers['X-Title'] = 'CreatorFlow Kit';
      }

      const res = await fetch(endpoint, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          model,
          temperature: 0.7,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt }
          ]
        })
      });
      if (!res.ok) {
        const errBody = await res.text();
        throw new Error(`${provider.toUpperCase()} API error (${res.status}): ${errBody.slice(0, 180)}`);
      }
      const data = (await res.json()) as {
        choices?: Array<{ message?: { content?: string } }>;
      };
      rawText = data.choices?.[0]?.message?.content ?? '';
    }

    return this.parseAssetsJson(rawText);
  }

  private parseAssetsJson(raw: string): RepurposedAssets {
    const cleaned = raw
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/```\s*$/i, '')
      .trim();
    const parsed = JSON.parse(cleaned) as Partial<RepurposedAssets>;
    const xThread = Array.isArray(parsed.xThread)
      ? parsed.xThread.map((t) => this.enforceTweetLimit(String(t)))
      : ['1/1 Check out this insight.'];

    return {
      linkedin: String(parsed.linkedin ?? ''),
      xThread,
      newsletter: {
        subject: String(parsed.newsletter?.subject ?? 'Weekly Insights'),
        previewText: String(parsed.newsletter?.previewText ?? ''),
        summary: String(parsed.newsletter?.summary ?? ''),
        bullets: Array.isArray(parsed.newsletter?.bullets)
          ? parsed.newsletter.bullets.map(String)
          : [],
        cta: String(parsed.newsletter?.cta ?? '')
      },
      videoScript: {
        durationEstimate: String(parsed.videoScript?.durationEstimate ?? '45s'),
        hook: String(parsed.videoScript?.hook ?? ''),
        visualCues: String(parsed.videoScript?.visualCues ?? ''),
        voiceover: String(parsed.videoScript?.voiceover ?? '')
      }
    };
  }

  private enforceTweetLimit(tweet: string): string {
    const trimmed = tweet.trim();
    return trimmed.length <= 280 ? trimmed : `${trimmed.slice(0, 277)}...`;
  }

  private splitSentences(text: string): string[] {
    return text
      .split(/(?<=[.!?؟])\s+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 12);
  }

  private extractKeywords(text: string, count: number): string[] {
    const stop = new Set([
      'that', 'this', 'with', 'from', 'your', 'have', 'they', 'their', 'about', 'just',
      'into', 'more', 'most', 'only', 'when', 'what', 'were', 'been', 'will', 'pour',
      'dans', 'avec', 'plus', 'nous', 'vous', 'cette', 'sont', 'mais'
    ]);
    const freq = new Map<string, number>();
    for (const word of text.toLowerCase().split(/\s+/)) {
      const clean = word.replace(/[^a-z0-9\u0600-\u06FF]/gi, '');
      if (clean.length < 4 || stop.has(clean)) continue;
      freq.set(clean, (freq.get(clean) ?? 0) + 1);
    }
    const sorted = [...freq.entries()].sort((a, b) => b[1] - a[1]).slice(0, count).map((e) => e[0]);
    return sorted.length ? sorted : ['CreatorFlow', 'ContentOps', 'Automation'];
  }

  private buildEnglishDemo(
    lead: string,
    second: string,
    third: string,
    tags: string,
    tone: TonePreset,
    length: TargetLength,
    customVoice?: string
  ): RepurposedAssets {
    const hookMap: Record<TonePreset, string> = {
      founder: 'I stopped renting my workflow and rebuilt it from scratch.',
      b2b: 'Most teams blame content creation when the real bottleneck is distribution.',
      educational: 'A 3-part breakdown that saves 3+ hours every single week:',
      viral: 'Unpopular opinion: You do not need 5 AI subscriptions to ship daily.'
    };
    const voiceBadge = customVoice ? `\n[Voice: ${customVoice}]` : '';
    const extraLine =
      length === 'deep'
        ? `\n\nDeep-dive context: ${third}\nWhen you compound one flagship idea across 4 native formats, your reach multiplies without extra hours.`
        : '';

    const linkedin = `${hookMap[tone]}${voiceBadge}

${lead}

Here is what actually moved the needle:
• ${second}
• ${third}
• Consistent native formatting beats generic copy-paste every time.${extraLine}

What part of your content workflow takes the longest right now?

${tags}`;

    const rawTweets = [
      `1/4 ${hookMap[tone]} 🧵\n\n${lead}`,
      `2/4 The real shift:\n\n${second}`,
      `3/4 Why it compounds:\n\n${third}`,
      `4/4 Ship 1 core idea -> 4 native assets in 10 seconds.\n\nBookmark this & try turning your last post into a full distribution pack. ${tags}`
    ];

    return {
      linkedin,
      xThread: rawTweets.map((t) => this.enforceTweetLimit(t)),
      newsletter: {
        subject: tone === 'viral' ? 'Stop paying for 5 content tools (do this instead)' : 'How 1 core idea becomes 4 weekly assets',
        previewText: lead.slice(0, 95),
        summary: `${lead} ${second}`,
        bullets: [
          lead,
          second,
          third
        ],
        cta: 'Reply to this email with your biggest distribution bottleneck—I read every response.'
      },
      videoScript: {
        durationEstimate: length === 'concise' ? '30s' : length === 'deep' ? '60s' : '45s',
        hook: hookMap[tone],
        visualCues: `[0:00-0:04] Tight selfie shot, bold captions on screen.\n[0:04-0:20] Screen recording showing 1 source doc splitting into 4 tabs.\n[0:20-0:45] B-roll of clean dashboard + final CTA overlay.`,
        voiceover: `"${hookMap[tone]} ${lead} Instead of rewriting from scratch, extract the core insight once: ${second} Then ship it natively across LinkedIn, X, and your newsletter in under 10 seconds."`
      }
    };
  }

  private buildFrenchDemo(
    lead: string,
    second: string,
    third: string,
    tags: string,
    tone: TonePreset,
    length: TargetLength,
    customVoice?: string
  ): RepurposedAssets {
    const hookMap: Record<TonePreset, string> = {
      founder: 'J’ai arrêté de louer mon workflow et je l’ai simplifié à l’essentiel.',
      b2b: 'La plupart des équipes B2B n’ont pas un problème de création, mais de distribution.',
      educational: 'Voici la méthode en 3 points pour gagner 3h par semaine :',
      viral: 'Opinion impopulaire : vous n’avez pas besoin de 5 abonnements IA pour publier.'
    };
    const voiceBadge = customVoice ? `\n[Voix : ${customVoice}]` : '';
    const extraLine =
      length === 'deep'
        ? `\n\nAnalyse détaillée : ${third}\nUn seul actif bien structuré suffit pour alimenter toute votre semaine.`
        : '';

    const linkedin = `${hookMap[tone]}${voiceBadge}

${lead}

Ce qui a vraiment fait la différence :
• ${second}
• ${third}
• Un format natif par plateforme bat toujours le copier-coller générique.${extraLine}

Quelle étape vous prend le plus de temps aujourd’hui ?

${tags}`;

    const rawTweets = [
      `1/4 ${hookMap[tone]} 🧵\n\n${lead}`,
      `2/4 Le déclic concret :\n\n${second}`,
      `3/4 L’effet cumulé :\n\n${third}`,
      `4/4 1 idée source -> 4 formats natifs en 10 secondes.\n\nEnregistrez ce thread pour votre prochaine publication. ${tags}`
    ];

    return {
      linkedin,
      xThread: rawTweets.map((t) => this.enforceTweetLimit(t)),
      newsletter: {
        subject: '1 idée source = 4 contenus prêts à publier',
        previewText: lead.slice(0, 95),
        summary: `${lead} ${second}`,
        bullets: [lead, second, third],
        cta: 'Répondez à cet email avec votre plus gros frein de publication.'
      },
      videoScript: {
        durationEstimate: length === 'concise' ? '30s' : length === 'deep' ? '60s' : '45s',
        hook: hookMap[tone],
        visualCues: `[0:00-0:04] Plan face caméra dynamique avec sous-titres.\n[0:04-0:20] Capture d’écran du texte source transformé en 4 onglets.\n[0:20-0:45] Zoom sur le résultat final + appel à l’action.`,
        voiceover: `"${hookMap[tone]} ${lead} Au lieu de tout réécrire, partez d’une seule idée forte : ${second} Et déployez-la partout en 10 secondes."`
      }
    };
  }

  private buildArabicDemo(
    lead: string,
    second: string,
    third: string,
    tags: string,
    tone: TonePreset,
    length: TargetLength,
    customVoice?: string
  ): RepurposedAssets {
    const hookMap: Record<TonePreset, string> = {
      founder: 'توقفت عن دفع اشتراكات متكررة وبنيت نظام نشر خاص بي.',
      b2b: 'معظم الفرق تعاني من مشكلة توزيع المحتوى وليس صناعته.',
      educational: 'إليك خلاصة عملية من 3 خطوات توفر عليك 3 ساعات أسبوعياً:',
      viral: 'حقيقة غير شائعة: لا تحتاج إلى 5 أدوات ذكاء اصطناعي مدفوعة لتنشر يومياً.'
    };
    const voiceBadge = customVoice ? `\n[نبرة مخصصة: ${customVoice}]` : '';
    const extraLine =
      length === 'deep'
        ? `\n\nتفصيل إضافي: ${third}\nتحويل فكرة واحدة إلى 4 صيغ أصلية يضاعف وصولك بدون مجهود مضاعف.`
        : '';

    const linkedin = `${hookMap[tone]}${voiceBadge}

${lead}

ما الذي أحدث الفرق الحقيقي؟
• ${second}
• ${third}
• صياغة المحتوى بما يناسب كل منصة تتفوق دائماً على النسخ العشوائي.${extraLine}

ما أكثر خطوة تستنزف وقتك في نشر المحتوى حالياً؟

${tags}`;

    const rawTweets = [
      `1/4 ${hookMap[tone]} 🧵\n\n${lead}`,
      `2/4 التحول الأهم:\n\n${second}`,
      `3/4 لماذا تتضاعف النتائج:\n\n${third}`,
      `4/4 فكرة واحدة -> 4 أصول جاهزة للنشر في 10 ثوانٍ.\n\nاحفظ هذه السلسلة لمنشورك القادم. ${tags}`
    ];

    return {
      linkedin,
      xThread: rawTweets.map((t) => this.enforceTweetLimit(t)),
      newsletter: {
        subject: 'كيف تتحول فكرة واحدة إلى 4 أصول أسبوعية',
        previewText: lead.slice(0, 95),
        summary: `${lead} ${second}`,
        bullets: [lead, second, third],
        cta: 'أجب على هذه الرسالة وأخبرني بأكبر تحدٍ يواجهك في النشر.'
      },
      videoScript: {
        durationEstimate: length === 'concise' ? '30s' : length === 'deep' ? '60s' : '45s',
        hook: hookMap[tone],
        visualCues: `[0:00-0:04] لقطة قريبة مع نص عريض جاذب للانتباه.\n[0:04-0:20] تسجيل شاشة يظهر تقسيم المقال إلى 4 تبويبات.\n[0:20-0:45] استعراض النتيجة النهائية مع دعوة للتفاعل.`,
        voiceover: `"${hookMap[tone]} ${lead} بدلاً من إعادة الكتابة من الصفر، استخرج الفكرة الأساسية مرة واحدة: ${second} وانشرها على كل القنوات في أقل من 10 ثوانٍ."`
      }
    };
  }
}
