# SmartMag AI Hub — Implementation Blueprint

**Status:** Architecture proposal / docs-only branch  
**Target app:** app.thesmartmag.com  
**Existing repository inspected:** indiantrader803-bot/auto-ai-blog  
**Stack found:** Next.js 14.2.10, React 18.3.1, TypeScript, Prisma 5.19, PostgreSQL, existing email/password auth, Razorpay SDK, AWS S3 SDK, Google Generative AI SDK and Bedrock Runtime SDK.

> This is a build plan, not a claim that the SaaS has been implemented or deployed. This branch intentionally contains documentation only. Do not merge a production implementation until migrations, payment tests, authorization tests and deployment checks pass.

## 1. Product scope

One account, one billing system and one credit wallet for eight product modules:

| Module key | Product | First paid actions |
|---|---|---|
| trading | Trading Intelligence AI | News analysis, chart explanation, journal summaries |
| youtube | YouTube Automation AI | Script, storyboard, voice/video job |
| business | Business Automation AI | Workflow run, support answer, lead summary |
| pdf | PDF Intelligence | Extract, summarize, ask questions |
| resume | Resume & Career AI | Resume draft, ATS comparison, cover letter |
| presentation | Presentation AI | Deck outline, slide generation, export |
| audio | Audio Intelligence | Transcription, translation, meeting summary |
| image | Image Enhancement | Upscale, restore, remove background |

All modules use the same server-side job and billing contracts. A module may have its own UI and provider adapter, but it must not implement its own wallet or payment logic.

## 2. Repository and deployment decision

The inspected repository is already a content/store application with an existing User and Session model, Prisma/PostgreSQL, admin routes, and legacy Razorpay endpoints. Recommended production boundary:

