import { useEffect, useRef, useState } from 'react';
import { FileText, Pause, Play, Upload, Volume2 } from 'lucide-react';

const WAVEFORM_BARS = [
  16, 28, 42, 22, 36, 52, 30, 44, 24, 38, 56, 32, 20, 46, 62, 34, 26, 48, 30, 18,
  40, 54, 28, 36, 50, 24, 42, 60, 34, 22, 46, 38, 28, 52, 32, 24, 40, 26, 18, 22,
];

const DEFAULT_VOICE_GUIDE_URL =
  '/assets/aistudio/ElevenLabs_2026-12-15T23_11_37_Viraj_-_Warm__Energetic_and_Lively_eleven_v4_9851e0b8.mp3';

const VOICE_GUIDE_SCRIPT =
  'तो देखो गाइस, यहाँ पर कोई भी फ्रॉड करने वाला सीन नहीं है। यहाँ पर आपको पेड पैनल 100% सेफली डिलीवर किया जाएगा। पहले आप पेमेंट करो स्कैनर पर और फिर उसके बाद में ऑटोमैटिकली APK आ जाएगा। डाउनलोड करके गेम में जाओ और मौज करो।';

export default function VoiceGuidePlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(16);
  const [customAudioUrl, setCustomAudioUrl] = useState<string | null>(null);
  const [showTranscript, setShowTranscript] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const activeAudioUrl = customAudioUrl || DEFAULT_VOICE_GUIDE_URL;

  useEffect(() => {
    return () => {
      if (customAudioUrl) {
        URL.revokeObjectURL(customAudioUrl);
      }
    };
  }, [customAudioUrl]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    }
  };

  const handleAudioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setIsPlaying(false);
    setElapsed(0);
    const url = URL.createObjectURL(file);
    setCustomAudioUrl(url);
  };

  const formatTime = (sec: number) => {
    const safeSec = Math.max(0, Math.floor(sec));
    const m = Math.floor(safeSec / 60);
    const s = safeSec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const progress = duration > 0 ? Math.min(1, elapsed / duration) : 0;

  return (
    <div className="store-card mx-auto w-full max-w-xl rounded-2xl p-4 sm:p-5 text-left">
      <audio
        ref={audioRef}
        src={activeAudioUrl}
        preload="metadata"
        onLoadedMetadata={(e) => {
          const d = e.currentTarget.duration;
          if (Number.isFinite(d) && d > 0) setDuration(d);
        }}
        onTimeUpdate={(e) => {
          setElapsed(e.currentTarget.currentTime);
        }}
        onEnded={() => {
          setIsPlaying(false);
          setElapsed(0);
        }}
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
      />

      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause voice note guide' : 'Play voice note guide'}
          className="champagne-btn flex h-12 w-12 shrink-0 items-center justify-center rounded-full shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f1dec4]"
        >
          {isPlaying ? (
            <Pause className="h-5 w-5 fill-current" />
          ) : (
            <Play className="ml-0.5 h-5 w-5 fill-current" />
          )}
        </button>

        <div className="min-w-0 flex-1">
          <div className="mb-2 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <Volume2 className="h-4 w-4 shrink-0 text-[#d8bc95]" />
              <span className="truncate text-xs font-semibold tracking-wider text-[#f5efe8]">
                VOICE NOTE GUIDE
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="font-mono text-xs tabular-nums text-[#a89682]">
                {formatTime(elapsed)} / {formatTime(duration)}
              </span>
              <button
                type="button"
                onClick={() => setShowTranscript((prev) => !prev)}
                className="inline-flex items-center gap-1 rounded-md border border-[#d6b894]/20 px-2 py-0.5 text-[11px] font-medium text-[#cbb79e] hover:border-[#d6b894]/45 hover:text-[#f7ead8] transition-colors"
              >
                <FileText className="h-3 w-3" />
                <span>Script</span>
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                title="Replace voice recording (.mp3 / .wav)"
                className="inline-flex items-center gap-1 rounded-md border border-[#d6b894]/20 px-2 py-0.5 text-[11px] font-medium text-[#cbb79e] hover:border-[#d6b894]/45 hover:text-[#f7ead8] transition-colors"
              >
                <Upload className="h-3 w-3" />
                <span className="hidden sm:inline">Voice</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="audio/*"
                onChange={handleAudioUpload}
                className="hidden"
              />
            </div>
          </div>

          {/* Interactive Seekable Waveform */}
          <div
            className="flex h-9 items-center gap-[3px] cursor-pointer"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
              const nextSec = ratio * duration;
              setElapsed(nextSec);
              if (audioRef.current) {
                audioRef.current.currentTime = nextSec;
              }
            }}
          >
            {WAVEFORM_BARS.map((heightPct, idx) => {
              const barProgress = idx / WAVEFORM_BARS.length;
              const active = barProgress <= progress;
              return (
                <span
                  key={idx}
                  style={{ height: `${Math.max(20, heightPct)}%` }}
                  className={`flex-1 rounded-full transition-colors duration-150 ${
                    active ? 'bg-[#e3caa6]' : 'bg-[#46362b]'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>

      {showTranscript && (
        <div className="mt-3 rounded-xl border border-[#d6b894]/15 bg-[#120c09] px-3.5 py-2.5 text-xs leading-relaxed text-[#e5d5c1]">
          {VOICE_GUIDE_SCRIPT}
        </div>
      )}
    </div>
  );
}
