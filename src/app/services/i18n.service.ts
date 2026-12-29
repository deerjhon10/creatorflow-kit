import { Injectable, computed, inject } from '@angular/core';
import { AppLanguage } from '../models/creatorflow.models';
import { StorageService } from './storage.service';

export interface UiDictionary {
  nav: {
    workspace: string;
    proVault: string;
    history: string;
    github: string;
    getPro: string;
  };
  hero: {
    badge: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    bullet1: string;
    bullet2: string;
    bullet3: string;
    ctaDemo: string;
    ctaPro: string;
    privacyNote: string;
  };
  workspace: {
    inputTitle: string;
    inputPlaceholder: string;
    samplesLabel: string;
    sample1: string;
    sample2: string;
    sample3: string;
    words: string;
    chars: string;
    clear: string;
    controlsTitle: string;
    toneLabel: string;
    tones: {
      founder: string;
      b2b: string;
      educational: string;
      viral: string;
    };
    customVoicePlaceholder: string;
    saveVoice: string;
    outputLangLabel: string;
    lengthLabel: string;
    lengths: {
      concise: string;
      standard: string;
      deep: string;
    };
    engineLabel: string;
    demoMode: string;
    byokMode: string;
    providerLabel: string;
    apiKeyLabel: string;
    apiKeyPlaceholder: string;
    apiKeyHint: string;
    modelLabel: string;
    generateBtn: string;
    generatingBtn: string;
    emptyInputError: string;
    missingKeyError: string;
  };
  studio: {
    title: string;
    subtitle: string;
    tabs: {
      linkedin: string;
      x_thread: string;
      newsletter: string;
      video_script: string;
    };
    copy: string;
    copied: string;
    exportMd: string;
    exportJson: string;
    saveHistory: string;
    saved: string;
    inlineEditHint: string;
    tweetCounter: string;
    subjectLabel: string;
    previewLabel: string;
    summaryLabel: string;
    bulletsLabel: string;
    ctaLabel: string;
    hookLabel: string;
    visualCuesLabel: string;
    voiceoverLabel: string;
    emptyStateTitle: string;
    emptyStateBody: string;
  };
  history: {
    title: string;
    searchPlaceholder: string;
    empty: string;
    load: string;
    delete: string;
    clearAll: string;
  };
  pro: {
    badge: string;
    title: string;
    subtitle: string;
    personalTier: string;
    personalPrice: string;
    personalDesc: string;
    agencyTier: string;
    agencyPrice: string;
    agencyDesc: string;
    oneTime: string;
    buyPersonal: string;
    buyAgency: string;
    comparisonTitle: string;
    featureCol: string;
    freeCol: string;
    proCol: string;
    workflowsTitle: string;
    lockedBadge: string;
    close: string;
    orderForm: {
      title: string;
      subtitle: string;
      fullNameLabel: string;
      fullNamePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      planLabel: string;
      planPersonal: string;
      planAgency: string;
      noteLabel: string;
      notePlaceholder: string;
      submitBtn: string;
      submittingBtn: string;
      backBtn: string;
      requiredError: string;
      invalidEmailError: string;
      successTitle: string;
      successBody: string;
      fallbackHint: string;
      mailtoBtn: string;
      copyEmailBtn: string;
      emailCopied: string;
    };
  };
}

