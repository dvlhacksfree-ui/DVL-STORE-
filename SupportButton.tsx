import { useState } from 'react';
import {
  CheckCircle2,
  Copy,
  History,
  MessageCircle,
  RotateCcw,
  Send,
  ShieldCheck,
  Timer,
  X,
} from 'lucide-react';
import { PurchaseRecord, STORE_LOGO_URL } from '../data/storeData';

interface SupportButtonProps {
  purchaseHistory: PurchaseRecord[];
  repurchaseRemainingSec: number;
  onRepurchaseOrder: (record: PurchaseRecord) => void;
}

type DrawerTab = 'history' | 'support';

export default function SupportButton({
  purchaseHistory,
  repurchaseRemainingSec,
  onRepurchaseOrder,
}: SupportButtonProps) {
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<DrawerTab>('history');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const formatClock = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleCopy = (id: string, key: string) => {
    navigator.clipboard?.writeText(key).catch(() => {});
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1600);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Open Purchase History and Support"
        className="fixed bottom-5 right-5 z-40 flex h-13 w-13 items-center justify-center rounded-full bg-sky-500 text-white shadow-lg shadow-sky-500/30 hover:bg-sky-400 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
      >
        {open ? (
          <X className="h-5 w-5" />
        ) : (
          <Send className="h-5 w-5 -translate-x-0.5 translate-y-0.5" />
        )}

        {!open && purchaseHistory.length > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-emerald-500 px-1 font-mono text-[10px] font-bold text-white shadow">
            {purchaseHistory.length}
          </span>
        )}
      </button>

      {open && (
        <div className="store-card fixed bottom-20 right-5 z-40 w-80 max-w-[calc(100vw-2.5rem)] rounded-2xl p-4 shadow-2xl">
          {/* Segmented Tabs: Purchase History & Support */}
          <div className="flex items-center gap-1 rounded-xl border border-[#d6b894]/15 bg-[#120c09] p-1">
            <button
              type="button"
              onClick={() => setActiveTab('history')}
              className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold transition-colors ${
                activeTab === 'history'
                  ? 'bg-[#e8d5bc] text-[#19110a]'
                  : 'text-[#b5a390] hover:text-[#fff5e8]'
              }`}
            >
              <History className="h-3.5 w-3.5" />
              <span>History ({purchaseHistory.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('support')}
              className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold transition-colors ${
                activeTab === 'support'
                  ? 'bg-[#e8d5bc] text-[#19110a]'
                  : 'text-[#b5a390] hover:text-[#fff5e8]'
              }`}
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Support</span>
            </button>
          </div>

          {activeTab === 'history' && (
            <div className="mt-3">
              {purchaseHistory.length === 0 ? (
                <div className="rounded-xl border border-[#d6b894]/15 bg-[#120c09] px-4 py-6 text-center">
                  <History className="mx-auto h-6 w-6 text-[#8e7a66]" />
                  <p className="mt-2 text-xs font-semibold text-[#e5cfb1]">
                    No Purchase History Yet
                  </p>
                  <p className="mt-1 text-[11px] text-[#9e8b76]">
                    Complete a panel purchase with your UTR to see your orders and keys here.
                  </p>
                </div>
              ) : (
                <div className="max-h-72 space-y-2.5 overflow-y-auto pr-1">
                  {purchaseHistory.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl border border-[#d6b894]/15 bg-[#120c09] p-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <img
                            src={STORE_LOGO_URL}
                            alt="Devil Store"
                            referrerPolicy="no-referrer"
                            className="h-5 w-5 object-contain shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="truncate text-xs font-bold text-[#fff5e8]">
                              {item.durationLabel} · {item.platform}
                            </p>
                            <p className="mt-0.5 text-[10px] text-[#9e8b76]">
                              {new Date(item.purchasedAt).toLocaleString([], {
                                day: '2-digit',
                                month: 'short',
                                hour: '2-digit',
                                minute: '2-digit',
                              })}
                            </p>
                          </div>
                        </div>
                        <span className="font-mono text-xs font-bold text-emerald-400 tabular-nums shrink-0">
                          ₹{item.price}
                        </span>
                      </div>

                      <div className="mt-2 flex items-center justify-between gap-2 rounded-lg bg-[#1a130e] px-2.5 py-1.5">
                        <span className="truncate font-mono text-[11px] font-semibold text-[#e5cfb1]">
                          {item.licenseKey}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopy(item.id, item.licenseKey)}
                          className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#d8bc95] hover:text-[#fff5e8] shrink-0"
                        >
                          <Copy className="h-3 w-3" />
                          <span>{copiedId === item.id ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>

                      <div className="mt-2 flex items-center justify-between gap-2 text-[10px]">
                        <span className="inline-flex items-center gap-1 font-mono text-emerald-400">
                          <CheckCircle2 className="h-3 w-3" />
                          <span>UTR: {item.utr}</span>
                        </span>

                        {repurchaseRemainingSec > 0 ? (
                          <span className="inline-flex items-center gap-1 font-mono text-amber-300 tabular-nums">
                            <Timer className="h-3 w-3" />
                            <span>{formatClock(repurchaseRemainingSec)}</span>
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              setOpen(false);
                              onRepurchaseOrder(item);
                            }}
                            className="inline-flex items-center gap-1 rounded-md bg-[#e8d5bc] px-2 py-0.5 font-semibold text-[#19110a] hover:brightness-105"
                          >
                            <RotateCcw className="h-2.5 w-2.5" />
                            <span>Repurchase</span>
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'support' && (
            <div className="mt-3">
              <div className="flex items-center gap-2.5">
                <img
                  src={STORE_LOGO_URL}
                  alt="Devil Store"
                  referrerPolicy="no-referrer"
                  className="h-9 w-9 object-contain shrink-0"
                />
                <div>
                  <h3 className="font-display text-sm font-bold text-[#fff5e8]">
                    Devil Store Support
                  </h3>
                  <p className="text-[11px] text-emerald-400">24/7 Live Assistance</p>
                </div>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-[#a89480]">
                Need help with Android or iOS panel setup, APK installation, or UTR verification? Reach our support desk directly.
              </p>

              <div className="mt-3 space-y-2 text-xs">
                <div className="flex items-center gap-2 rounded-xl border border-[#d6b894]/15 bg-[#120c09] px-3 py-2 text-[#e5cfb1]">
                  <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>Instant Key Help · Telegram Desk</span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}
