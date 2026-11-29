---
name: ai-provider-integration
description: Cloud AI model provider adapter abstraction for Gemini, Claude, OpenAI, and cloud engines.
---

# AI Provider Integration Skill

## Purpose
Provides a resilient cloud inference pipeline that never runs heavy models locally on user computers and can fallback seamlessly between frontier providers.

## Key Directives
1. Unified interface: Every tool implements `execute(input, options): Promise<Output>`.
2. Real-time cost & token accounting: Track token usage and audio/image quotas on every execution.
3. Graceful degradation: If primary model experiences rate-limiting, route through backup provider.
4. Input sanitization: Enforce Zod schemas and character/file limits before dispatching to LLMs.
