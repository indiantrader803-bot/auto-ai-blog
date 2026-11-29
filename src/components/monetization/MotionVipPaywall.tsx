'use client';

import React, { useState } from 'react';
import Script from 'next/script';
import { Crown, Sparkles, CheckCircle2, ShieldCheck, Zap, ArrowRight, Lock } from 'lucide-react';
import { useVip } from '@/context/VipAuthContext';

export interface VipPlan {
  id: string;
  name: string;
  durationDays: number;
  priceDisplay: string;
  amountSubunits: number;
  popular?: boolean;
  description: string;
  features: string[];
}

const VIP_PLANS: VipPlan[] = [
  {
    id: 'pass_24h',
    name: '24-Hour Instant Dossier Pass',
    durationDays: 1,
    priceDisplay: '₹19',
    amountSubunits: 1900,
    description: 'Instant uncensored access to today’s breaking intelligence & source code.',
    features: [
      'Unlocks full article & proprietary Pine Script triggers',
      'Downloadable research PDFs',
      'Instant access on all devices',
    ],
  },
  {
    id: 'monthly_vip',
    name: 'VIP Monthly All-Access',
    durationDays: 30,
    priceDisplay: '₹99',
    amountSubunits: 9900,
    popular: true,
    description: 'Full unredacted access to all articles, Pine Script trading models & partner vouchers.',
    features: [
      '100% Unrestricted reading across all 90+ whitepapers',
      '1-Hour early access before public release',
      'Exclusive Hedge Fund macro PDFs & compute telemetry',
      'Priority VIP briefing newsletter',
      'Ad-free reading environment',
    ],
  },
  {
    id: 'annual_vip',
    name: 'VIP Institutional Annual',
    durationDays: 365,
    priceDisplay: '₹799',
    amountSubunits: 79900,
    description: 'Best value for researchers, algorithmic traders, and software architects.',
    features: [
      'All Monthly benefits included for 365 days',
      'Access to closed institutional Discord and signals',
      'Save over 35% compared to monthly plan',
      'Dedicated editorial Q&A desk',
    ],
  },
];

interface MotionVipPaywallProps {
  articleTitle?: string;
  articleSlug?: string;
}

