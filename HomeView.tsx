import {
  ArrowRight,
  Clock,
  Gamepad2,
  Play,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Truck,
  Users,
  Zap,
} from 'lucide-react';
import { STORE_LOGO_URL, StoreView } from '../data/storeData';
import VoiceGuidePlayer from './VoiceGuidePlayer';

interface HomeViewProps {
  onNavigate: (view: StoreView) => void;
  proofCount: number;
}

export default function HomeView({ onNavigate, proofCount }: HomeViewProps) {
  return (
    <div className="mx-auto max-w-5xl px-4 pb-20 pt-8 sm:px-6 sm:pt-12">
      {/* Hero Section */}
      <section className="text-center">
        <img
          src={STORE_LOGO_URL}
          alt="Devil Store Logo"
          referrerPolicy="no-referrer"
          className="mx-auto mb-4 h-24 w-24 object-contain drop-shadow-[0_10px_28px_rgba(216,188,149,0.22)] sm:h-28 sm:w-28"
        />

        <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl champagne-text-gradient text-balance">
          Devil Store
        </h1>
        <p className="mt-2 text-xs font-semibold tracking-[0.22em] text-[#e5d5c1] sm:text-sm">
          #1 TRUSTED PANEL STORE
        </p>

        <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-950/40 px-4 py-1.5 text-xs font-medium text-emerald-300">
          <Zap className="h-3.5 w-3.5 text-emerald-400" />
          <span>Store Online · Instant Key Delivery</span>
        </div>

        <div className="mt-7">
          <VoiceGuidePlayer />
        </div>
      </section>

      {/* Main 4-Option Store Grid */}
      <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
        {/* Card 1: Android Panel */}
        <div
          onClick={() => onNavigate('android')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && onNavigate('android')}
          className="store-card-interactive group relative flex cursor-pointer flex-col items-center rounded-2xl p-6 text-center"
        >
          <img
            src={STORE_LOGO_URL}
            alt="Devil Store"
            referrerPolicy="no-referrer"
            className="absolute left-4 top-4 h-6 w-6 object-contain opacity-90"
          />
          <span className="absolute right-4 top-4 rounded-full border border-[#d6b894]/25 bg-[#2c2119] px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#e5cfb1]">
            POPULAR
          </span>

          <div className="mt-2 flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-500/35 bg-emerald-950/50 text-emerald-400">
            <Gamepad2 className="h-6 w-6" />
          </div>

          <h2 className="mt-4 font-display text-lg font-bold text-[#f7ead8]">
            Android Panel
          </h2>
          <p className="mt-1.5 font-mono text-xs tabular-nums text-[#cdb79d]">
            1 Day - ₹70 / 10 Days - ₹200 / 15 Days - ₹250
          </p>
          <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#9e8b76]">
            Full access plans with instant delivery
          </p>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate('android');
            }}
            className="champagne-btn mt-5 inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold whitespace-nowrap"
          >
            <span>Buy Now</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Card 2: iOS Panel */}
        <div
          onClick={() => onNavigate('ios')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && onNavigate('ios')}
          className="store-card-interactive group relative flex cursor-pointer flex-col items-center rounded-2xl p-6 text-center"
        >
          <img
            src={STORE_LOGO_URL}
            alt="Devil Store"
            referrerPolicy="no-referrer"
            className="absolute left-4 top-4 h-6 w-6 object-contain opacity-90"
          />
          <span className="absolute right-4 top-4 rounded-full border border-[#d6b894]/25 bg-[#2c2119] px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#e5cfb1]">
            NEW
          </span>

          <div className="mt-2 flex h-12 w-12 items-center justify-center rounded-xl border border-indigo-400/35 bg-indigo-950/50 text-indigo-300">
            <Smartphone className="h-6 w-6" />
          </div>

          <h2 className="mt-4 font-display text-lg font-bold text-[#f7ead8]">
            iOS Panel
          </h2>
          <p className="mt-1.5 font-mono text-xs tabular-nums text-[#cdb79d]">
            1 Day - ₹195 / 3 Days - ₹465 / 7 Days - ₹945
          </p>
          <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#9e8b76]">
            iOS access plans with secure auto delivery
          </p>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate('ios');
            }}
            className="champagne-btn mt-5 inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold whitespace-nowrap"
          >
            <span>Buy Now</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Card 3: Panel Gameplay */}
        <div
          onClick={() => onNavigate('gameplay')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && onNavigate('gameplay')}
          className="store-card-interactive group relative flex cursor-pointer flex-col items-center rounded-2xl p-6 text-center"
        >
          <img
            src={STORE_LOGO_URL}
            alt="Devil Store"
            referrerPolicy="no-referrer"
            className="absolute left-4 top-4 h-6 w-6 object-contain opacity-90"
          />
          <span className="absolute right-4 top-4 rounded-full border border-[#d6b894]/25 bg-[#2c2119] px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#e5cfb1]">
            LIVE
          </span>

          <div className="mt-2 flex h-12 w-12 items-center justify-center rounded-xl border border-rose-500/35 bg-rose-950/45 text-rose-400">
            <Play className="h-5 w-5 fill-current" />
          </div>

          <h2 className="mt-4 font-display text-lg font-bold text-[#f7ead8]">
            Panel Gameplay
          </h2>
          <p className="mt-1.5 text-xs font-medium text-[#cdb79d]">
            Watch Live Action
          </p>
          <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#9e8b76]">
            Smooth gameplay & performance preview
          </p>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate('gameplay');
            }}
            className="champagne-btn mt-5 inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold whitespace-nowrap"
          >
            <span>Watch Now</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Card 4: Proofs */}
        <div
          onClick={() => onNavigate('proofs')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && onNavigate('proofs')}
          className="store-card-interactive group relative flex cursor-pointer flex-col items-center rounded-2xl p-6 text-center"
        >
          <img
            src={STORE_LOGO_URL}
            alt="Devil Store"
            referrerPolicy="no-referrer"
            className="absolute left-4 top-4 h-6 w-6 object-contain opacity-90"
          />
          <span className="absolute right-4 top-4 rounded-full border border-emerald-500/30 bg-emerald-950/50 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-emerald-300">
            VERIFIED
          </span>

          <div className="mt-2 flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-500/35 bg-emerald-950/50 text-emerald-400">
            <ShieldCheck className="h-6 w-6" />
          </div>

          <h2 className="mt-4 font-display text-lg font-bold text-[#f7ead8]">
            Proofs
          </h2>
          <p className="mt-1.5 text-xs font-medium text-[#cdb79d]">
            Verified Customer Media ({proofCount})
          </p>
          <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#9e8b76]">
            Verified payment & instant key delivery proof gallery
          </p>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate('proofs');
            }}
            className="champagne-btn mt-5 inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold whitespace-nowrap"
          >
            <span>View Proofs</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </section>

      {/* Trust & Guarantee Strip */}
      <section className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="store-card flex items-center justify-center gap-3 rounded-xl px-4 py-3.5">
          <Users className="h-4 w-4 shrink-0 text-amber-400" />
          <span className="text-xs font-semibold text-[#f5efe8] sm:text-sm tabular-nums">
            7,297+ Happy Customers
          </span>
        </div>

        <div className="store-card flex items-center justify-center gap-3 rounded-xl px-4 py-3.5">
          <Clock className="h-4 w-4 shrink-0 text-[#d8bc95]" />
          <span className="text-xs font-semibold text-[#f5efe8] sm:text-sm">
            24/7 Support
          </span>
        </div>

        <div className="store-card flex items-center justify-center gap-3 rounded-xl px-4 py-3.5">
          <Truck className="h-4 w-4 shrink-0 text-sky-400" />
          <span className="text-xs font-semibold text-[#f5efe8] sm:text-sm">
            Instant Delivery
          </span>
        </div>

        <div className="store-card flex items-center justify-center gap-3 rounded-xl px-4 py-3.5">
          <Sparkles className="h-4 w-4 shrink-0 text-amber-400" />
          <span className="text-xs font-semibold text-[#f5efe8] sm:text-sm">
            Tested & Active
          </span>
        </div>
      </section>
    </div>
  );
}
