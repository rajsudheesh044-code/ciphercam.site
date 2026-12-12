import { useEffect, useState } from 'react';
import { MapPin, Shield, User } from 'lucide-react';

interface BootSequenceProps {
  onComplete: () => void;
}

export function BootSequence({ onComplete }: BootSequenceProps) {
  const [stage, setStage] = useState<1 | 2 | 3>(1);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      onComplete();
      return;
    }

    const stage2Timer = window.setTimeout(() => setStage(2), 750);
    const stage3Timer = window.setTimeout(() => setStage(3), 1500);
    const fadeTimer = window.setTimeout(() => setExiting(true), 2450);
    const doneTimer = window.setTimeout(() => onComplete(), 2800);

    return () => {
      window.clearTimeout(stage2Timer);
      window.clearTimeout(stage3Timer);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  const handleSkip = () => {
    setExiting(true);
    window.setTimeout(() => onComplete(), 160);
  };

  return (
    <div
      aria-label="CipherCam launch sequence"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#06080D] transition-opacity duration-300 ${
        exiting ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      {/* Subtle Perspective Grid Horizon */}
      <div
        aria-hidden="true"
        className="perspective-grid pointer-events-none absolute inset-x-0 top-1/2 h-[140vh] opacity-40"
        style={{
          maskImage:
            'radial-gradient(ellipse 65% 55% at 50% 35%, black 15%, transparent 80%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 65% 55% at 50% 35%, black 15%, transparent 80%)',
        }}
      />

      {/* Ambient Cyan / Emerald Radial Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-88 w-88 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.14)_0%,rgba(16,185,129,0.06)_45%,transparent_72%)]"
      />

      {/* Sequential Launch Reveal */}
      <div className="relative flex max-w-lg flex-col items-center px-6 text-center">
        {/* Step 1: CipherCam Emblem Lock & Prism Beam */}
        <div className="relative flex h-36 w-36 items-center justify-center">
          <svg
            viewBox="0 0 160 160"
            className="animate-radar-snap absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <circle
              cx="80"
              cy="80"
              r="72"
              fill="none"
              stroke="rgba(34,211,238,0.28)"
              strokeWidth="1"
              strokeDasharray="6 6"
            />
            <circle
              cx="80"
              cy="80"
              r="58"
              fill="none"
              stroke="rgba(16,185,129,0.35)"
              strokeWidth="1.25"
            />
            <path
              d="M 80 4 L 80 16 M 80 144 L 80 156 M 4 80 L 16 80 M 144 80 L 156 80"
              stroke="rgba(245,158,11,0.75)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M 28 38 L 38 28 M 122 28 L 132 38 M 28 122 L 38 132 M 122 132 L 132 122"
              stroke="rgba(244,63,94,0.65)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>

          <div className="animate-haptic-pulse relative flex h-22 w-22 items-center justify-center overflow-hidden rounded-2xl border border-cyan-400/35 bg-[#0C111B] shadow-[0_0_40px_rgba(34,211,238,0.18)]">
            <Shield className="h-9 w-9 text-cyan-300" aria-hidden="true" />
            <div
              aria-hidden="true"
              className="animate-prism-sweep pointer-events-none absolute inset-y-[-20%] left-0 w-12 opacity-0"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(34,211,238,0.55) 28%, rgba(16,185,129,0.5) 52%, rgba(245,158,11,0.45) 75%, rgba(244,63,94,0.35) 90%, transparent 100%)',
              }}
            />
          </div>
        </div>

        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
          CipherCam
        </h1>

        {/* Step 2: Sudheesh Raj */}
        <div
          className={`mt-5 flex items-center gap-2 rounded-lg border border-cyan-400/30 bg-[#0C111B]/90 px-4 py-2 transition-all duration-300 ${
            stage >= 2
              ? 'translate-y-0 opacity-100'
              : 'pointer-events-none translate-y-2 opacity-0'
          }`}
        >
          <User className="h-4 w-4 text-cyan-300" aria-hidden="true" />
          <span className="font-display text-base font-semibold tracking-wide text-cyan-200">
            Sudheesh Raj
          </span>
        </div>

        {/* Step 3: From Ezhuthachan, Kerala */}
        <div
          className={`mt-3 flex items-center gap-2 rounded-lg border border-emerald-400/30 bg-[#0C111B]/90 px-4 py-2 transition-all duration-300 ${
            stage >= 3
              ? 'translate-y-0 opacity-100'
              : 'pointer-events-none translate-y-2 opacity-0'
          }`}
        >
          <MapPin className="h-4 w-4 text-emerald-300" aria-hidden="true" />
          <span className="font-mono text-xs font-medium tracking-wider text-emerald-200">
            FROM EZHUTHACHAN, KERALA
          </span>
        </div>

        <button
          type="button"
          onClick={handleSkip}
          className="mt-8 rounded-lg border border-slate-700/80 bg-slate-900/80 px-4 py-2 text-xs font-medium text-slate-300 transition-colors duration-150 hover:border-cyan-400/50 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
        >
          Enter CipherCam Details
        </button>
      </div>
    </div>
  );
}
