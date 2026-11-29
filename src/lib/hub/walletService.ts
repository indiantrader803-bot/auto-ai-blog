import { prisma } from "@/lib/prisma";

export interface WalletTransactionParams {
  userId: string;
  amount: number;
  reason: string;
  referenceId?: string;
  toolSlug?: string;
}

/**
 * Ensures user has an initialized credit wallet
 */
export async function getOrCreateWallet(userId: string) {
  let wallet = await prisma.creditWallet.findUnique({
    where: { userId },
  });

  if (!wallet) {
    wallet = await prisma.creditWallet.create({
      data: {
        userId,
        balance: 25, // Complimentary initial credits
        purchasedTotal: 0,
        consumedTotal: 0,
      },
    });

    // Record initial ledger entry
    await prisma.creditLedger.create({
      data: {
        userId,
        amount: 25,
        balanceBefore: 0,
        balanceAfter: 25,
        reason: "SIGNUP_BONUS",
      },
    });
  }

  return wallet;
}

/**
 * Atomically reserves credits before dispatching an AI job
 */
export async function reserveCredits(userId: string, cost: number, toolSlug: string, jobId: string) {
  return await prisma.$transaction(async (tx) => {
    let wallet = await tx.creditWallet.findUnique({
      where: { userId },
    });

    if (!wallet) {
      wallet = await tx.creditWallet.create({
        data: { userId, balance: 25 },
      });
    }

    if (wallet.balance < cost) {
      throw new Error(`Insufficient credits. Required: ${cost}, Available: ${wallet.balance}`);
    }

    const updated = await tx.creditWallet.update({
      where: { userId },
      data: {
        balance: { decrement: cost },
        consumedTotal: { increment: cost },
      },
    });

    await tx.creditLedger.create({
      data: {
        userId,
        amount: -cost,
        balanceBefore: wallet.balance,
        balanceAfter: updated.balance,
        reason: "TOOL_USAGE",
        referenceId: jobId,
        toolSlug,
      },
    });

    return updated;
  });
}

/**
 * Atomically refunds reserved credits if an AI job fails
 */
export async function refundCredits(userId: string, cost: number, toolSlug: string, jobId: string, errorReason?: string) {
  return await prisma.$transaction(async (tx) => {
    const wallet = await tx.creditWallet.findUnique({
      where: { userId },
    });

    if (!wallet) return null;

    const updated = await tx.creditWallet.update({
      where: { userId },
      data: {
        balance: { increment: cost },
        consumedTotal: { decrement: cost },
      },
    });

    await tx.creditLedger.create({
      data: {
        userId,
        amount: cost,
        balanceBefore: wallet.balance,
        balanceAfter: updated.balance,
        reason: "REFUND",
        referenceId: jobId,
        toolSlug,
      },
    });

    return updated;
  });
}

/**
 * Adds purchased or subscription credits
 */
export async function addCredits(userId: string, credits: number, reason: string, referenceId?: string) {
  return await prisma.$transaction(async (tx) => {
    let wallet = await tx.creditWallet.findUnique({
      where: { userId },
    });

    const previousBalance = wallet ? wallet.balance : 0;
    const newBalance = previousBalance + credits;

    if (!wallet) {
      wallet = await tx.creditWallet.create({
        data: {
          userId,
          balance: newBalance,
          purchasedTotal: credits,
        },
      });
    } else {
      wallet = await tx.creditWallet.update({
        where: { userId },
        data: {
          balance: { increment: credits },
          purchasedTotal: { increment: credits },
        },
      });
    }

    await tx.creditLedger.create({
      data: {
        userId,
        amount: credits,
        balanceBefore: previousBalance,
        balanceAfter: newBalance,
        reason,
        referenceId,
      },
    });

    return wallet;
  });
}
