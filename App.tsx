import { useEffect, useState } from 'react';
import Header from './components/Header';
import HomeView from './components/HomeView';
import PanelPlansView from './components/PanelPlansView';
import ProofsView from './components/ProofsView';
import GameplayView from './components/GameplayView';
import PaymentModal from './components/PaymentModal';
import SupportButton from './components/SupportButton';
import {
  ANDROID_PLANS,
  INITIAL_PROOFS,
  IOS_PLANS,
  PanelPlan,
  ProofItem,
  PurchaseRecord,
  REPURCHASE_COOLDOWN_MS,
  STORE_LOGO_URL,
  StoreView,
} from './data/storeData';

const PROOFS_STORAGE_KEY = 'devil_store_proofs_v3';
const HISTORY_STORAGE_KEY = 'devil_store_history_v1';
const LAST_PURCHASE_KEY = 'devil_store_last_purchase_v1';

export default function App() {
  const [currentView, setCurrentView] = useState<StoreView>('home');
  const [selectedPlan, setSelectedPlan] = useState<PanelPlan | null>(null);

  const [proofs, setProofs] = useState<ProofItem[]>(() => {
    try {
      const saved = localStorage.getItem(PROOFS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback to defaults
    }
    return INITIAL_PROOFS;
  });

  const [purchaseHistory, setPurchaseHistory] = useState<PurchaseRecord[]>(() => {
    try {
      const saved = localStorage.getItem(HISTORY_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Fallback empty
    }
    return [];
  });

  const [lastPurchaseAt, setLastPurchaseAt] = useState<number>(() => {
    try {
      const raw = localStorage.getItem(LAST_PURCHASE_KEY);
      const parsed = raw ? Number(raw) : 0;
      return Number.isFinite(parsed) ? parsed : 0;
    } catch {
      return 0;
    }
  });

  const [repurchaseRemainingSec, setRepurchaseRemainingSec] = useState<number>(() => {
    if (!lastPurchaseAt) return 0;
    const diff = lastPurchaseAt + REPURCHASE_COOLDOWN_MS - Date.now();
    return diff > 0 ? Math.ceil(diff / 1000) : 0;
  });

  useEffect(() => {
    if (!lastPurchaseAt) {
      setRepurchaseRemainingSec(0);
      return;
    }
    const updateRemaining = () => {
      const diff = lastPurchaseAt + REPURCHASE_COOLDOWN_MS - Date.now();
      if (diff <= 0) {
        setRepurchaseRemainingSec(0);
      } else {
        setRepurchaseRemainingSec(Math.ceil(diff / 1000));
      }
    };
    updateRemaining();
    const id = window.setInterval(updateRemaining, 1000);
    return () => window.clearInterval(id);
  }, [lastPurchaseAt]);

  useEffect(() => {
    try {
      localStorage.setItem(PROOFS_STORAGE_KEY, JSON.stringify(proofs));
    } catch {
      // Ignore storage quota errors
    }
  }, [proofs]);

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(purchaseHistory));
    } catch {
      // Ignore storage quota errors
    }
  }, [purchaseHistory]);

  useEffect(() => {
    try {
      if (lastPurchaseAt > 0) {
        localStorage.setItem(LAST_PURCHASE_KEY, String(lastPurchaseAt));
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [lastPurchaseAt]);

  const handleAddProof = (proof: ProofItem) => {
    setProofs((prev) => [proof, ...prev]);
  };

  const handleOrderConfirmed = (plan: PanelPlan, utr: string, licenseKey: string) => {
    const now = Date.now();
    const newRecord: PurchaseRecord = {
      id: `order-${now}`,
      planId: plan.id,
      platform: plan.platform,
      durationLabel: plan.durationLabel,
      validity: plan.validity,
      price: plan.price,
      utr,
      licenseKey,
      purchasedAt: now,
    };
    setPurchaseHistory((prev) => [newRecord, ...prev]);
    setLastPurchaseAt(now);

    const masked =
      utr.length >= 6 ? `${utr.slice(0, 3)}••••${utr.slice(-3)}` : utr;
    const orderProof: ProofItem = {
      id: `proof-order-${now}`,
      title: 'Instant Delivery Proof',
      subtitle: 'Auto-verified payment and instant key delivery',
      category: 'payment',
      amount: `₹${plan.price}`,
      method: 'UPI Scanner',
      timestamp: 'Just Now · Verified',
      planName: `${plan.durationLabel} — ${plan.platform} Panel`,
      customerHandle: 'Devil Store Buyer',
      utrMasked: masked,
    };
    setProofs((prev) => [orderProof, ...prev]);
  };

  const handleRepurchaseFromHistory = (record: PurchaseRecord) => {
    const allPlans = [...ANDROID_PLANS, ...IOS_PLANS];
    const matched = allPlans.find((p) => p.id === record.planId);
    if (matched) {
      setSelectedPlan(matched);
    } else {
      setSelectedPlan({
        id: record.planId,
        platform: record.platform,
        durationLabel: record.durationLabel,
        validity: record.validity,
        price: record.price,
        features: ['Instant Key Delivery', '24/7 Support'],
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#0c0806] text-[#f5efe8] relative overflow-x-hidden">
      {/* Subtle warm radial background aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_at_top,rgba(196,154,104,0.16),transparent_70%)]"
      />

      <Header
        currentView={currentView}
        onNavigate={(view) => setCurrentView(view)}
      />

      <main className="relative z-10">
        {currentView === 'home' && (
          <HomeView
            onNavigate={(view) => {
              setCurrentView(view);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            proofCount={proofs.length}
          />
        )}

        {currentView === 'android' && (
          <PanelPlansView
            platform="Android"
            plans={ANDROID_PLANS}
            onBack={() => setCurrentView('home')}
            onSelectPlan={(plan) => setSelectedPlan(plan)}
          />
        )}

        {currentView === 'ios' && (
          <PanelPlansView
            platform="iOS"
            plans={IOS_PLANS}
            onBack={() => setCurrentView('home')}
            onSelectPlan={(plan) => setSelectedPlan(plan)}
          />
        )}

        {currentView === 'gameplay' && (
          <GameplayView
            onBack={() => setCurrentView('home')}
            onGoToPlatform={(platform) => {
              setCurrentView(platform === 'Android' ? 'android' : 'ios');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {currentView === 'proofs' && (
          <ProofsView
            proofs={proofs}
            onAddProof={handleAddProof}
            onBack={() => setCurrentView('home')}
          />
        )}
      </main>

      <footer className="relative z-10 border-t border-[#d6b894]/10 py-6 text-center text-xs text-[#857463]">
        <div className="inline-flex items-center justify-center gap-2">
          <img
            src={STORE_LOGO_URL}
            alt="Devil Store"
            referrerPolicy="no-referrer"
            className="h-5 w-5 object-contain"
          />
          <p>© {new Date().getFullYear()} Devil Store · #1 Trusted Panel Store</p>
        </div>
      </footer>

      <PaymentModal
        plan={selectedPlan}
        repurchaseRemainingSec={repurchaseRemainingSec}
        onClose={() => setSelectedPlan(null)}
        onOrderConfirmed={handleOrderConfirmed}
      />

      <SupportButton
        purchaseHistory={purchaseHistory}
        repurchaseRemainingSec={repurchaseRemainingSec}
        onRepurchaseOrder={handleRepurchaseFromHistory}
      />
    </div>
  );
}