export default function MotionVipPaywall({ articleTitle = 'Exclusive Research Dossier', articleSlug }: MotionVipPaywallProps) {
  const { user, isVip, refreshVipStatus } = useVip();
  const [selectedPlan, setSelectedPlan] = useState<string>('monthly_vip');
  const [loading, setLoading] = useState<boolean>(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const activePlan = VIP_PLANS.find(p => p.id === selectedPlan) || VIP_PLANS[1];

  const handleCheckout = async () => {
    try {
      setLoading(true);
      setErrorMessage(null);

      // 1. Create Razorpay Order
      const res = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: activePlan.amountSubunits,
          currency: 'INR',
          receipt: `vip_${Date.now()}`,
          notes: {
            planId: activePlan.id,
            planName: activePlan.name,
            durationDays: activePlan.durationDays,
            articleSlug: articleSlug || 'vip_portal',
            userEmail: user?.email || '',
          },
        }),
      });

      const orderData = await res.json();
      if (!res.ok || !orderData.order_id) {
        throw new Error(orderData.error || 'Failed to create payment order');
      }

      // 2. Trigger Razorpay Standard Checkout
      if (typeof window.Razorpay === 'undefined') {
        throw new Error('Razorpay secure checkout is loading. Please click pay again in 2 seconds.');
      }

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'rzp_live_TsyPwRJG2SfIKs',
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'TheSmartMag VIP',
        description: `${activePlan.name} (${activePlan.priceDisplay})`,
        order_id: orderData.order_id,
        prefill: {
          name: user?.name || '',
          email: user?.email || '',
        },
        theme: {
          color: '#06b6d4',
        },
        handler: async function (response: any) {
          try {
            // 3. Verify Payment & Activate VIP Plan on Server
            const verifyRes = await fetch('/api/vip/subscribe', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                planDurationDays: activePlan.durationDays,
                planName: activePlan.name,
                amount: activePlan.amountSubunits,
                email: user?.email || '',
              }),
            });

            const verifyData = await verifyRes.json();
            if (verifyData.success) {
              setSuccessMessage(`🎉 Success! Your ${activePlan.name} is now active.`);
              await refreshVipStatus();
            } else {
              setErrorMessage(verifyData.error || 'Payment verification failed.');
            }
          } catch (e: any) {
            setErrorMessage(e.message || 'Error completing VIP activation.');
          }
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', function (resp: any) {
        setErrorMessage(resp.error?.description || 'Payment was declined or cancelled.');
      });
      rzp.open();
    } catch (err: any) {
      setErrorMessage(err.message || 'Payment initiation error.');
    } finally {
      setLoading(false);
    }
  };

  if (isVip) {
    return (
      <div className="my-8 p-6 rounded-3xl bg-gradient-to-r from-emerald-500/10 via-cyan-500/10 to-transparent border border-emerald-500/30 text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-500 text-black shadow-lg">
          <Crown className="w-4 h-4" /> VIP ACTIVE MEMBER
        </div>
        <p className="text-sm text-slate-200">
          You have unrestricted access to all unredacted whitepapers, code blocks, and institutional market models.
        </p>
      </div>
    );
  }

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />

      <div className="my-10 rounded-3xl overflow-hidden border border-cyan-500/30 bg-gradient-to-b from-[#0a1120] via-[#040814] to-[#02050e] p-6 sm:p-10 shadow-2xl relative">
        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Top Header */}
        <div className="relative z-10 max-w-2xl space-y-3 mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-gradient-to-r from-cyan-500 to-blue-600 text-black shadow-lg shadow-cyan-500/25">
            <Lock className="w-3.5 h-3.5" />
            <span>VIP Exclusive Intelligence &amp; Quantitative Proofs</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-display">
            Unlock Full Technical Dossiers &amp; Pine Script Models
          </h3>

          <p className="text-sm text-slate-300 leading-relaxed">
            Gain immediate, unrestricted reading rights to {articleTitle}, institutional backtest telemetry, and skip-the-line VIP research briefs.
          </p>
        </div>

        {/* Plan Cards Grid */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {VIP_PLANS.map((plan) => (
            <div
              key={plan.id}
              onClick={() => setSelectedPlan(plan.id)}
              className={`cursor-pointer rounded-2xl p-5 border transition-all duration-300 relative flex flex-col justify-between ${
                selectedPlan === plan.id
                  ? 'bg-cyan-950/40 border-cyan-400 shadow-xl shadow-cyan-500/10 scale-[1.02]'
                  : 'bg-white/5 border-white/10 hover:border-white/20 hover:bg-white/[0.07]'
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 right-4 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-gradient-to-r from-amber-400 to-orange-500 text-black shadow-md">
                  Most Popular
                </span>
              )}

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-sm text-white">{plan.name}</h4>
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                    selectedPlan === plan.id ? 'border-cyan-400 bg-cyan-400' : 'border-slate-500'
                  }`}>
                    {selectedPlan === plan.id && <span className="w-1.5 h-1.5 rounded-full bg-black" />}
                  </div>
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="text-2xl sm:text-3xl font-black text-white font-mono">{plan.priceDisplay}</span>
                  <span className="text-xs text-slate-400">/ {plan.durationDays === 1 ? 'day' : `${plan.durationDays} days`}</span>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed">{plan.description}</p>
              </div>

              <ul className="mt-4 pt-4 border-t border-white/10 space-y-2">
                {plan.features.slice(0, 3).map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-[11px] text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Action Button & Payment Gate */}
        <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/10">
          <div className="flex items-center gap-3 text-xs font-mono text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>256-Bit Encrypted Razorpay Gateway (UPI, Cards, NetBanking, International)</span>
          </div>

          <button
            onClick={handleCheckout}
            disabled={loading}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl text-sm font-bold font-mono uppercase tracking-wider text-black bg-gradient-to-r from-cyan-400 via-teal-300 to-blue-400 hover:from-cyan-300 hover:to-blue-300 shadow-xl shadow-cyan-500/25 transition-all hover:scale-105 active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? (
              <span>Processing Gateway...</span>
            ) : (
              <>
                <span>Activate {activePlan.name} ({activePlan.priceDisplay})</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>

        {/* Feedback Notices */}
        {successMessage && (
          <div className="relative z-10 mt-4 p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs text-center font-mono font-bold">
            {successMessage}
          </div>
        )}
        {errorMessage && (
          <div className="relative z-10 mt-4 p-3 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs text-center font-mono">
            {errorMessage}
          </div>
        )}

      </div>
    </>
  );
}
