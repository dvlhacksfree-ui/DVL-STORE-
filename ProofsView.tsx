import { useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  Plus,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react';
import { ProofItem, STORE_LOGO_URL } from '../data/storeData';

interface ProofsViewProps {
  proofs: ProofItem[];
  onAddProof: (proof: ProofItem) => void;
  onBack: () => void;
}

type ProofFilter = 'all' | 'payment' | 'delivery';

export default function ProofsView({ proofs, onAddProof, onBack }: ProofsViewProps) {
  const [filter, setFilter] = useState<ProofFilter>('all');
  const [selectedProof, setSelectedProof] = useState<ProofItem | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const filtered = proofs.filter((item) => {
    if (filter === 'all') return true;
    return item.category === filter;
  });

  const handleUploadProof = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const newProof: ProofItem = {
          id: `custom-proof-${Date.now()}`,
          title: 'Customer Payment Proof',
          subtitle: 'Uploaded store verification screenshot',
          category: 'payment',
          timestamp: 'Just Now · Verified',
          planName: 'Devil Store Order',
          customerHandle: 'Verified Customer',
          imageUrl: reader.result,
        };
        onAddProof(newProof);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className="mx-auto max-w-5xl px-4 pb-24 pt-6 sm:px-6 sm:pt-10">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-lg border border-[#d6b894]/20 bg-[#18120e] px-3.5 py-2 text-xs font-medium text-[#d8c4ac] hover:border-[#d6b894]/40 hover:text-[#fff5e9] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Store</span>
        </button>

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#d6b894]/25 bg-[#1b140f] px-3.5 py-2 text-xs font-semibold text-[#e8d5bc] hover:border-[#d6b894]/50 transition-colors"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Add Proof</span>
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleUploadProof}
          className="hidden"
        />
      </div>

      {/* Header */}
      <div className="mt-6 text-center">
        <div className="flex items-center justify-center gap-3">
          <img
            src={STORE_LOGO_URL}
            alt="Devil Store Logo"
            referrerPolicy="no-referrer"
            className="h-12 w-12 object-contain drop-shadow-[0_4px_12px_rgba(216,188,149,0.22)]"
          />
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-500/35 bg-emerald-950/50 text-emerald-400">
            <ShieldCheck className="h-6 w-6" />
          </div>
        </div>

        <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#fff5e8] sm:text-4xl">
          PROOFS
        </h1>
        <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-[#a89480]">
          Verified Devil Store proof gallery with customer payment confirmations and instant key deliveries.
        </p>

        <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-950/45 px-4 py-1.5 text-xs font-semibold text-emerald-300 tabular-nums">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
          <span>{proofs.length} verified proofs</span>
        </div>

        {/* Interactive Filter Tabs */}
        <div className="mt-6 inline-flex items-center gap-1 rounded-xl border border-[#d6b894]/15 bg-[#17110d] p-1">
          {[
            { id: 'all', label: 'All Proofs' },
            { id: 'payment', label: 'UPI Receipts' },
            { id: 'delivery', label: 'Key Deliveries' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id as ProofFilter)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                filter === tab.id
                  ? 'bg-[#e8d5bc] text-[#19110a]'
                  : 'text-[#b5a390] hover:text-[#fff5e8]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Proof Cards Grid */}
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <div
            key={item.id}
            onClick={() => setSelectedProof(item)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && setSelectedProof(item)}
            className="store-card-interactive group flex cursor-pointer flex-col overflow-hidden rounded-2xl"
          >
            {/* Visual Media / Authentic UPI Receipt Preview */}
            {item.imageUrl ? (
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#121214]">
                <img
                  src={STORE_LOGO_URL}
                  alt="Devil Store"
                  referrerPolicy="no-referrer"
                  className="absolute left-3 top-3 z-10 h-7 w-7 object-contain drop-shadow"
                />
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
                <div className="absolute left-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-black/75 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                  <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                  <span>VERIFIED</span>
                </div>
              </div>
            ) : (
              <div className="relative flex aspect-[4/5] flex-col justify-between bg-[#14100d] p-4">
                {/* Simulated WhatsApp / UPI Delivery Card */}
                <div className="flex items-center justify-between text-[11px] text-[#9e8b76]">
                  <span className="font-mono">{item.customerHandle}</span>
                  <span>{item.timestamp}</span>
                </div>

                {/* UPI Transaction White Receipt Slip */}
                <div className="my-auto rounded-xl bg-white p-4 text-slate-900 shadow-lg">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600 text-[10px] font-bold text-white">
                        ✓
                      </span>
                      <div>
                        <p className="text-[11px] font-bold text-slate-900">
                          Transaction Successful
                        </p>
                        <p className="text-[10px] text-slate-500">{item.method}</p>
                      </div>
                    </div>
                    <span className="font-mono text-sm font-extrabold text-slate-900 tabular-nums">
                      {item.amount}
                    </span>
                  </div>

                  <div className="mt-3 space-y-1.5 text-[11px]">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Paid to</span>
                      <span className="font-semibold text-slate-800">Devil Store</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Order</span>
                      <span className="font-medium text-slate-700 truncate max-w-[140px]">
                        {item.planName}
                      </span>
                    </div>
                    {item.utrMasked && (
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500">UTR Ref</span>
                        <span className="font-mono text-[10px] text-slate-600">
                          {item.utrMasked}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="mt-3 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-[10px] font-semibold text-emerald-700">
                    License key delivered automatically
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-950/60 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                    <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                    <span>VERIFIED</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] text-[#cbb79e]">
                    <Smartphone className="h-3 w-3" />
                    <span>Instant Key</span>
                  </span>
                </div>
              </div>
            )}

            {/* Footer */}
            <div className="flex items-center justify-between gap-2 border-t border-[#d6b894]/10 bg-[#17110d] px-4 py-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src={STORE_LOGO_URL}
                  alt="Devil Store"
                  referrerPolicy="no-referrer"
                  className="h-6 w-6 object-contain shrink-0"
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[#f7ead8]">
                    {item.title}
                  </p>
                  <p className="truncate text-xs text-[#9e8b76]">{item.planName}</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[#d8bc95] whitespace-nowrap shrink-0">
                <Eye className="h-3.5 w-3.5" />
                <span>Tap to view</span>
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedProof && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProof(null)}
        >
          <div
            className="store-card relative w-full max-w-md overflow-hidden rounded-2xl p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProof(null)}
              aria-label="Close proof preview"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#2a1f18] text-[#e5cfb1] hover:bg-[#3a2c22]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="pr-8">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>VERIFIED PROOF</span>
              </span>
              <h3 className="mt-1 font-display text-lg font-bold text-[#fff5e8]">
                {selectedProof.title}
              </h3>
              <p className="mt-1 text-xs text-[#a89480]">{selectedProof.subtitle}</p>
            </div>

            {selectedProof.imageUrl ? (
              <div className="mt-4 overflow-hidden rounded-xl border border-[#d6b894]/15 bg-black">
                <img
                  src={selectedProof.imageUrl}
                  alt={selectedProof.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[60vh] w-full object-contain"
                />
              </div>
            ) : (
              <div className="mt-4 rounded-xl bg-white p-5 text-slate-900">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                      Payment Confirmed
                    </p>
                    <p className="text-sm font-bold text-slate-900">
                      {selectedProof.method}
                    </p>
                  </div>
                  <p className="font-mono text-2xl font-extrabold text-slate-900 tabular-nums">
                    {selectedProof.amount}
                  </p>
                </div>

                <div className="mt-4 space-y-2.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Merchant</span>
                    <span className="font-semibold text-slate-900">Devil Store</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Plan Purchased</span>
                    <span className="font-semibold text-slate-900">{selectedProof.planName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Buyer</span>
                    <span className="font-mono text-slate-700">{selectedProof.customerHandle}</span>
                  </div>
                  {selectedProof.utrMasked && (
                    <div className="flex justify-between">
                      <span className="text-slate-500">Reference ID</span>
                      <span className="font-mono text-slate-700">{selectedProof.utrMasked}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-slate-500">Time</span>
                    <span className="text-slate-700">{selectedProof.timestamp}</span>
                  </div>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => setSelectedProof(null)}
              className="mt-4 w-full rounded-xl border border-[#d6b894]/25 bg-[#1b140f] py-2.5 text-xs font-semibold text-[#e5cfb1] hover:bg-[#261c15]"
            >
              Close Preview
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
