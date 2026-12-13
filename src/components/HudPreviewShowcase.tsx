import { useEffect, useState } from 'react';
import {
  Ban,
  Captions,
  EyeOff,
  Flame,
  Globe,
  KeyRound,
  Languages,
  Lock,
  Mic,
  PhoneCall,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Users,
} from 'lucide-react';

export type HudPreviewMode = 'room' | 'call' | 'chat';

interface HudPreviewShowcaseProps {
  activeMode: HudPreviewMode;
  onModeChange: (mode: HudPreviewMode) => void;
}

const LANGUAGE_SAMPLES: Record<
  'en' | 'ml' | 'hi',
  { label: string; text: string; caption: string }
> = {
  en: {
    label: 'English',
    text: 'Safety number verified. Reviewing session notes now.',
    caption: 'Delivered in your selected language via Own-Language Chat',
  },
  ml: {
    label: 'മലയാളം',
    text: 'സേഫ്റ്റി നമ്പർ സ്ഥിരീകരിച്ചു. സെഷൻ വിവരങ്ങൾ ഇപ്പോൾ പരിശോധിക്കാം.',
    caption: 'Own-Language Chat rendering in Malayalam on your device',
  },
  hi: {
    label: 'हिन्दी',
    text: 'सुरक्षा संख्या सत्यापित हो गई है। अब सत्र विवरण देख रहे हैं।',
    caption: 'Own-Language Chat rendering in Hindi on your device',
  },
};