const DICTIONARIES: Record<AppLanguage, UiDictionary> = {
  en: {
    nav: {
      workspace: 'Studio',
      proVault: 'Pro Vault',
      history: 'History',
      github: 'GitHub',
      getPro: 'Get Pro Vault'
    },
    hero: {
      badge: 'Zero-Cost SaaS Alternative • Demo + BYOK + n8n',
      title: 'Turn 1 piece of content into ',
      titleHighlight: '4 publish-ready assets in 10s',
      subtitle: 'Paste a blog post, founder memo, or YouTube transcript. Generate high-converting LinkedIn posts, X threads, newsletter digests, and short video scripts—100% in your browser with zero recurring fees.',
      bullet1: 'Zero Recurring Fees (MIT + BYOK)',
      bullet2: '100% Browser-Side Privacy',
      bullet3: 'EN / FR / AR (Auto-RTL) Ready',
      ctaDemo: 'Try Demo Now',
      ctaPro: 'Unlock Pro Vault ($29)',
      privacyNote: 'API keys & history stay in your browser localStorage.'
    },
    workspace: {
      inputTitle: 'Source Content',
      inputPlaceholder: 'Paste your article, newsletter draft, podcast notes, or YouTube transcript here...',
      samplesLabel: 'Instant Samples:',
      sample1: 'Indie SaaS Launch',
      sample2: 'AI Workflow Transcript',
      sample3: 'B2B Growth Memo',
      words: 'words',
      chars: 'chars',
      clear: 'Clear',
      controlsTitle: 'Repurpose Controls',
      toneLabel: 'Brand Voice / Tone',
      tones: {
        founder: 'Founder / Indie Hacker',
        b2b: 'B2B Authority',
        educational: 'Educational Thread',
        viral: 'Viral Hook'
      },
      customVoicePlaceholder: 'Add custom voice preset...',
      saveVoice: 'Save',
      outputLangLabel: 'Output Language',
      lengthLabel: 'Target Length',
      lengths: {
        concise: 'Concise',
        standard: 'Standard',
        deep: 'Deep Dive'
      },
      engineLabel: 'Generation Engine',
      demoMode: 'Demo Mode (Free)',
      byokMode: 'BYOK AI Mode',
      providerLabel: 'AI Provider',
      apiKeyLabel: 'API Key (Stored Locally)',
      apiKeyPlaceholder: 'sk-... or AIza...',
      apiKeyHint: 'Never sent to our servers. Calls provider directly from your browser.',
      modelLabel: 'Model',
      generateBtn: 'Generate 4 Assets',
      generatingBtn: 'Repurposing...',
      emptyInputError: 'Please paste some content or pick a sample preset first.',
      missingKeyError: 'Please enter your API key for BYOK mode, or switch to Demo Mode.'
    },
    studio: {
      title: 'Output Studio',
      subtitle: 'Edit inline, copy with one click, or export your entire content pack.',
      tabs: {
        linkedin: 'LinkedIn Post',
        x_thread: 'X / Twitter Thread',
        newsletter: 'Newsletter Digest',
        video_script: 'Short Video Script'
      },
      copy: 'Copy',
      copied: 'Copied!',
      exportMd: 'Export .md',
      exportJson: 'Export .json',
      saveHistory: 'Save',
      saved: 'Saved to History',
      inlineEditHint: 'All fields are editable inline',
      tweetCounter: '280 max',
      subjectLabel: 'Subject Line',
      previewLabel: 'Preview Text',
      summaryLabel: 'Executive Summary',
      bulletsLabel: 'Key Takeaways',
      ctaLabel: 'Call to Action',
      hookLabel: '0–3s Scroll-Stopper Hook',
      visualCuesLabel: 'Visual & B-Roll Cues',
      voiceoverLabel: 'Voiceover Script (30–60s)',
      emptyStateTitle: 'Ready to repurpose',
      emptyStateBody: 'Pick a sample or paste your content on the left, then click Generate 4 Assets.'
    },
    history: {
      title: 'Saved History',
      searchPlaceholder: 'Search past generations...',
      empty: 'No saved generations yet. Generate assets to store them locally.',
      load: 'Load',
      delete: 'Delete',
      clearAll: 'Clear All'
    },
    pro: {
      badge: 'CreatorFlow Pro Vault',
      title: 'Automate Distribution While You Sleep',
      subtitle: 'Upgrade from manual copy-pasting to 15+ production n8n AI agent workflows, auto-posting webhooks, and white-label agency rights.',
      personalTier: 'Pro Vault — Personal',
      personalPrice: '$29',
      personalDesc: 'For solo creators, founders & indie hackers',
      agencyTier: 'Agency White-Label',
      agencyPrice: '$79',
      agencyDesc: 'Unlimited client workspaces & commercial resale rights',
      oneTime: 'one-time',
      buyPersonal: 'Get Personal Vault',
      buyAgency: 'Get Agency License',
      comparisonTitle: 'Free Starter vs. Pro Vault',
      featureCol: 'Capability',
      freeCol: 'Free Starter (MIT)',
      proCol: 'Pro Vault ($29)',
      workflowsTitle: 'Included in the Pro Vault (Locked Preview)',
      lockedBadge: 'Pro Workflow',
      close: 'Back to Studio',
      orderForm: {
        title: 'Request Pro Vault Access',
        subtitle: 'Instant manual delivery & early-access invoice sent straight to your inbox.',
        fullNameLabel: 'Full Name *',
        fullNamePlaceholder: 'Alex Rivera',
        emailLabel: 'Email Address *',
        emailPlaceholder: 'you@company.com',
        planLabel: 'Selected Plan',
        planPersonal: 'Personal — $29 (one-time)',
        planAgency: 'Agency White-Label — $79 (one-time)',
        noteLabel: 'Optional Note / Company',
        notePlaceholder: 'e.g. Need custom n8n setup or client workspace...',
        submitBtn: 'Send Order Request',
        submittingBtn: 'Sending Request...',
        backBtn: 'Back to Plans',
        requiredError: 'Please enter both your full name and email address.',
        invalidEmailError: 'Please enter a valid email address.',
        successTitle: 'Order Request Received!',
        successBody: 'We received your request for',
        fallbackHint: 'Need immediate assistance? Email us directly or use the mailto link below:',
        mailtoBtn: 'Open Email App',
        copyEmailBtn: 'Copy Email',
        emailCopied: 'Copied!'
      }
    }
  },
  fr: {
    nav: {
      workspace: 'Studio',
      proVault: 'Coffre Pro',
      history: 'Historique',
      github: 'GitHub',
      getPro: 'Passer à Pro'
    },
    hero: {
      badge: 'Alternative SaaS Zéro Coût • Démo + BYOK + n8n',
      title: 'Transformez 1 contenu en ',
      titleHighlight: '4 formats prêts à publier en 10s',
      subtitle: 'Collez un article, une note fondateur ou une transcription YouTube. Générez des posts LinkedIn, threads X, newsletters et scripts vidéo — 100% dans votre navigateur sans abonnement.',
      bullet1: 'Zéro Abonnement (MIT + BYOK)',
      bullet2: 'Confidentialité 100% Locale',
      bullet3: 'Support EN / FR / AR (RTL Auto)',
      ctaDemo: 'Tester la Démo',
      ctaPro: 'Débloquer Coffre Pro (29$)',
      privacyNote: 'Vos clés API et votre historique restent dans votre navigateur.'
    },
    workspace: {
      inputTitle: 'Contenu Source',
      inputPlaceholder: 'Collez votre article, brouillon de newsletter ou transcription YouTube ici...',
      samplesLabel: 'Exemples rapides :',
      sample1: 'Lancement SaaS',
      sample2: 'Script Workflow IA',
      sample3: 'Mémo Croissance B2B',
      words: 'mots',
      chars: 'caractères',
      clear: 'Effacer',
      controlsTitle: 'Paramètres de Création',
      toneLabel: 'Voix de Marque / Ton',
      tones: {
        founder: 'Fondateur / Indie Hacker',
        b2b: 'Autorité B2B',
        educational: 'Thread Éducatif',
        viral: 'Accroche Virale'
      },
      customVoicePlaceholder: 'Ajouter une voix personnalisée...',
      saveVoice: 'Enregistrer',
      outputLangLabel: 'Langue de Sortie',
      lengthLabel: 'Longueur Cible',
      lengths: {
        concise: 'Concis',
        standard: 'Standard',
        deep: 'Approfondi'
      },
      engineLabel: 'Moteur de Génération',
      demoMode: 'Mode Démo (Gratuit)',
      byokMode: 'Mode BYOK IA',
      providerLabel: 'Fournisseur IA',
      apiKeyLabel: 'Clé API (Stockée Localement)',
      apiKeyPlaceholder: 'sk-... ou AIza...',
      apiKeyHint: 'Jamais envoyée à nos serveurs. Appel direct depuis votre navigateur.',
      modelLabel: 'Modèle',
      generateBtn: 'Générer les 4 Formats',
      generatingBtn: 'Génération en cours...',
      emptyInputError: 'Veuillez coller un texte ou choisir un exemple.',
      missingKeyError: 'Veuillez saisir votre clé API pour le mode BYOK ou utiliser le Mode Démo.'
    },
    studio: {
      title: 'Studio de Sortie',
      subtitle: 'Modifiez en ligne, copiez en un clic ou exportez tout le pack.',
      tabs: {
        linkedin: 'Post LinkedIn',
        x_thread: 'Thread X / Twitter',
        newsletter: 'Digest Newsletter',
        video_script: 'Script Vidéo Courte'
      },
      copy: 'Copier',
      copied: 'Copié !',
      exportMd: 'Export .md',
      exportJson: 'Export .json',
      saveHistory: 'Sauver',
      saved: 'Sauvegardé',
      inlineEditHint: 'Tous les champs sont modifiables',
      tweetCounter: '280 max',
      subjectLabel: 'Objet de l’email',
      previewLabel: 'Texte d’aperçu',
      summaryLabel: 'Résumé Exécutif',
      bulletsLabel: 'Points Clés',
      ctaLabel: 'Appel à l’Action',
      hookLabel: 'Accroche 0–3s',
      visualCuesLabel: 'Indications Visuelles',
      voiceoverLabel: 'Voix Off (30–60s)',
      emptyStateTitle: 'Prêt à recycler votre contenu',
      emptyStateBody: 'Choisissez un exemple ou collez votre texte à gauche, puis cliquez sur Générer.'
    },
    history: {
      title: 'Historique Local',
      searchPlaceholder: 'Rechercher dans l’historique...',
      empty: 'Aucune génération sauvegardée pour le moment.',
      load: 'Charger',
      delete: 'Supprimer',
      clearAll: 'Tout effacer'
    },
    pro: {
      badge: 'CreatorFlow Coffre Pro',
      title: 'Automatisez Votre Distribution 24/7',
      subtitle: 'Passez du copier-coller manuel à 15+ workflows n8n IA avancés, webhooks d’auto-publication et licence Agence.',
      personalTier: 'Coffre Pro — Personnel',
      personalPrice: '29 $',
      personalDesc: 'Pour créateurs solo, fondateurs & indépendants',
      agencyTier: 'Licence Agence White-Label',
      agencyPrice: '79 $',
      agencyDesc: 'Espaces clients illimités & droits de revente commerciale',
      oneTime: 'paiement unique',
      buyPersonal: 'Obtenir Coffre Pro',
      buyAgency: 'Obtenir Licence Agence',
      comparisonTitle: 'Starter Gratuit vs. Coffre Pro',
      featureCol: 'Fonctionnalité',
      freeCol: 'Starter Gratuit (MIT)',
      proCol: 'Coffre Pro (29 $)',
      workflowsTitle: 'Inclus dans le Coffre Pro (Aperçu Verrouillé)',
      lockedBadge: 'Workflow Pro',
      close: 'Retour au Studio',
      orderForm: {
        title: 'Demander l’Accès au Coffre Pro',
        subtitle: 'Livraison manuelle rapide et facture envoyées directement dans votre boîte mail.',
        fullNameLabel: 'Nom Complet *',
        fullNamePlaceholder: 'Camille Laurent',
        emailLabel: 'Adresse Email *',
        emailPlaceholder: 'vous@entreprise.com',
        planLabel: 'Offre Sélectionnée',
        planPersonal: 'Personnel — 29 $ (paiement unique)',
        planAgency: 'Licence Agence White-Label — 79 $ (paiement unique)',
        noteLabel: 'Note / Entreprise (Optionnel)',
        notePlaceholder: 'Ex : Besoin d’une config n8n sur mesure...',
        submitBtn: 'Envoyer la Demande',
        submittingBtn: 'Envoi en cours...',
        backBtn: 'Retour aux Offres',
        requiredError: 'Veuillez saisir votre nom complet et votre adresse email.',
        invalidEmailError: 'Veuillez saisir une adresse email valide.',
        successTitle: 'Demande Envoyée !',
        successBody: 'Nous avons bien reçu votre demande pour',
        fallbackHint: 'Besoin d’une réponse immédiate ? Écrivez-nous directement :',
        mailtoBtn: 'Ouvrir l’Email',
        copyEmailBtn: 'Copier l’Email',
        emailCopied: 'Copié !'
      }
    }
  },
  ar: {
    nav: {
      workspace: 'الاستوديو',
      proVault: 'الخزنة الاحترافية',
      history: 'السجل',
      github: 'GitHub',
      getPro: 'احصل على Pro'
    },
    hero: {
      badge: 'بديل مجاني للاشتراكات • وضع تجريبي + BYOK + n8n',
      title: 'حوّل محتوى واحداً إلى ',
      titleHighlight: '4 أصول جاهزة للنشر في 10 ثوانٍ',
      subtitle: 'الصق مقالاً أو مذكرة مؤسس أو نص فيديو يوتيوب. أنشئ منشورات لينكدإن، وسلاسل X، ونشرات بريدية، وسيناريوهات فيديو قصيرة — 100% من متصفحك بدون أي رسوم شهرية.',
      bullet1: 'بدون اشتراكات شهرية (MIT + BYOK)',
      bullet2: 'خصوصية كاملة داخل المتصفح',
      bullet3: 'دعم العربية والفرنسية والإنجليزية',
      ctaDemo: 'جرّب العرض التجريبي',
      ctaPro: 'افتح النسخة الاحترافية ($29)',
      privacyNote: 'مفاتيح API والسجل تُحفظ محلياً في متصفحك فقط.'
    },
    workspace: {
      inputTitle: 'المحتوى الأصلي',
      inputPlaceholder: 'الصق مقالك أو مسودة النشرة أو نص فيديو يوتيوب هنا...',
      samplesLabel: 'أمثلة فورية:',
      sample1: 'إطلاق منتج SaaS',
      sample2: 'نص أتمتة بالذكاء الاصطناعي',
      sample3: 'مذكرة نمو B2B',
      words: 'كلمة',
      chars: 'حرف',
      clear: 'مسح',
      controlsTitle: 'إعدادات التوليد',
      toneLabel: 'نبرة العلامة التجارية',
      tones: {
        founder: 'مؤسس / رائد أعمال مستقل',
        b2b: 'خبير B2B',
        educational: 'سلسلة تعليمية',
        viral: 'خطاف فيروسي'
      },
      customVoicePlaceholder: 'أضف نبرة مخصصة...',
      saveVoice: 'حفظ',
      outputLangLabel: 'لغة المخرجات',
      lengthLabel: 'الطول المستهدف',
      lengths: {
        concise: 'مختصر',
        standard: 'متوسط',
        deep: 'مفصّل'
      },
      engineLabel: 'محرك التوليد',
      demoMode: 'الوضع التجريبي (مجاني)',
      byokMode: 'وضع مفتاحك الخاص BYOK',
      providerLabel: 'مزود الذكاء الاصطناعي',
      apiKeyLabel: 'مفتاح API (يُحفظ محلياً)',
      apiKeyPlaceholder: 'sk-... أو AIza...',
      apiKeyHint: 'لا يغادر متصفحك أبداً. يتم الاتصال مباشرة بمزود الخدمة.',
      modelLabel: 'النموذج',
      generateBtn: 'توليد 4 أصول',
      generatingBtn: 'جارٍ التحويل...',
      emptyInputError: 'يرجى لصق محتوى أو اختيار أحد الأمثلة أولاً.',
      missingKeyError: 'يرجى إدخال مفتاح API لوضع BYOK أو التبديل إلى الوضع التجريبي.'
    },
    studio: {
      title: 'استوديو المخرجات',
      subtitle: 'عدّل مباشرة، انسخ بنقرة واحدة، أو صدّر الحزمة كاملة.',
      tabs: {
        linkedin: 'منشور لينكدإن',
        x_thread: 'سلسلة X / تويتر',
        newsletter: 'ملخص النشرة',
        video_script: 'سيناريو فيديو قصير'
      },
      copy: 'نسخ',
      copied: 'تم النسخ!',
      exportMd: 'تصدير .md',
      exportJson: 'تصدير .json',
      saveHistory: 'حفظ',
      saved: 'تم الحفظ',
      inlineEditHint: 'جميع الحقول قابلة للتعديل المباشر',
      tweetCounter: 'الحد 280',
      subjectLabel: 'عنوان الرسالة',
      previewLabel: 'نص المعاينة',
      summaryLabel: 'الملخص التنفيذي',
      bulletsLabel: 'أبرز النقاط',
      ctaLabel: 'دعوة لاتخاذ إجراء',
      hookLabel: 'الخطاف (0–3 ثوانٍ)',
      visualCuesLabel: 'المشاهد والتوجيه البصري',
      voiceoverLabel: 'التعليق الصوتي (30–60 ثانية)',
      emptyStateTitle: 'جاهز لتحويل المحتوى',
      emptyStateBody: 'اختر مثالاً أو الصق نصك على اليمين، ثم اضغط على توليد 4 أصول.'
    },
    history: {
      title: 'السجل المحلي',
      searchPlaceholder: 'ابحث في السجل...',
      empty: 'لا توجد مخرجات محفوظة بعد.',
      load: 'تحميل',
      delete: 'حذف',
      clearAll: 'مسح الكل'
    },
    pro: {
      badge: 'خزنة CreatorFlow الاحترافية',
      title: 'أتمت النشر والتوزيع على مدار الساعة',
      subtitle: 'انتقل من النسخ اليدوي إلى أكثر من 15 مسار عمل n8n بالذكاء الاصطناعي مع النشر التلقائي ورخصة الوكالات.',
      personalTier: 'الخزنة الاحترافية — شخصي',
      personalPrice: '$29',
      personalDesc: 'لصناع المحتوى والمؤسسين المستقلين',
      agencyTier: 'رخصة الوكالات White-Label',
      agencyPrice: '$79',
      agencyDesc: 'مشاريع عملاء غير محدودة وحقوق إعادة البيع',
      oneTime: 'دفعة واحدة',
      buyPersonal: 'احصل على النسخة الشخصية',
      buyAgency: 'احصل على رخصة الوكالات',
      comparisonTitle: 'النسخة المجانية مقابل الاحترافية',
      featureCol: 'الميزة',
      freeCol: 'المجانية (MIT)',
      proCol: 'الاحترافية ($29)',
      workflowsTitle: 'مشمولة في الخزنة الاحترافية (معاينة)',
      lockedBadge: 'مسار Pro',
      close: 'العودة للاستوديو',
      orderForm: {
        title: 'طلب الوصول إلى الخزنة الاحترافية',
        subtitle: 'تسليم فوري ورابط دفع يُرسل مباشرة إلى بريدك الإلكتروني.',
        fullNameLabel: 'الاسم الكامل *',
        fullNamePlaceholder: 'أحمد منصور',
        emailLabel: 'البريد الإلكتروني *',
        emailPlaceholder: 'you@company.com',
        planLabel: 'الباقة المختارة',
        planPersonal: 'شخصي — $29 (دفعة واحدة)',
        planAgency: 'رخصة الوكالات White-Label — $79 (دفعة واحدة)',
        noteLabel: 'ملاحظة أو اسم الشركة (اختياري)',
        notePlaceholder: 'مثال: أحتاج إعداد n8n مخصص...',
        submitBtn: 'إرسال طلب الشراء',
        submittingBtn: 'جارٍ الإرسال...',
        backBtn: 'العودة للباقات',
        requiredError: 'يرجى إدخال الاسم الكامل والبريد الإلكتروني.',
        invalidEmailError: 'يرجى إدخال بريد إلكتروني صحيح.',
        successTitle: 'تم استلام طلبك بنجاح!',
        successBody: 'لقد استلمنا طلبك لباقة',
        fallbackHint: 'هل تحتاج مساعدة فورية؟ راسلنا مباشرة عبر البريد الإلكتروني:',
        mailtoBtn: 'فتح تطبيق البريد',
        copyEmailBtn: 'نسخ البريد',
        emailCopied: 'تم النسخ!'
      }
    }
  }
};

@Injectable({ providedIn: 'root' })
export class I18nService {
  private readonly storage = inject(StorageService);

  readonly lang = this.storage.uiLanguage;
  readonly t = computed<UiDictionary>(() => DICTIONARIES[this.lang()]);
}
