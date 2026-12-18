import { ArrowLeft, CheckCircle2, Gamepad2, Smartphone, ShieldCheck } from 'lucide-react';
import { PanelPlan, PanelPlatform, STORE_LOGO_URL } from '../data/storeData';

interface PanelPlansViewProps {
  platform: PanelPlatform;
  plans: PanelPlan[];
  onBack: () => void;
  onSelectPlan: (plan: PanelPlan) => void;
}

export default function PanelPlansView({
  platform,
  plans,
  onBack,
  onSelectPlan,
}: PanelPlansViewProps) {
  const isAndroid = platform === 'Android';

  return (
    <div className="mx-auto max-w-5xl px-4 pb-24 pt-6 sm:px-6 sm:pt-10">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 rounded-lg border border-[#d6b894]/20 bg-[#18120e] px-3.5 py-2 text-xs font-medium text-[#d8c4ac] hover:border-[#d6b894]/40 hover:text-[#fff5e9] transition-colors"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Store</span>
      </button>

      {/* Platform Header */}
      <div className="mt-6 text-center">
        <div className="flex items-center justify-center gap-3">
          <img
            src={STORE_LOGO_URL}
            alt="Devil Store Logo"
            referrerPolicy="no-referrer"
            className="h-12 w-12 object-contain drop-shadow-[0_4px_12px_rgba(216,188,149,0.22)]"
          />
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${
              isAndroid
                ? 'border-emerald-500/35 bg-emerald-950/50 text-emerald-400'
                : 'border-indigo-400/35 bg-indigo-950/50 text-indigo-300'
            }`}
          >
            {isAndroid ? <Gamepad2 className="h-6 w-6" /> : <Smartphone className="h-6 w-6" />}
          </div>
        </div>

        <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#fff5e8] sm:text-4xl">
          {isAndroid ? 'ANDROID PANEL' : 'iOS PANEL'}
        </h1>
        <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-[#a89480]">
          {isAndroid
            ? 'Dominate any Android mobile game with our advanced panel. Built for performance and instant delivery.'
            : 'Dominate on iPhone & iPad with our zero-jailbreak safe iOS panel. Built for smooth performance and secure auto delivery.'}
        </p>
      </div>

      {/* Plans Grid */}
      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className="store-card-interactive relative flex flex-col justify-between rounded-2xl p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <img
                    src={STORE_LOGO_URL}
                    alt="Devil Store"
                    referrerPolicy="no-referrer"
                    className="h-7 w-7 object-contain shrink-0"
                  />
                  <h2 className="font-display text-xl font-bold text-[#f7ead8] truncate">
                    {plan.durationLabel}
                  </h2>
                </div>
                {plan.badge && (
                  <span className="rounded-full border border-[#d6b894]/30 bg-[#2a1f17] px-2.5 py-0.5 text-[11px] font-semibold text-[#e8d1b2] whitespace-nowrap shrink-0">
                    {plan.badge}
                  </span>
                )}
              </div>

              <div className="mt-3 flex items-baseline gap-1.5">
                <span className="font-display text-4xl font-extrabold tabular-nums text-[#fff5e8]">
                  ₹ {plan.price}
                </span>
                <span className="text-xs text-[#9e8b76]">/ {plan.validity}</span>
              </div>

              <div className="my-5 h-px w-full bg-[#d6b894]/12" />

              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 text-sm text-[#e7d9c8]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#b8976d]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onSelectPlan(plan)}
              className="champagne-btn mt-7 w-full rounded-xl py-3 text-sm font-bold shadow-sm"
            >
              Buy Now
            </button>
          </div>
        ))}
      </div>

      {/* Instant Key Guarantee */}
      <div className="store-card mt-8 flex flex-col items-center justify-between gap-3 rounded-2xl px-6 py-4 text-center sm:flex-row sm:text-left">
        <div className="flex items-center gap-3">
          <img
            src={STORE_LOGO_URL}
            alt="Devil Store"
            referrerPolicy="no-referrer"
            className="h-6 w-6 object-contain shrink-0"
          />
          <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-400" />
          <p className="text-xs text-[#d3c1ad] sm:text-sm">
            Every {platform} license key is delivered instantly with step-by-step installation guide and 24/7 support.
          </p>
        </div>
        <span className="font-mono text-xs font-medium text-emerald-300 whitespace-nowrap">
          Auto-Delivery Active
        </span>
      </div>
    </div>
  );
}