- Keep the existing blog/store application stable.
- Build the paid hub as a separate application/repository, for example smartmag-ai-hub, deployed to app.thesmartmag.com.
- Share the existing user identity only after a deliberate SSO design (signed, short-lived, one-time exchange code). Do not share database passwords or session-cookie secrets between apps.
- If a monorepo is mandatory, place the new application in a distinct workspace and namespace all new routes under /api/ai-hub/*. Do not reuse or silently change the current /api/create-order and /api/verify-payment contracts.

Why separate: payment, credit, AI-job and worker failures should not take down the public blog or store. The current repo already has a mature Prisma schema and existing VIP auth; the hub should add explicit billing entitlements rather than interpreting isVip as paid AI credits.

## 3. System architecture

~~~text
Browser
  |
  v
Next.js 14 App Router (app.thesmartmag.com)
  |-- Public tool catalogue / pricing / docs
  |-- Authenticated dashboard / wallet / history
  |-- Admin console (RBAC)
  |
  +--> PostgreSQL + Prisma
  |      users, wallets, ledger, orders, subscriptions,
  |      jobs, usage, provider costs, webhook inbox, audit log
  |
  +--> Redis queue (BullMQ) --> Python/Node workers
  |                              |-- text/LLM provider adapter
  |                              |-- document parser
  |                              |-- image provider
  |                              |-- speech provider
  |                              |-- video/render provider
  |                              +-- private object storage
  |
  +--> Razorpay Orders / Checkout / Webhooks
  |
  +--> Email provider (receipts, job-ready, low balance)
~~~

Use Next.js Route Handlers for short authenticated API operations. Use a durable queue for slow/large jobs; return a jobId immediately and let the browser poll or subscribe to status. Do not keep a serverless HTTP request open for video generation or long transcription.

### Suggested deployment split

- Web: Vercel or an existing Node host that supports the app runtime.
- Worker: a persistent container/VM service; queue consumers need to stay alive.
- Database: managed PostgreSQL with pooled runtime URL and direct migration URL.
- Queue: managed Redis.
- Files: private S3-compatible bucket; signed upload/download URLs.
- Secrets: hosting-provider environment/secret manager, never source code or client bundles.

## 4. Repository layout

For a dedicated Next.js app:

~~~text
src/
  app/
    (marketing)/
      page.tsx
      pricing/page.tsx
      tools/[tool]/page.tsx
    (dashboard)/
      dashboard/page.tsx
      wallet/page.tsx
      jobs/page.tsx
      jobs/[id]/page.tsx
      settings/page.tsx
    admin/
      page.tsx
      users/page.tsx
      payments/page.tsx
      jobs/page.tsx
      tools/page.tsx
      audit/page.tsx
    api/
      billing/packages/route.ts
      billing/orders/route.ts
      billing/verify/route.ts
      billing/webhook/razorpay/route.ts
      wallet/route.ts
      jobs/route.ts
      jobs/[id]/route.ts
      admin/...
  components/
    hub-shell/
    tool-card/
    credit-balance/
    checkout/
    jobs/
  modules/
    trading/
    youtube/
    business/
    pdf/
    resume/
    presentation/
    audio/
    image/
  lib/
    auth/
    prisma.ts
    billing/
    credits/
    jobs/
    providers/
    storage/
    validation/
    audit/
workers/
  src/
    queue.ts
    processors/
      text.ts
      pdf.ts
      resume.ts
      presentation.ts
      audio.ts
      image.ts
      video.ts
prisma/
  schema.prisma
  migrations/
~~~

Keep route handlers thin: authenticate -> validate -> call a service -> return a typed response. Do not put provider SDK calls or wallet calculations directly in React components.

## 5. Database design

The existing repository has User and Session models. For a dedicated app, define a normal user model and use a maintained authentication library. For an integrated deployment, relate these records to the existing User.id and add relations to that model. Do not create a second user table accidentally.

Core entities:

- AiTool: catalogue key, display name, enabled flag and configuration.
- CreditWallet: one wallet per user, integer credit balance.
- CreditLedger: immutable accounting journal; every change to balance has a ledger row.
- CreditPack: server-controlled price and credit amount. Never accept price/credits from browser input.
- PaymentOrder: internal order, Razorpay order/payment IDs, status, INR amount in paise, pack snapshot.
- WebhookEvent: unique provider event ID, signature-verified payload metadata and processing status.
- AiJob: tool, owner, input/output object keys, status, reserved/charged credits, provider/model, idempotency key.
- Subscription: plan, provider subscription ID, lifecycle state and renewal dates.
- UsageRecord: provider usage/cost and internal charge for margin analysis.
- AuditLog: admin and sensitive account actions.

### Illustrative Prisma models (additive; review relation names before migration)

~~~prisma
enum PaymentStatus { PENDING PAID FAILED REFUNDED }
enum JobStatus { QUEUED RUNNING SUCCEEDED FAILED CANCELED }
enum LedgerType { PURCHASE JOB_RESERVE JOB_REFUND ADMIN_ADJUSTMENT SUBSCRIPTION_GRANT }
enum WebhookStatus { RECEIVED PROCESSED FAILED }

model AiTool {
  id          String   @id @default(cuid())
  key         String   @unique
  name        String
  description String?
  enabled     Boolean  @default(true)
  config      Json?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  jobs        AiJob[]
}

model CreditWallet {
  id        String   @id @default(cuid())
  userId    String   @unique
  balance   Int      @default(0)
  updatedAt DateTime @updatedAt
  ledger    CreditLedger[]
}

model CreditLedger {
  id             String       @id @default(cuid())
  walletId       String
  type           LedgerType
  delta          Int
  balanceAfter   Int
  referenceType  String
  referenceId    String
  idempotencyKey String       @unique
  description    String?
  createdAt      DateTime     @default(now())
  wallet         CreditWallet @relation(fields: [walletId], references: [id], onDelete: Restrict)
  @@index([walletId, createdAt])
  @@index([referenceType, referenceId])
}

model CreditPack {
  id          String   @id @default(cuid())
  code        String   @unique
  title       String
  amountPaise Int
  credits     Int
  active      Boolean  @default(true)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model PaymentOrder {
  id                String        @id @default(cuid())
  userId            String
  packCode          String
  amountPaise       Int
  currency          String        @default("INR")
  credits           Int
  status            PaymentStatus @default(PENDING)
  razorpayOrderId   String?       @unique
  razorpayPaymentId String?       @unique
  paidAt            DateTime?
  createdAt         DateTime      @default(now())
  updatedAt         DateTime      @updatedAt
  @@index([userId, createdAt])
  @@index([status, createdAt])
}

model WebhookEvent {
  id          String        @id @default(cuid())
  provider    String
  eventId     String
  eventType   String
  status      WebhookStatus @default(RECEIVED)
  payload     Json
  receivedAt  DateTime      @default(now())
  processedAt DateTime?
  error       String?
  @@unique([provider, eventId])
}

model AiJob {
  id              String    @id @default(cuid())
  userId          String
  toolId          String
  status          JobStatus @default(QUEUED)
  idempotencyKey  String
  inputObjectKey  String?
  outputObjectKey String?
  reservedCredits Int
  chargedCredits  Int       @default(0)
  provider        String?
  model           String?
  errorCode       String?
  errorMessage    String?
  startedAt       DateTime?
  completedAt     DateTime?
  createdAt       DateTime  @default(now())
  updatedAt       DateTime  @updatedAt
  tool            AiTool    @relation(fields: [toolId], references: [id])
  @@unique([userId, idempotencyKey])
  @@index([userId, createdAt])
  @@index([status, createdAt])
}

model Subscription {
  id                     String   @id @default(cuid())
  userId                 String
  planCode               String
  provider               String
  providerSubscriptionId String?  @unique
  status                 String
  currentPeriodStart     DateTime?
  currentPeriodEnd       DateTime?
  cancelAtPeriodEnd      Boolean  @default(false)
  createdAt              DateTime @default(now())
  updatedAt              DateTime @updatedAt
  @@index([userId, status])
}

model UsageRecord {
  id             String   @id @default(cuid())
  userId         String
  jobId          String?
  provider       String
  model          String?
  inputUnits     Int      @default(0)
  outputUnits    Int      @default(0)
  costMicrosUsd  BigInt   @default(0)
  chargedCredits Int      @default(0)
  createdAt      DateTime @default(now())
  @@index([userId, createdAt])
  @@index([provider, createdAt])
}
~~~

For integration with the existing User model, add relation arrays to User for wallets, jobs, orders and subscriptions, and add matching user relations with foreign keys to the models above. The illustrative schema omits those relations to avoid silently guessing the target app's auth shape. Use a migration, not an unreviewed db push, for production.

### Accounting invariants

1. Credits are integers; never use floating point.
2. The wallet balance is a cached balance; the immutable ledger is the audit source.
3. Every credit mutation occurs in one database transaction.
4. Every mutation has a unique idempotency key.
5. A browser cannot set its own price, credit grant, user ID or job owner.
6. A failed job refunds its reservation once; retries must not refund twice.
7. Admin adjustments require an admin role, reason and audit record.

## 6. Wallet and job charging flow

Use fixed, server-side price tables per tool/action. Example values below are launch placeholders; calculate actual provider cost and margin before publishing them.

| Action | Example credits |
|---|---:|
| PDF summary | 5 |
| Resume draft | 10 |
| ATS comparison | 8 |
| Presentation outline | 10 |
| Full slide deck | 40 |
| Audio transcription | 1 credit/minute |
| Image upscale | 5 |
| Trading news brief | 2 |
| YouTube script | 5 |
| Video render | Quote before submit |

Job lifecycle:

1. Authenticate user and validate tool input.
2. Resolve the action's credit price on the server.
3. Check per-user quotas, file limits and tool availability.
4. In a transaction, create AiJob, decrement wallet, and write JOB_RESERVE ledger entry using a unique idempotency key.
5. Enqueue the job after the transaction commits (use an outbox table/pattern so a queue outage cannot strand a paid job).
6. Worker processes job and stores output privately.
7. On success, mark job complete and reconcile reserved vs final charge. Refund unused reservation through a unique JOB_REFUND ledger entry.
8. On terminal failure, refund reservation exactly once.
9. User downloads output through a short-lived signed URL after ownership check.

Do not charge a second time when the browser retries the same request. Require an Idempotency-Key header and enforce uniqueness in the database.

## 7. Razorpay payment flow

### Create order

- Client sends only a packCode.
- Server loads active pack from database; amount and credits come from this trusted record.
- Server creates internal PaymentOrder with PENDING state.
- Server creates Razorpay Order with amountPaise, INR and an internal order reference in notes/receipt.
- Store returned Razorpay order ID; return only public Key ID, order ID, amount and currency to browser.
- Never accept arbitrary amount or credits from the browser.

### Checkout verification

- Browser returns razorpay_order_id, razorpay_payment_id, razorpay_signature.
- Server finds the matching internal order by its stored Razorpay order ID and authenticated user.
- Verify HMAC-SHA256 of order_id|payment_id using server-side Key Secret, with constant-time comparison.
- Fetch payment from Razorpay server-to-server and verify it belongs to the expected order, is captured/paid, and matches expected amount and currency.
- In one DB transaction, mark order paid, grant credits and insert the unique ledger row. A duplicate callback must return the existing result, not grant credits again.

### Webhook

Endpoint: POST /api/billing/webhook/razorpay.

- Read raw request bytes before JSON parsing.
- Verify X-Razorpay-Signature with a separate RAZORPAY_WEBHOOK_SECRET.
- Deduplicate by Razorpay event ID (unique constraint).
- Persist the event durably, acknowledge quickly, then process it asynchronously.
- Handle duplicates and out-of-order events; never assume delivery order.
- Reconcile payment/order status with Razorpay before granting value.
- Store webhook failures and expose retry/reconciliation tooling to admins.

Subscribe only to needed payment events such as payment.captured, payment.failed, and relevant order events supported by the account's Razorpay product. Test the exact event payloads in Test Mode.

### Subscriptions

Phase 1 should launch prepaid credit packs first. Add recurring plans after one-time purchase, refunds, webhook replay and wallet idempotency are proven. For subscriptions, use Razorpay Subscriptions APIs and handle activation, charged, halted, cancelled and completed lifecycle events. Do not grant monthly credits from a browser redirect; grant from verified server-side lifecycle events and a unique period-based ledger key.

## 8. Critical security issue found in current repository

The current public repository's existing src/app/api/create-order/route.ts and src/app/api/verify-payment/route.ts contain hard-coded fallback Razorpay credentials. Treat the exposed credential as compromised:

1. Immediately rotate/revoke the exposed Razorpay Key Secret in the Razorpay Dashboard; create a new key pair if required.
2. Remove hard-coded credential fallbacks from both routes and fail closed when environment variables are absent.
3. Check repository history and deployment logs for exposure; rotating is necessary even if the literal is later removed.
4. Set the new credentials only in the deployment secret manager and local ignored .env.local.
5. Configure a separate webhook secret. Never reuse the API Key Secret for webhook validation.
6. Do not copy any previously committed credential into the new application.

The existing verify route currently verifies a checkout signature and returns success, but does not itself prove the payment is captured, reconcile the amount/currency against a stored internal order, or atomically grant a ledger credit. Do not reuse it as the SmartMag AI Hub fulfilment service without replacing that flow.

## 9. API contract

All endpoints require session authentication unless explicitly marked public/webhook.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/billing/packages | List active credit packs |
| POST | /api/billing/orders | Create internal + Razorpay order from pack code |
| POST | /api/billing/verify | Verify checkout result and reconcile payment |
| POST | /api/billing/webhook/razorpay | Verify raw-body webhook and persist event |
| GET | /api/wallet | Return balance and recent ledger |
| POST | /api/jobs | Reserve credits and enqueue a job |
| GET | /api/jobs/:id | Return job status for owner |
| GET | /api/jobs/:id/download | Ownership-check then issue signed URL |
| GET | /api/admin/metrics | Admin-only revenue, margin and job metrics |

Standard response shape: { "ok": true, "data": ... }; errors: { "ok": false, "error": { "code": "...", "message": "..." } }. Never return provider secrets, private object keys, raw stack traces or another user's records.

## 10. Provider adapter design

Create a stable internal interface so providers can be swapped without changing UI or billing:

~~~ts
export type ToolJobInput = {
  userId: string;
  jobId: string;
  action: string;
  input: Record<string, unknown>;
};

export type ToolJobResult = {
  outputObjectKey?: string;
  textResult?: string;
  provider: string;
  model?: string;
  inputUnits?: number;
  outputUnits?: number;
  estimatedCostMicrosUsd?: bigint;
};

export interface ToolProvider {
  run(input: ToolJobInput): Promise<ToolJobResult>;
}
~~~

Use environment-based provider selection and per-tool adapters. For text: choose a hosted LLM API after quality/cost tests. For image: use a hosted image generation/editing API. For speech: use a transcription/speech API. For video: use a provider with async job IDs and callbacks/polling. For PDF: combine document extraction with an LLM only for semantic questions. Keep a provider/model/cost record per job.

Do not claim an AI provider or model is free unless its current commercial API terms and quotas have been checked. Free GitHub source code does not make hosted inference, storage or GPU execution free.

## 11. Environment variables

~~~dotenv
APP_URL=https://app.thesmartmag.com
NODE_ENV=production

DATABASE_URL=
DIRECT_URL=

# Use a strong random secret; never use a sample/default value
AUTH_SECRET=

# Razorpay (server only)
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
RAZORPAY_WEBHOOK_SECRET=

REDIS_URL=

# Private object storage
S3_ENDPOINT=
S3_REGION=
S3_BUCKET=
S3_ACCESS_KEY_ID=
S3_SECRET_ACCESS_KEY=

# Configure only providers actually used
TEXT_AI_API_KEY=
IMAGE_AI_API_KEY=
AUDIO_AI_API_KEY=
VIDEO_AI_API_KEY=

SENTRY_DSN=
~~~

Do not prefix secrets with NEXT_PUBLIC_. Add startup environment validation that fails closed in production when required values are absent. Use separate Test and Live Razorpay credentials/webhook secrets.

## 12. Admin dashboard

Roles: USER, SUPPORT, ADMIN, SUPERADMIN. Enforce role checks in every admin server action/route, not only by hiding UI.

Admin sections:

- Overview: gross collections, refunds, net revenue, AI provider cost, gross margin, active users, paid conversion.
- Users: search, account status, current credits, subscription status, job history; no password/session secret exposure.
- Payments: internal order, Razorpay order/payment IDs, status, amount, refund/reconciliation status.
- Wallet: immutable ledger, controlled credit adjustment with reason and audit event.
- AI jobs: queued/running/failed/succeeded, retry, refund, provider/model, latency and estimated cost.
- Tools: enable/disable module, action pricing, quotas, upload limits, provider routing.
- Subscriptions: plan status, renewals, cancellation and failed charges.
- Audit: admin actor, action, target, timestamp, IP hash and reason.

Never allow admins to edit a wallet balance directly. All changes must create a ledger entry.

## 13. Initial package/pricing experiment

Do not set final prices before measuring provider cost. Start with a small test catalogue:

| Pack | Test price | Credits |
|---|---:|---:|
| Starter | ₹99 | 100 |
| Creator | ₹299 | 350 |
| Pro | ₹799 | 1,000 |
| Business | ₹1,999 | 2,800 |

These are hypotheses for pricing experiments, not guaranteed margins. Compute each action's cost from provider invoices, storage, queue/worker and payment fees. Set a minimum gross-margin target and adjust credit prices before public launch.

## 14. Build and launch phases

### Phase 0 — Security and foundation
- Rotate exposed Razorpay credentials in current repo.
- Create separate app/repository and deployment environment.
- Choose auth strategy and define user ownership.
- Provision PostgreSQL, Redis, private object storage and secrets.
- Add schema migrations and CI.

### Phase 1 — Billing core (must pass before AI tools)
- Credit pack catalogue.
- Razorpay order creation from server-side pack IDs.
- Checkout signature + payment status/amount reconciliation.
- Raw-body webhook signature validation and event inbox.
- Idempotent wallet/ledger credit grant.
- Wallet page, payment history, admin payment view.
- Automated tests for duplicate callback/webhook, wrong amount, wrong user, failed payment and webhook retry.

### Phase 2 — Job engine
- Queue, worker, outbox, job status API.
- Reserve/refund credit service.
- Private file upload/download and quotas.
- Provider adapter interface and usage-cost logging.

### Phase 3 — First three low-complexity paid modules
- PDF extraction/summary.
- Resume generation/ATS comparison.
- Audio transcription/meeting summary.

### Phase 4 — Remaining modules
- Presentation deck generation.
- Image enhancement.
- Trading news/chart explanation (no guaranteed signals; include financial-risk disclosure).
- Business workflow agent.
- YouTube script/voice/video orchestration.

### Phase 5 — Recurring subscriptions and scale
- Razorpay subscription lifecycle.
- Monthly credit grants and rollover policy.
- Usage alerts, rate limits, abuse detection, customer support and refund workflow.
- Provider fallback and per-user/per-tool cost limits.

## 15. Testing and go-live checklist

- [ ] No secret committed to Git or exposed to browser.
- [ ] Test and Live Razorpay keys separated.
- [ ] Checkout signature validation uses the internal stored order ID.
- [ ] Payment is confirmed captured and amount/currency match the internal order.
- [ ] Webhook signature validates raw body using webhook secret.
- [ ] Duplicate callback and duplicate webhook cannot grant credits twice.
- [ ] Concurrent job requests cannot overspend wallet.
- [ ] Failed jobs refund once; retry does not double charge/refund.
- [ ] Users cannot access another user's job, upload, output or ledger.
- [ ] Admin endpoints enforce RBAC server-side.
- [ ] File type, size, malware scanning and retention limits are configured.
- [ ] AI provider quotas, cost caps and timeouts are configured.
- [ ] Database backups and migration rollback plan exist.
- [ ] Privacy policy, terms, refund policy and AI/financial disclaimers are published.
- [ ] Test payments and webhook replay have been exercised before Live mode.

## 16. Repository integration notes

This blueprint was prepared against the inspected public repository. Its current package.json already includes Next.js 14.2.10, React 18.3.1, Prisma 5.19, Razorpay, AWS S3 SDK, Google Generative AI and Bedrock Runtime SDK. It also has an existing email/password session implementation and PostgreSQL schema.

Recommended next engineering change is not to paste all modules into the live blog. Create a dedicated smartmag-ai-hub app/repository, or approve a separate workspace after reviewing the current app's deployment topology. Keep this branch docs-only until that choice is made.

## References

- Next.js 14 Route Handlers: https://nextjs.org/docs/14/app/building-your-application/routing/route-handlers
- Razorpay payment signature and payment status: https://razorpay.com/docs/payments/payment-gateway/web-integration/standard/
- Razorpay webhooks: https://razorpay.com/docs/webhooks/
- Prisma transactions: https://www.prisma.io/docs/orm/prisma-client/queries/transactions
- PostgreSQL transaction isolation: https://www.postgresql.org/docs/current/transaction-iso.html


## 17. Broad-audience product strategy (product-selection update)

The hub should optimize for recurring, everyday usefulness rather than simply maximizing the number of AI demos. The intended audiences are students, office workers, freelancers, creators, small businesses and professionals. No tool can be guaranteed to attract millions of users; validate demand with real usage, retention and paid-conversion data.

### Recommended eight-product portfolio

Keep the three existing specialist products and prioritize five broadly useful products:

| Module key | Product | Broad user problems solved |
|---|---|---|
| pdf | AI PDF Assistant | Chat with documents, summarize, translate, extract tables and answers |
| writing | AI Writing Studio | Emails, reports, rewriting, applications, articles, cover letters and resume drafting |
| image | AI Image Studio | Image editing, background removal, resizing, upscaling and creator assets |
| spreadsheet | AI Spreadsheet Analyst | Explain spreadsheets, clean data, generate formulas, summarize tables and create charts |
| audio | AI Audio Assistant | Transcription, translation, meeting notes, action items and summaries |
| trading | Trading Intelligence AI | Market news context, chart explanations and trading journals |
| youtube | YouTube Automation AI | Scripts, storyboards, voice/video production workflow |
| business | Business Automation AI | Customer support, document workflows, lead summaries and task automation |

Presentation creation should initially be a feature inside Writing Studio (exporting PPTX when supported), not a separate product. Resume and ATS tools should also be features inside Writing Studio. This avoids splitting a broad audience across too many thin products.

### Product principles

1. Solve a clearly stated user task in a few steps; avoid a generic "chat with AI" wrapper as the entire product.
2. Give users a useful preview before charging where provider cost allows; show the exact credit cost before every paid action.
3. Offer free, rate-limited samples or daily starter credits with abuse controls, then charge for exports, longer files, batch processing and premium models.
4. Provide clear output formats: PDF, DOCX, XLSX, PPTX, CSV, TXT, audio and image as appropriate.
5. Support mobile layouts, accessible controls, multiple languages where quality is acceptable, and clear privacy/deletion controls for uploaded files.
6. Never claim guaranteed trading profits, guaranteed ATS success, or perfect AI accuracy. Provide appropriate disclaimers and encourage human review.
7. Measure task completion, repeat use, week-4 retention, paid conversion, refund rate, inference cost and gross margin by tool. Retire or improve tools with weak repeat use.

### Launch order

1. AI PDF Assistant — broad demand and a straightforward first workflow.
2. AI Writing Studio — frequent repeat use across students and professionals.
3. AI Spreadsheet Analyst — useful to office workers, freelancers and business owners.
4. AI Audio Assistant — meeting/transcription workflows with clear per-minute metering.
5. AI Image Studio — creator and small-business workflows; control inference cost with previews and quotas.
6. Integrate the existing Trading, YouTube and Business modules after their provider costs and task quality are measured.

### Validation before scaling

Run a limited beta and interview users from each audience. Track which specific task brings users back and which output they are willing to pay to export or process at scale. Do not assume broad audience size equals willingness to pay. Pricing must reflect provider cost, storage, worker time, payment fees, support and refunds.
