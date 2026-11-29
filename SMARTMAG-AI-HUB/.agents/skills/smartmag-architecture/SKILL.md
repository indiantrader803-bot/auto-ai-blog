---
name: smartmag-architecture
description: High-level architectural standards and domain boundaries for SmartMag AI Hub
---

# SmartMag Architecture Skill

## Purpose
Enforces modular boundaries between SmartMag AI Hub (served at `app.thesmartmag.com`) and existing properties (main corporate portal, blog, store, trade).

## Rules
1. Multi-tenant isolation: Never mutate or break existing blog, store, or portal tables.
2. Isolated database models: Models related to SaaS AI tools, credit ledgers, and job queues must be cleanly namespaced.
3. Strict API separation: `/api/hub/*` or `/api/*` within the AI Hub workspace must handle authentication, wallet deductions, and AI cloud jobs securely.
4. No fake UI: Never return static placeholder responses when executing AI tool actions.