export function HudPreviewShowcase({
  activeMode,
  onModeChange,
}: HudPreviewShowcaseProps) {
  const [selectedLang, setSelectedLang] = useState<'en' | 'ml' | 'hi'>('en');
  const [decaySeconds, setDecaySeconds] = useState<number>(5);
  const [messageVanished, setMessageVanished] = useState<boolean>(false);
  const [captionsEnabled, setCaptionsEnabled] = useState<boolean>(true);
  const [translationEnabled, setTranslationEnabled] = useState<boolean>(true);

  useEffect(() => {
    if (activeMode !== 'chat' || messageVanished) return;

    const timer = window.setInterval(() => {
      setDecaySeconds((prev) => {
        if (prev <= 1) {
          setMessageVanished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [activeMode, messageVanished]);

  const replayEphemeralCycle = () => {
    setMessageVanished(false);
    setDecaySeconds(5);
  };

  const ringRadius = 15;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - decaySeconds / 5);

  return (
    <div className="space-y-6">
      {/* Main Tactical HUD Preview Console */}
      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0C111B] shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
        {/* Top Telemetry Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/90 bg-[#080C14] px-5 py-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-emerald-300 whitespace-nowrap shrink-0">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              E2EE ACTIVE
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-cyan-400/35 bg-cyan-400/10 px-2.5 py-1 font-mono text-[11px] font-medium text-cyan-200 whitespace-nowrap shrink-0">
              <KeyRound className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
              60-DIGIT VERIFIED
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-amber-400/35 bg-amber-400/10 px-2.5 py-1 font-mono text-[11px] font-medium text-amber-200 whitespace-nowrap shrink-0">
              <EyeOff className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
              SCREEN GUARD ON
            </span>
          </div>

          <span className="font-mono text-xs text-slate-400 whitespace-nowrap shrink-0">
            Android App Interface Preview · Coming Soon
          </span>
        </div>

        {/* Lobby Mode Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 bg-[#0A0F18] px-5 py-3.5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onModeChange('room')}
              className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
                activeMode === 'room'
                  ? 'border-cyan-400/70 bg-cyan-400/15 text-cyan-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_0_18px_rgba(34,211,238,0.18)]'
                  : 'border-slate-800 bg-[#101624] text-slate-400 hover:border-slate-700 hover:text-slate-200'
              }`}
            >
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Enter Room</span>
            </button>

            <button
              type="button"
              onClick={() => onModeChange('call')}
              className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 ${
                activeMode === 'call'
                  ? 'border-emerald-400/70 bg-emerald-400/15 text-emerald-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_0_18px_rgba(16,185,129,0.18)]'
                  : 'border-slate-800 bg-[#101624] text-slate-400 hover:border-slate-700 hover:text-slate-200'
              }`}
            >
              <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Start Encrypted Call</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onModeChange('chat');
                replayEphemeralCycle();
              }}
              className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 ${
                activeMode === 'chat'
                  ? 'border-amber-400/70 bg-amber-400/15 text-amber-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_0_18px_rgba(245,158,11,0.18)]'
                  : 'border-slate-800 bg-[#101624] text-slate-400 hover:border-slate-700 hover:text-slate-200'
              }`}
            >
              <Flame className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Open Chat</span>
            </button>
          </div>

          <span className="text-xs text-slate-400">
            Visual specification demonstration only
          </span>
        </div>

        {/* Active HUD Viewport */}
        <div className="p-6 md:p-7">
          {activeMode === 'room' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-xs text-cyan-300">
                    ROOMS OPTION · GROUP SESSION POD
                  </p>
                  <h3 className="mt-1 text-xl font-semibold text-white">
                    Dedicated Encrypted Room Space
                  </h3>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-1 text-xs font-medium text-cyan-200">
                    <Languages className="h-3.5 w-3.5" aria-hidden="true" />
                    Voice Translation (13+ Languages)
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-xs font-medium text-emerald-200">
                    <Captions className="h-3.5 w-3.5" aria-hidden="true" />
                    Live Captions (CC)
                  </span>
                </div>
              </div>

              {/* Squad / Channel Pods */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {[
                  {
                    slot: 'Participant 01',
                    lang: 'Malayalam · Speaking',
                    speaking: true,
                    accent: 'border-cyan-400/45 bg-[#101827]',
                  },
                  {
                    slot: 'Participant 02',
                    lang: 'English · Listening',
                    speaking: false,
                    accent: 'border-slate-800 bg-[#0E1420]',
                  },
                  {
                    slot: 'Participant 03',
                    lang: 'Tamil · Listening',
                    speaking: false,
                    accent: 'border-slate-800 bg-[#0E1420]',
                  },
                ].map((pod) => (
                  <div
                    key={pod.slot}
                    className={`rounded-xl border p-4 ${pod.accent}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-medium text-slate-300">
                        {pod.slot}
                      </span>
                      <Mic
                        className={`h-4 w-4 ${
                          pod.speaking ? 'text-cyan-300' : 'text-slate-500'
                        }`}
                        aria-hidden="true"
                      />
                    </div>

                    <p className="mt-2 text-sm font-semibold text-white">{pod.lang}</p>

                    {/* Animated Voice Waveform */}
                    <div
                      aria-hidden="true"
                      className="mt-4 flex h-7 items-end gap-1.5"
                    >
                      {[0.4, 0.85, 0.6, 1, 0.5, 0.78, 0.45, 0.9, 0.55].map(
                        (height, idx) => (
                          <span
                            key={idx}
                            className={`w-1.5 rounded-sm ${
                              pod.speaking
                                ? 'animate-waveform bg-cyan-400'
                                : 'bg-slate-700'
                            }`}
                            style={{
                              height: pod.speaking ? `${height * 26}px` : '6px',
                              animationDelay: `${idx * 85}ms`,
                            }}
                          />
                        )
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Live Captions (CC) + Translation Strip */}
              <div className="rounded-xl border border-slate-800 bg-[#080C14] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                  <span className="font-mono text-emerald-300">
                    LIVE CAPTIONS (CC) · CALL VOICE TRANSLATION
                  </span>
                  <span>DTLS-SRTP Protected Audio</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-100">
                  &ldquo;All three Android participants are verified on the 60-digit safety check. Room session keys remain isolated.&rdquo;
                </p>
              </div>
            </div>
          )}

          {activeMode === 'call' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-xs text-emerald-300">
                    WEBRTC E2EE · DTLS-SRTP TUNNEL
                  </p>
                  <h3 className="mt-1 text-xl font-semibold text-white">
                    End-to-End Encrypted Voice &amp; Video Call
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setTranslationEnabled((v) => !v)}
                    className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
                      translationEnabled
                        ? 'border-cyan-400/50 bg-cyan-400/15 text-cyan-200'
                        : 'border-slate-700 bg-slate-900 text-slate-400'
                    }`}
                  >
                    <Languages className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      Voice Translation: {translationEnabled ? 'ON' : 'OFF'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCaptionsEnabled((v) => !v)}
                    className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 ${
                      captionsEnabled
                        ? 'border-emerald-400/50 bg-emerald-400/15 text-emerald-200'
                        : 'border-slate-700 bg-slate-900 text-slate-400'
                    }`}
                  >
                    <Captions className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Live Captions (CC): {captionsEnabled ? 'ON' : 'OFF'}</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                <div className="rounded-xl border border-emerald-500/30 bg-[#0E1622] p-5 md:col-span-7">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>DTLS-SRTP Media Stream</span>
                    <span className="font-mono text-emerald-300">
                      PERFECT FORWARD SECRECY
                    </span>
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-3 rounded-lg border border-slate-800 bg-[#080C14] p-4">
                    <div>
                      <p className="text-xs text-slate-400">Caller (Android)</p>
                      <p className="mt-0.5 text-sm font-semibold text-white">
                        Local Endpoint
                      </p>
                    </div>
                    <div className="flex flex-col items-center">
                      <Lock className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                      <span className="mt-1 font-mono text-[10px] text-emerald-300">
                        DTLS-SRTP
                      </span>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-slate-400">Callee (Android)</p>
                      <p className="mt-0.5 text-sm font-semibold text-white">
                        Verified Peer
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-xs leading-relaxed text-slate-300">
                    Session-level ephemeral keys rotate per call so prior or future calls cannot be decrypted even if a later session key is rotated.
                  </p>
                </div>

                <div className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0E1420] p-5 md:col-span-5">
                  <div>
                    <p className="font-mono text-xs text-cyan-300">
                      REAL-TIME AUDIO PIPELINE
                    </p>
                    <p className="mt-2 text-sm font-medium text-white">
                      {translationEnabled
                        ? 'Call Voice Translation Active · 13+ Languages'
                        : 'Original Audio Stream (Translation Paused)'}
                    </p>
                  </div>

                  {captionsEnabled ? (
                    <div className="mt-4 rounded-lg border border-slate-800 bg-[#080C14] p-3">
                      <p className="font-mono text-[11px] text-emerald-300">
                        CC · LIVE CAPTION
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-200">
                        &ldquo;Connection verified. Voice translation and closed captions are running in real time.&rdquo;
                      </p>
                    </div>
                  ) : (
                    <div className="mt-4 rounded-lg border border-slate-800 bg-[#080C14] p-3 text-xs text-slate-400">
                      Closed Captions (CC) hidden in preview. Click Live Captions (CC) above to enable.
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeMode === 'chat' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-xs text-amber-300">
                    X25519 ECDH · AES-GCM · EPHEMERAL AUTO-DELETE
                  </p>
                  <h3 className="mt-1 text-xl font-semibold text-white">
                    Own-Language &amp; Auto-Delete Message Lifecycle
                  </h3>
                </div>

                {/* Own-Language Selector */}
                <div className="flex items-center gap-1 rounded-lg border border-slate-800 bg-[#080C14] p-1">
                  <Globe className="ml-2 h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                  {(['en', 'ml', 'hi'] as const).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setSelectedLang(code)}
                      className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
                        selectedLang === code
                          ? 'bg-cyan-400/20 text-cyan-200'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {LANGUAGE_SAMPLES[code].label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Ephemeral Message Card with SVG Decay Ring */}
              <div className="rounded-xl border border-slate-800 bg-[#080C14] p-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <span className="font-mono text-xs text-slate-400">
                    Own-Language Chat (13+ Languages) · Auto-Delete Timer
                  </span>

                  <button
                    type="button"
                    onClick={replayEphemeralCycle}
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-amber-400/50 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Replay Auto-Delete Cycle</span>
                  </button>
                </div>

                <div className="mt-4 min-h-[104px]">
                  {!messageVanished ? (
                    <div className="flex items-center justify-between gap-4 rounded-xl border border-amber-400/35 bg-[#111827] p-4 transition-all duration-300">
                      <div className="min-w-0">
                        <p className="text-base font-medium leading-relaxed text-white">
                          {LANGUAGE_SAMPLES[selectedLang].text}
                        </p>
                        <p className="mt-1.5 font-mono text-xs text-cyan-300/90">
                          {LANGUAGE_SAMPLES[selectedLang].caption}
                        </p>
                      </div>

                      {/* Countdown Decay Ring */}
                      <div className="relative flex h-11 w-11 shrink-0 items-center justify-center">
                        <svg className="h-11 w-11 -rotate-90" viewBox="0 0 36 36">
                          <circle
                            cx="18"
                            cy="18"
                            r={ringRadius}
                            fill="none"
                            stroke="rgba(148,163,184,0.2)"
                            strokeWidth="2.5"
                          />
                          <circle
                            cx="18"
                            cy="18"
                            r={ringRadius}
                            fill="none"
                            stroke="#F59E0B"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeDasharray={ringCircumference}
                            strokeDashoffset={ringOffset}
                            style={{ transition: 'stroke-dashoffset 0.9s linear' }}
                          />
                        </svg>
                        <span className="absolute font-mono text-xs font-semibold tabular-nums text-amber-300">
                          {decaySeconds}s
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-700 bg-[#0D131F] px-4 py-6 text-center transition-opacity duration-300">
                      <p className="font-mono text-xs font-semibold text-emerald-300">
                        MESSAGE AUTO-DELETED · ZERO TRACE RETAINED
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        Encrypted with X25519 ECDH &amp; AES-GCM; purged automatically after viewing or session close.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Authoritative Security & Ban Enforcement Frames */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-amber-500/40 bg-[#121210] p-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <EyeOff className="h-5 w-5 text-amber-400" aria-hidden="true" />
              <h3 className="text-base font-semibold text-white">
                No Screenshot &amp; No Screen Recording
              </h3>
            </div>
            <span className="font-mono text-[11px] font-semibold text-amber-300 whitespace-nowrap shrink-0">
              CAPTURE BLOCKED
            </span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Android display protection actively blocks OS screenshots, screen recording, and external casting whenever Rooms, Encrypted Calls, or Ephemeral Chats are on screen.
          </p>
        </div>

        <div className="rounded-xl border border-rose-500/45 bg-[#150D12] p-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <ShieldAlert className="h-5 w-5 text-rose-400" aria-hidden="true" />
              <h3 className="text-base font-semibold text-white">
                Instant Ban &amp; 3-Strike Ban System
              </h3>
            </div>
            <span className="font-mono text-[11px] font-semibold text-rose-300 whitespace-nowrap shrink-0">
              ENFORCEMENT ACTIVE
            </span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Severe violations trigger an immediate <strong className="text-white">Instant Ban</strong>. Progressive infractions escalate across three strikes to a combined network and Android hardware ban.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[11px] text-rose-200">
            <span className="inline-flex items-center gap-1 rounded border border-rose-500/35 bg-rose-500/10 px-2 py-0.5">
              Strike 1 · Warning
            </span>
            <span className="inline-flex items-center gap-1 rounded border border-rose-500/45 bg-rose-500/15 px-2 py-0.5">
              Strike 2 · Restricted
            </span>
            <span className="inline-flex items-center gap-1 rounded border border-rose-400/70 bg-rose-500/25 px-2 py-0.5 text-white">
              <Ban className="h-3 w-3" aria-hidden="true" />
              Strike 3 · Network &amp; Hardware Ban
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
