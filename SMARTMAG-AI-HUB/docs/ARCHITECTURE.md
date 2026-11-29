# SmartMag AI Hub — Technical Architecture & Implementation Plan

**Target Production Domain:** `https://app.thesmartmag.com`  
**Brand:** TheSmartMag (Ecosystem Hub)  
**Parent Workspace:** `SMARTMAG-AI-HUB`  
**Framework:** Next.js 14 (App Router) + TypeScript + Tailwind CSS  
**Database:** PostgreSQL + Prisma ORM  
**Payment Engine:** Razorpay (Server-to-Server HMAC-SHA256, Webhook verification, INR currency)  
**Credit System:** Transactional Wallet & Double-Entry Credit Ledger  

---

## 1. Multi-Tenant Subdomain Architecture
- `https://app.thesmartmag.com` (or `/hub` routing integration) serves the 8 AI SaaS applications.
- Nginx & Middleware routing transparently forwards traffic on `app.thesmartmag.com` directly to the AI Hub engine without conflicting with the Blog (`blog.thesmartmag.com`), Store (`store.thesmartmag.com`), or Corporate Portal (`thesmartmag.com`).

---

## 2. The 8 Commercial Cloud AI Products
1. **AI PDF Assistant**: Real document RAG, chunking, summarization, Q&A, and study note generation using Google Gemini / Claude.
2. **AI Writing Studio**: Multi-format copy generation, SEO analysis, ATS resume tailoring, LinkedIn posts, and business proposals.
3. **AI Image Studio**: Cloud image generation, background removal pipeline, resolution enhancement, and aspect-ratio styling.
4. **AI Spreadsheet Analyst**: Safe schema-extracted data analysis, formula generator, outlier detection, chart summaries (zero untrusted code execution on host).
5. **AI Audio Assistant**: Audio & meeting transcription, action items, speaker insights, SRT subtitle generation.
6. **Trading Intelligence AI**: Financial news impact synthesis, macro calendar brief, crypto & forex sentiment analysis (with strict risk disclaimers).
7. **YouTube Automation AI**: Viral title brainstorming, hook script generation, storyboard planning, description & tag builder.
8. **Business Automation AI**: Customer inquiry classifier, auto-reply generator, lead scorecard, structured meeting minutes.

---

## 3. Database Schema Models (PostgreSQL + Prisma)
- `User` & `UserRole`: Secure authentication, session cookies, roles (USER, SUPPORT, ADMIN, SUPERADMIN).
- `CreditWallet` & `CreditLedger`: Immutable ledger records, atomic balance checks and deductions.
- `SubscriptionPlan` & `Subscription`: Free, Starter (₹199), Creator (₹499), Pro (₹999), Business (₹2,499).
- `PaymentOrder` & `PaymentTransaction`: Strict server-side verification, order creation, signature checking.
- `AiTool` & `AiJob`: Status tracking (QUEUED, RUNNING, SUCCEEDED, FAILED, CANCELED), credit reservation and auto-refund on terminal failures.

---

## 4. Execution Phases
- **Phase 1**: Architecture Plan & Progress Documentation (`docs/IMPLEMENTATION_PROGRESS.md`).
- **Phase 2**: Database schema, models, Prisma client, and seed definitions.
- **Phase 3**: Authentication (Argon2 / SHA256 hashed sessions, login/register/me API), Credit Wallet & Ledger engine.
- **Phase 4**: Razorpay Billing Engine (Orders, checkout signature verification, webhook handler, subscription plans).
- **Phase 5**: 8 Core Cloud AI Tool engines with unified cloud provider adapter (Gemini / Anthropic / OpenAI fallback).
- **Phase 6**: High-end modern SaaS UI (Homepage, Tool Catalogue, Live Tool Workspaces, User Dashboard, Credit Wallet, Admin Management).
- **Phase 7**: End-to-end testing, TypeScript type-checking, build verification, and Nginx deployment configuration for `app.thesmartmag.com`.
