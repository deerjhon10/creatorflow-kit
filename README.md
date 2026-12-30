# CreatorFlow Kit

![CreatorFlow Kit Cover](public/creatorflow-cover.jpg)

> **Turn 1 piece of content into 4 publish-ready assets in 10 seconds — no recurring SaaS fees required.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-creatorflow--kit.pages.dev-6366f1?style=flat-square)](https://creatorflow-kit.pages.dev)
[![Angular](https://img.shields.io/badge/Angular-21-dd0031?style=flat-square&logo=angular)](https://angular.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38bdf8?style=flat-square&logo=tailwindcss)](https://tailwindcss.com)
[![Cloudflare Pages](https://img.shields.io/badge/Cloudflare%20Pages-$0%2Fmo-f38020?style=flat-square&logo=cloudflare)](https://pages.cloudflare.com)
[![n8n](https://img.shields.io/badge/n8n-Workflows%20Included-ea4b71?style=flat-square&logo=n8n)](https://n8n.io)
[![License: MIT](https://img.shields.io/badge/License-MIT-22c55e?style=flat-square)](LICENSE)

**Live Demo:** https://creatorflow-kit.pages.dev  
**GitHub Starter Repo:** https://github.com/deerjhon10/creatorflow-kit  
**Sales & Support:** deerjhon10@gmail.com

CreatorFlow Kit is a commercial-grade **Content Repurposing Mini Web App + n8n AI Workflow Bundle** engineered for zero-cost hosting on Cloudflare Pages.

---

## Features

| Capability | Free Open-Source Starter (MIT) | Pro Vault ($29 One-Time) |
|---|---|---|
| **Web Repurposer Studio** | Demo Mode + BYOK (OpenAI / Gemini / OpenRouter) | Included + Custom Brand Templates |
| **4-Asset Output Studio** | LinkedIn, X Thread (280-char guard), Newsletter, Short Video Script | Included |
| **Languages & RTL** | English, French, Arabic (automatic `dir="rtl"`) | Included |
| **Privacy & Storage** | 100% browser `localStorage` (API keys never leave browser) | Included |
| **n8n AI Workflows** | 3 Starter Workflows (`/n8n-workflows/`) | **15+ Production AI Agent Workflows** |
| **Auto-Publishing** | Manual Copy / `.md` / `.json` Export | **LinkedIn / X / Notion Webhooks** |
| **Commercial Rights** | Personal / MIT | **Agency White-Label ($79)** |

---

## 3-Step Cloudflare Pages Deploy Guide ($0/mo)

1. **Install & Configure**
   ```bash
   npm install
   ```
   Update `src/environments/environment.ts` with your `proCheckoutUrl`, `githubRepoUrl`, `salesEmail`, and `supportEmail`.

2. **Build Static Production Bundle**
   ```bash
   npm run build
   ```
   Outputs to `dist/creatorflow-kit/browser` (includes `public/_redirects` for SPA routing).

3. **Deploy to Cloudflare Pages**
   ```bash
   npx wrangler pages deploy dist/creatorflow-kit/browser --project-name=creatorflow-kit
   ```

---

## Importing the 3 Free n8n Workflows

Inside `/n8n-workflows/` you will find 3 ready-to-import JSON files, each with an in-canvas Sticky Note setup guide:

1. `01-youtube-transcript-to-social.json` — Webhook -> Validation -> OpenAI Repurpose -> 200/400/502 JSON responses.
2. `02-blog-rss-to-newsletter-draft.json` — Daily Schedule -> RSS Feed -> Latest Post -> AI Newsletter Draft -> Email.
3. `03-sale-webhook-auto-delivery.json` — Gumroad / Lemon Squeezy Order Webhook -> Email Pro Vault Link -> 200/400/502 responses.

**To import:** Open n8n -> **Workflows** -> **Import from File** -> select any `.json` file -> attach your credentials.

---

## Upgrade to Pro Vault

Ready to automate LinkedIn carousels, X thread scheduling, Notion Content OS sync, and multi-client agency workflows?

- **Personal Pro Vault ($29 one-time)** or **Agency White-Label ($79 one-time)**
- Get Pro Vault on Gumroad: **https://deerjhon.gumroad.com/l/yfqatl**
- Try the live studio at **https://creatorflow-kit.pages.dev** or email **deerjhon10@gmail.com**
