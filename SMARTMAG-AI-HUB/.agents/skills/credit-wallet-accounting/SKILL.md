---
name: credit-wallet-accounting
description: Double-entry immutable accounting for AI SaaS credits, atomic reservations, deductions, and failure refunds.
---

# Credit Wallet Accounting Skill

## Purpose
Guarantees financial integrity: balances cannot go negative, AI jobs reserve credits upfront, and failed tasks refund credits automatically.

## Ledger Rules
1. Balance checks are strictly transactional:
   `balance >= requiredCost`
2. Workflow:
   - User initiates AI tool -> Status: PENDING -> Reserve credits.
   - Provider returns result -> Status: SUCCEEDED -> Finalize deduction.
   - Provider times out / errors -> Status: FAILED -> Refund reserved credits.
3. Every balance change produces an immutable `CreditLedger` entry with `previousBalance`, `amount`, and `newBalance`.
