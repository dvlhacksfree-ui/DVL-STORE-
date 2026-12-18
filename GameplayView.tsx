import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Cpu,
  Crosshair,
  Pause,
  Play,
  PlayCircle,
  X,
} from 'lucide-react';
import { GAMEPLAY_CLIPS, GameplayClip, PanelPlatform, STORE_LOGO_URL } from '../data/storeData';

interface GameplayViewProps {
  onBack: () => void;
  onGoToPlatform: (platform: PanelPlatform) => void;
}

type ClipFilter = 'All' | PanelPlatform;

export default function GameplayView({ onBack, onGoToPlatform }: GameplayViewProps) {
  const [filter, setFilter] = useState<ClipFilter>('All');
  const [activeClip, setActiveClip] = useState<GameplayClip | null>(null);
  const [isPlayingPreview, setIsPlayingPreview] = useState(true);
  const [previewProgress, setPreviewProgress] = useState(18);
  const [showHudOverlay, setShowHudOverlay] = useState(true);

  useEffect(() => {
    if (!activeClip || !isPlayingPreview) return;
    const id = window.setInterval(() => {
      setPreviewProgress((prev) => (prev >= 100 ? 0 : prev + 2));
    }, 250);
    return () => window.clearInterval(id);
  }, [activeClip, isPlayingPreview]);

  const filteredClips = GAMEPLAY_CLIPS.filter((clip) =>
    filter === 'All' ? true : clip.platform === filter
  );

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

      {/* Header */}
      <div className="mt-6 text-center">
        <div className="flex items-center justify-center gap-3">
          <img
            src={STORE_LOGO_URL}
            alt="Devil Store Logo"
            referrerPolicy="no-referrer"
            className="h-12 w-12 object-contain drop-shadow-[0_4px_12px_rgba(216,188,149,0.22)]"
          />
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-rose-500/35 bg-rose-950/45 text-rose-400">
            <PlayCircle className="h-6 w-6" />
          </div>
        </div>

        <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#fff5e8] sm:text-4xl">
          PANEL GAMEPLAY
        </h1>
        <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-[#a89480]">
          Watch live action previews demonstrating smooth aim tracking, clean ESP lines, and stable 120 FPS performance.
        </p>

        {/* Filter Tabs */}
        <div className="mt-6 inline-flex items-center gap-1 rounded-xl border border-[#d6b894]/15 bg-[#17110d] p-1">
          {(['All', 'Android', 'iOS'] as ClipFilter[]).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                filter === tab
                  ? 'bg-[#e8d5bc] text-[#19110a]'
                  : 'text-[#b5a390] hover:text-[#fff5e8]'
              }`}
            >
              {tab === 'All' ? 'All Clips' : `${tab} Panel`}
            </button>
          ))}
        </div>
      </div>

      {/* Clips Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredClips.map((clip) => (
          <div
            key={clip.id}
            onClick={() => {
              setActiveClip(clip);
              setIsPlayingPreview(true);
              setPreviewProgress(12);
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                setActiveClip(clip);
                setIsPlayingPreview(true);
              }
            }}
            className="store-card-interactive group flex cursor-pointer flex-col overflow-hidden rounded-2xl"
          >
            <div className="relative aspect-video w-full overflow-hidden bg-[#120c09]">
              <img
                src={clip.thumbnail}
                alt={clip.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Center Play Affordance */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-black/60 text-[#f7ead8] backdrop-blur-sm transition-transform duration-200 group-hover:scale-110">
                  <Play className="ml-0.5 h-5 w-5 fill-current" />
                </span>
              </div>

              <div className="absolute left-3 top-3">
                <img
                  src={STORE_LOGO_URL}
                  alt="Devil Store"
                  referrerPolicy="no-referrer"
                  className="h-6 w-6 object-contain drop-shadow"
                />
              </div>

              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-medium text-[#f5efe8]">
                <span className="rounded-md bg-black/70 px-2 py-0.5 font-mono tabular-nums">
                  {clip.platform} · {clip.fps}
                </span>
                <span className="rounded-md bg-black/70 px-2 py-0.5 font-mono tabular-nums">
                  {clip.duration}
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <div className="flex items-start gap-2">
                  <img
                    src={STORE_LOGO_URL}
                    alt="Devil Store"
                    referrerPolicy="no-referrer"
                    className="mt-0.5 h-5 w-5 object-contain shrink-0"
                  />
                  <h2 className="font-display text-base font-bold text-[#f7ead8]">
                    {clip.title}
                  </h2>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#a89480]">
                  {clip.description}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#d6b894]/10 pt-3 text-xs text-[#cbb79e]">
                <span className="inline-flex items-center gap-1.5">
                  <Cpu className="h-3.5 w-3.5 text-[#d8bc95]" />
                  <span>{clip.device}</span>
                </span>
                <span className="font-semibold text-[#e8d5bc]">Watch Clip →</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Video Player Modal */}
      {activeClip && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setActiveClip(null)}
        >
          <div
            className="store-card w-full max-w-2xl overflow-hidden rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Video Stage */}
            <div className="relative aspect-video w-full overflow-hidden bg-black">
              <img
                src={activeClip.thumbnail}
                alt={activeClip.title}
                referrerPolicy="no-referrer"
                className={`h-full w-full object-cover transition-transform duration-700 ${
                  isPlayingPreview ? 'scale-105' : 'scale-100'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/40" />

              {/* Top Overlay */}
              <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-black/75 px-2.5 py-1 font-mono text-xs font-semibold text-emerald-300">
                    {activeClip.platform} · {activeClip.fps}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowHudOverlay((prev) => !prev)}
                    className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                      showHudOverlay
                        ? 'bg-[#e8d5bc] text-[#19110a]'
                        : 'bg-black/70 text-[#e8d5bc]'
                    }`}
                  >
                    <Crosshair className="h-3.5 w-3.5" />
                    <span>{showHudOverlay ? 'ESP Overlay On' : 'ESP Overlay Off'}</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveClip(null)}
                  aria-label="Close gameplay preview"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-[#f5efe8] hover:bg-black"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Optional Simulated Aim/ESP Demo Box */}
              {showHudOverlay && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <div className="relative h-24 w-24 rounded-full border border-emerald-400/50">
                    <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-400" />
                    <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-black/75 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                      SMOOTH LOCK · 0ms LAG
                    </span>
                  </div>
                </div>
              )}

              {/* Bottom Controls */}
              <div className="absolute bottom-3 left-4 right-4">
                <div className="mb-2 h-1.5 w-full overflow-hidden rounded-full bg-white/20">
                  <div
                    className="h-full bg-[#e8d5bc] transition-all duration-200"
                    style={{ width: `${previewProgress}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-xs text-white">
                  <button
                    type="button"
                    onClick={() => setIsPlayingPreview((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-black/70 px-3 py-1.5 font-medium hover:bg-black"
                  >
                    {isPlayingPreview ? (
                      <>
                        <Pause className="h-3.5 w-3.5" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5 fill-current" />
                        <span>Play</span>
                      </>
                    )}
                  </button>
                  <span className="font-mono text-[11px] text-[#e5cfb1]">
                    Device: {activeClip.device}
                  </span>
                </div>
              </div>
            </div>

            {/* Footer Info & CTA */}
            <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-display text-lg font-bold text-[#fff5e8]">
                  {activeClip.title}
                </h3>
                <p className="mt-1 text-xs text-[#a89480]">
                  Includes: {activeClip.highlights.join(' · ')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const target = activeClip.platform;
                  setActiveClip(null);
                  onGoToPlatform(target);
                }}
                className="champagne-btn rounded-xl px-5 py-2.5 text-xs font-bold whitespace-nowrap shrink-0"
              >
                Get {activeClip.platform} Panel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
