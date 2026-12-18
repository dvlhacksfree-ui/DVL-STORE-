import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardPaste,
  Copy,
  Download,
  ExternalLink,
  KeyRound,
  Maximize2,
  Minimize2,
  RotateCcw,
  Smartphone,
  Timer,
  X,
} from 'lucide-react';
import { DEFAULT_SCANNER_QR_URL, PanelPlan, STORE_LOGO_URL } from '../data/storeData';
import { buildUpiLinks, decodeUpiFromImage, downloadQrImage } from '../utils/upiQr';

interface PaymentModalProps {
  plan: PanelPlan | null;
  repurchaseRemainingSec: number;
  onClose: () => void;
  onOrderConfirmed: (plan: PanelPlan, utr: string, licenseKey: string) => void;
}

type PaymentStep = 'scan' | 'success';

const UTR_UNLOCK_DELAY_SEC = 30;

export default function PaymentModal({
  plan,
  repurchaseRemainingSec,
  onClose,
  onOrderConfirmed,
}: PaymentModalProps) {
  const [secondsLeft, setSecondsLeft] = useState(299);
  const [unlockSecondsLeft, setUnlockSecondsLeft] = useState(UTR_UNLOCK_DELAY_SEC);
  const [utrUnlocked, setUtrUnlocked] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [step, setStep] = useState<PaymentStep>('scan');
  const [utrInput, setUtrInput] = useState('');
  const [pastedStatus, setPastedStatus] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [generatedKey, setGeneratedKey] = useState('');
  const [copied, setCopied] = useState(false);
  const [qrDownloaded, setQrDownloaded] = useState(false);
  const [decodedUpi, setDecodedUpi] = useState<{ pa: string; pn: string } | null>(null);
  const utrInputRef = useRef<HTMLInputElement | null>(null);
  const autoConfirmTimeoutRef = useRef<number | null>(null);

  const activeQrUrl = DEFAULT_SCANNER_QR_URL;

  useEffect(() => {
    let active = true;
    decodeUpiFromImage(activeQrUrl).then((info) => {
      if (active && info && info.pa) {
        setDecodedUpi({ pa: info.pa, pn: info.pn || 'Devil Store' });
      } else if (active) {
        setDecodedUpi(null);
      }
    });
    return () => {
      active = false;
    };
  }, [activeQrUrl]);

  useEffect(() => {
    if (!plan) return;
    setSecondsLeft(299);
    setUnlockSecondsLeft(UTR_UNLOCK_DELAY_SEC);
    setUtrUnlocked(false);
    setIsMinimized(false);
    setStep('scan');
    setUtrInput('');
    setPastedStatus(false);
    setErrorMsg('');
    setGeneratedKey('');
    setCopied(false);
    setQrDownloaded(false);

    return () => {
      if (autoConfirmTimeoutRef.current) {
        window.clearTimeout(autoConfirmTimeoutRef.current);
      }
    };
  }, [plan]);

  useEffect(() => {
    if (!plan || step === 'success') return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
      setUnlockSecondsLeft((prev) => {
        if (prev <= 1) {
          setUtrUnlocked(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [plan, step]);

  if (!plan) return null;

  const formatClock = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleMinimize = () => {
    setIsMinimized(true);
    setUtrUnlocked(true);
    setUnlockSecondsLeft(0);
  };

  const handleDownloadQr = async () => {
    await downloadQrImage(activeQrUrl, 'devil-store-upi-qr.png');
    setQrDownloaded(true);
    window.setTimeout(() => setQrDownloaded(false), 2000);
  };

  const resolvedUpiId = decodedUpi?.pa || '';
  const resolvedMerchantName = decodedUpi?.pn || 'Devil Store';
  const upiLinks = resolvedUpiId
    ? buildUpiLinks({
        pa: resolvedUpiId,
        pn: resolvedMerchantName,
        amount: plan.price,
        note: `Devil Store - ${plan.durationLabel}`,
      })
    : null;

  const handleUpiRedirectClick = () => {
    setUtrUnlocked(true);
    setUnlockSecondsLeft(0);
  };

  const completeOrderWithUtr = (rawUtr: string) => {
    const cleaned = rawUtr.trim();
    if (cleaned.length < 4) {
      setErrorMsg('Please paste a valid UTR / Transaction ID from your clipboard.');
      return;
    }
    const prefix = plan.platform === 'Android' ? 'DEVIL-AND' : 'DEVIL-IOS';
    const randomCode = Math.random().toString(36).substring(2, 6).toUpperCase();
    const suffix = cleaned.replace(/[^a-zA-Z0-9]/g, '').slice(-4).toUpperCase() || 'LIVE';
    const licenseKey = `${prefix}-${randomCode}-${suffix}`;

    setGeneratedKey(licenseKey);
    setErrorMsg('');
    setStep('success');
    onOrderConfirmed(plan, cleaned, licenseKey);
  };

  const handlePasteFromClipboard = async () => {
    setErrorMsg('');
    try {
      if (!navigator.clipboard || !navigator.clipboard.readText) {
        utrInputRef.current?.focus();
        setErrorMsg('Long-press the UTR box and tap Paste (keyboard typing disabled).');
        return;
      }
      const text = await navigator.clipboard.readText();
      const cleaned = text.trim();
      if (!cleaned) {
        utrInputRef.current?.focus();
        setErrorMsg('Clipboard is empty. Copy your UTR number first, then paste.');
        return;
      }
      setUtrInput(cleaned);
      setPastedStatus(true);
      if (cleaned.length >= 4) {
        if (autoConfirmTimeoutRef.current) {
          window.clearTimeout(autoConfirmTimeoutRef.current);
        }
        autoConfirmTimeoutRef.current = window.setTimeout(() => {
          completeOrderWithUtr(cleaned);
        }, 450);
      }
    } catch {
      utrInputRef.current?.focus();
      setErrorMsg('Long-press or Ctrl+V inside the UTR box to paste (typing disabled).');
    }
  };

  const handleInputPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pastedText = e.clipboardData.getData('text').trim();
    if (!pastedText) return;
    e.preventDefault();
    setUtrInput(pastedText);
    setErrorMsg('');
    setPastedStatus(true);
    if (pastedText.length >= 4) {
      if (autoConfirmTimeoutRef.current) {
        window.clearTimeout(autoConfirmTimeoutRef.current);
      }
      autoConfirmTimeoutRef.current = window.setTimeout(() => {
        completeOrderWithUtr(pastedText);
      }, 450);
    }
  };

  const handleBlockTypingKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const isPasteShortcut =
      ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'v') ||
      (e.shiftKey && e.key === 'Insert');
    const isNavKey = [
      'Tab',
      'Escape',
      'ArrowLeft',
      'ArrowRight',
      'Home',
      'End',
    ].includes(e.key);

    if (!isPasteShortcut && !isNavKey) {
      e.preventDefault();
      setErrorMsg('Keyboard typing is not allowed—only Paste UTR from clipboard.');
    }
  };

  const handleCopyKey = () => {
    if (!generatedKey) return;
    navigator.clipboard?.writeText(generatedKey).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const handleRepurchase = () => {
    if (repurchaseRemainingSec > 0) return;
    setStep('scan');
    setUtrInput('');
    setPastedStatus(false);
    setErrorMsg('');
    setSecondsLeft(299);
    setUnlockSecondsLeft(UTR_UNLOCK_DELAY_SEC);
    setUtrUnlocked(false);
    setIsMinimized(false);
  };

  // Floating Minimized Payment Pill
  if (isMinimized && step === 'scan') {
    return (
      <div className="fixed bottom-5 left-4 z-50 flex items-center gap-2 rounded-2xl border border-[#d6b894]/40 bg-[#1c130d]/95 px-3.5 py-2.5 shadow-2xl backdrop-blur-md">
        <img
          src={STORE_LOGO_URL}
          alt="Devil Store"
          referrerPolicy="no-referrer"
          className="h-7 w-7 object-contain shrink-0"
        />
        <button
          type="button"
          onClick={() => setIsMinimized(false)}
          className="flex items-center gap-2 text-left"
        >
          <div>
            <p className="text-xs font-bold text-[#fff5e8]">
              Resume Payment · ₹{plan.price}
            </p>
            <p className="font-mono text-[10px] text-emerald-300 tabular-nums">
              Tap to paste UTR · {formatClock(secondsLeft)}
            </p>
          </div>
          <span className="champagne-btn inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold">
            <Maximize2 className="h-3 w-3" />
            <span>Open</span>
          </span>
        </button>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative my-auto w-full max-w-sm rounded-3xl border border-[#d6b894]/25 bg-gradient-to-b from-[#2c1f16] via-[#1c130d] to-[#140e0a] p-5 sm:p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute right-4 top-4 flex items-center gap-1.5">
          {step === 'scan' && (
            <button
              type="button"
              onClick={handleMinimize}
              aria-label="Minimize payment window"
              title="Minimize window to complete UPI payment"
              className="flex h-8 items-center gap-1 rounded-full bg-white/10 px-2.5 text-[11px] font-medium text-[#e8d5bc] hover:bg-white/20 transition-colors"
            >
              <Minimize2 className="h-3.5 w-3.5" />
              <span>Minimize</span>
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close payment modal"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-[#e8d5bc] hover:bg-white/20 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {step === 'scan' && (
          <div className="text-center">
            <div className="mx-auto mb-1.5 flex items-center justify-center gap-2">
              <img
                src={STORE_LOGO_URL}
                alt="Devil Store Logo"
                referrerPolicy="no-referrer"
                className="h-8 w-8 object-contain"
              />
            </div>

            <h2 className="font-display text-xl font-bold text-[#fff5e8]">
              Complete Payment
            </h2>
            <p className="mt-1 text-xs font-medium text-[#e5cfb1]">
              {plan.durationLabel} — {plan.platform} Panel
            </p>
            <p className="mt-0.5 text-[11px] text-[#a89480]">
              Validity: {plan.validity} · Amount: ₹{plan.price}
            </p>

            {/* Scanner QR Container */}
            <div className="mx-auto mt-3 w-full max-w-[195px] overflow-hidden rounded-2xl border-2 border-[#6c5440] bg-[#1f1f1f] p-2 shadow-inner">
              <img
                src={activeQrUrl}
                alt="Devil Store Payment QR Scanner"
                referrerPolicy="no-referrer"
                className="mx-auto aspect-square w-full rounded-xl object-contain"
              />
            </div>

            {/* Download QR Button Only */}
            <div className="mt-2.5 flex items-center justify-center">
              <button
                type="button"
                onClick={handleDownloadQr}
                className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-950/50 px-4 py-1.5 text-xs font-semibold text-emerald-300 hover:border-emerald-400/60 transition-colors"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{qrDownloaded ? 'QR Downloaded!' : 'Download QR'}</span>
              </button>
            </div>

            {/* Pay Directly via UPI Apps Redirect Section */}
            <div className="mt-3 rounded-2xl border border-[#d6b894]/15 bg-[#140e0a] p-2.5">
              <p className="mb-2 flex items-center justify-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-[#cbb79e]">
                <Smartphone className="h-3 w-3 text-[#d8bc95]" />
                <span>Pay Directly via UPI App</span>
              </p>

              {upiLinks ? (
                <div className="grid grid-cols-2 gap-1.5">
                  <a
                    href={upiLinks.gpay}
                    onClick={handleUpiRedirectClick}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#d6b894]/20 bg-[#1f1610] px-2.5 py-2 text-[11px] font-semibold text-[#f5efe8] hover:border-[#d6b894]/45 hover:bg-[#2a1e16] transition-colors"
                  >
                    <span>GPay</span>
                    <ExternalLink className="h-2.5 w-2.5 text-[#d8bc95]" />
                  </a>
                  <a
                    href={upiLinks.phonepe}
                    onClick={handleUpiRedirectClick}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#d6b894]/20 bg-[#1f1610] px-2.5 py-2 text-[11px] font-semibold text-[#f5efe8] hover:border-[#d6b894]/45 hover:bg-[#2a1e16] transition-colors"
                  >
                    <span>PhonePe</span>
                    <ExternalLink className="h-2.5 w-2.5 text-[#d8bc95]" />
                  </a>
                  <a
                    href={upiLinks.paytm}
                    onClick={handleUpiRedirectClick}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#d6b894]/20 bg-[#1f1610] px-2.5 py-2 text-[11px] font-semibold text-[#f5efe8] hover:border-[#d6b894]/45 hover:bg-[#2a1e16] transition-colors"
                  >
                    <span>Paytm</span>
                    <ExternalLink className="h-2.5 w-2.5 text-[#d8bc95]" />
                  </a>
                  <a
                    href={upiLinks.upi}
                    onClick={handleUpiRedirectClick}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#d6b894]/20 bg-[#1f1610] px-2.5 py-2 text-[11px] font-semibold text-[#f5efe8] hover:border-[#d6b894]/45 hover:bg-[#2a1e16] transition-colors"
                  >
                    <span>Other UPI</span>
                    <ExternalLink className="h-2.5 w-2.5 text-[#d8bc95]" />
                  </a>
                </div>
              ) : (
                <p className="text-[11px] text-[#9e8b76]">
                  Download QR above and scan in GPay, PhonePe, or Paytm to pay ₹{plan.price}.
                </p>
              )}
            </div>

            {/* Countdown Timer */}
            <div className="mt-2.5 flex items-center justify-center gap-1.5 font-mono text-xs font-semibold text-amber-300 tabular-nums">
              <Timer className="h-3.5 w-3.5" />
              <span>Expiring in: {formatClock(secondsLeft)}</span>
            </div>

            <div className="mt-1 flex items-center justify-center gap-1.5 text-[11px] font-medium text-amber-400">
              <AlertTriangle className="h-3.5 w-3.5" />
              <span>Do not close this window</span>
            </div>

            {/* Locked State Before Minimize / UPI Redirect or 30s Delay */}
            {!utrUnlocked ? (
              <div className="mt-3 rounded-2xl border border-[#d6b894]/20 bg-[#120c09] p-3 text-center">
                <p className="text-xs font-semibold text-[#f5efe8]">
                  Pay ₹{plan.price} First
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-[#a89480]">
                  Minimize or choose a UPI app above, or wait{' '}
                  <span className="font-mono font-bold text-amber-300 tabular-nums">
                    {unlockSecondsLeft}s
                  </span>{' '}
                  to unlock the UTR paste box.
                </p>
                <button
                  type="button"
                  onClick={handleMinimize}
                  className="champagne-btn mt-2.5 inline-flex w-full items-center justify-center gap-2 rounded-xl py-2 text-xs font-bold"
                >
                  <Minimize2 className="h-3.5 w-3.5" />
                  <span>Minimize & Pay via UPI</span>
                </button>
              </div>
            ) : (
              /* Paste-Only UTR Box (Unlocked after Minimize, UPI Redirect, or 30s) */
              <div className="mt-3 rounded-2xl border border-[#d6b894]/20 bg-[#120c09] p-3 text-left">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="utr-direct-input"
                    className="text-[11px] font-semibold text-[#e5cfb1]"
                  >
                    Paste UTR ID (Paste Only)
                  </label>
                  <button
                    type="button"
                    onClick={handlePasteFromClipboard}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#d6b894]/30 bg-[#241a13] px-2.5 py-1 text-[11px] font-semibold text-[#f1dec4] hover:border-[#d6b894]/60 transition-colors"
                  >
                    <ClipboardPaste className="h-3 w-3" />
                    <span>Paste UTR</span>
                  </button>
                </div>

                <div className="relative mt-2">
                  <input
                    ref={utrInputRef}
                    id="utr-direct-input"
                    type="text"
                    inputMode="none"
                    value={utrInput}
                    onPaste={handleInputPaste}
                    onKeyDown={handleBlockTypingKeyDown}
                    onBeforeInput={(e) => e.preventDefault()}
                    onChange={() => {
                      // Typing disallowed; updates handled via Paste UTR / onPaste only
                    }}
                    placeholder="Tap 'Paste UTR' or paste here..."
                    className="w-full rounded-xl border border-[#d6b894]/25 bg-[#1b130e] px-3 py-2 pr-12 font-mono text-xs text-[#fff5e8] placeholder:text-[#786554] focus:border-[#d8bc95] focus:outline-none select-all"
                  />
                  {utrInput && (
                    <button
                      type="button"
                      onClick={() => {
                        setUtrInput('');
                        setPastedStatus(false);
                        setErrorMsg('');
                      }}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] font-semibold text-[#a89480] hover:text-[#fff5e8]"
                    >
                      Clear
                    </button>
                  )}
                </div>

                <p className="mt-1 text-[10px] text-[#8f7c68]">
                  Keyboard typing disabled — paste UTR directly from clipboard.
                </p>

                {pastedStatus && (
                  <p className="mt-1.5 flex items-center gap-1 text-[11px] font-semibold text-emerald-400">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                    <span>UTR pasted successfully! Verifying payment...</span>
                  </p>
                )}

                {errorMsg && (
                  <p className="mt-1.5 text-[11px] text-rose-400">{errorMsg}</p>
                )}
              </div>
            )}

            {/* Primary & Cancel Actions */}
            <div className="mt-3 space-y-2">
              {utrUnlocked && (
                <button
                  type="button"
                  onClick={() => completeOrderWithUtr(utrInput)}
                  className="champagne-btn w-full rounded-xl py-2.5 text-sm font-bold"
                >
                  Confirm Payment
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="w-full rounded-xl border border-[#d6b894]/20 bg-[#221811] py-2 text-xs font-medium text-[#e5cfb1] hover:bg-[#2c2017] transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {step === 'success' && (
          <div className="text-center">
            <div className="mx-auto flex items-center justify-center gap-2">
              <img
                src={STORE_LOGO_URL}
                alt="Devil Store Logo"
                referrerPolicy="no-referrer"
                className="h-9 w-9 object-contain"
              />
            </div>

            <div className="mx-auto mt-2 flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-500/40 bg-emerald-950/60 text-emerald-400">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h2 className="mt-3 font-display text-xl font-bold text-[#fff5e8]">
              Payment Successful!
            </h2>
            <p className="mt-1 text-xs text-[#a89480]">
              {plan.durationLabel} — {plan.platform} Panel (₹{plan.price})
            </p>
            <p className="mt-1 font-mono text-[11px] text-emerald-300">
              UTR Verified: {utrInput}
            </p>

            <div className="mt-4 rounded-2xl border border-emerald-500/30 bg-[#120d0a] p-4">
              <div className="flex items-center justify-center gap-1.5 text-[11px] font-semibold text-emerald-300">
                <KeyRound className="h-3.5 w-3.5" />
                <span>YOUR LICENSE KEY</span>
              </div>
              <p className="mt-2 font-mono text-sm font-bold tracking-wider text-[#fff5e8] select-all">
                {generatedKey}
              </p>
              <button
                type="button"
                onClick={handleCopyKey}
                className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-[#d6b894]/25 bg-[#241a13] px-3 py-1.5 text-xs font-medium text-[#e5cfb1] hover:bg-[#31241b]"
              >
                <Copy className="h-3.5 w-3.5" />
                <span>{copied ? 'Copied!' : 'Copy Key'}</span>
              </button>
            </div>

            <p className="mt-3 text-[11px] text-[#9e8b76]">
              Order saved to your Purchase History (bottom-right blue icon).
            </p>

            {/* 3-Minute Repurchase Cooldown Action */}
            <div className="mt-4 space-y-2.5">
              {repurchaseRemainingSec > 0 ? (
                <button
                  type="button"
                  disabled
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#d6b894]/20 bg-[#1a130e] py-2.5 font-mono text-xs font-semibold text-[#a89480] tabular-nums opacity-85 cursor-not-allowed"
                >
                  <Timer className="h-3.5 w-3.5 text-amber-400" />
                  <span>Repurchase in {formatClock(repurchaseRemainingSec)}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleRepurchase}
                  className="champagne-btn inline-flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-bold"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Repurchase Plan</span>
                </button>
              )}

              <button
                type="button"
                onClick={onClose}
                className="w-full rounded-xl border border-[#d6b894]/20 bg-[#221811] py-2.5 text-xs font-medium text-[#e5cfb1] hover:bg-[#2c2017]"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
