import { useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  EyeOff,
  Flame,
  KeyRound,
  Languages,
  Mail,
  PhoneCall,
  Shield,
  ShieldCheck,
  Smartphone,
  Users,
} from 'lucide-react';
import { BootSequence } from './components/BootSequence';
import { EmailContactModal } from './components/EmailContactModal';
import { HudPreviewShowcase, type HudPreviewMode } from './components/HudPreviewShowcase';
import { PrivacyPolicyModal } from './components/PrivacyPolicyModal';
import { SafetyNumberInspector } from './components/SafetyNumberInspector';
import { TiltCard } from './components/TiltCard';
import {
  CATEGORY_TABS,
  CIPHERCAM_FEATURES,
  CREATOR_INFO,
  PLATFORM_SPECS,
  type FeatureCategory,
} from './data/ciphercamData';

const HERO_IMAGE_SRC = './src/assets/images/ciphercam_hero_android_1797091469050.jpg';
const KERALA_STUDIO_IMAGE_SRC = './src/assets/images/ezhuthachan_kerala_studio_1797091468694.jpg';

export default function App() {
  const [bootComplete, setBootComplete] = useState(false);
  const [hudMode, setHudMode] = useState<HudPreviewMode>('room');
  const [selectedCategory, setSelectedCategory] = useState<FeatureCategory>('all');
  const [expandedFeatureIds, setExpandedFeatureIds] = useState<Record<string, boolean>>({});
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);
  const [inlineEmailRevealed, setInlineEmailRevealed] = useState(false);
  const [inlineCopied, setInlineCopied] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [studioImgFailed, setStudioImgFailed] = useState(false);

  const filteredFeatures =
    selectedCategory === 'all'
      ? CIPHERCAM_FEATURES
      : CIPHERCAM_FEATURES.filter((feature) => feature.category === selectedCategory);

  const toggleFeatureDetail = (id: string) => {
    setExpandedFeatureIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleLobbyPreviewSelect = (mode: HudPreviewMode) => {
    setHudMode(mode);
    const el = document.getElementById('hud-preview');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopyInlineEmail = async () => {
    try {
      await navigator.clipboard.writeText(CREATOR_INFO.email);
      setInlineCopied(true);
      window.setTimeout(() => setInlineCopied(false), 2000);
    } catch {
      setInlineCopied(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#06080D] text-slate-100">
      {!bootComplete && <BootSequence onComplete={() => setBootComplete(true)} />}

      {/* Top Navigation: Strict 3-Zone Contract */}
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#06080D]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
          <button
            type="button"
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
              setBootComplete(false);
            }}
            title="Replay CipherCam intro sequence"
            className="font-display text-xl font-bold tracking-tight text-white transition-colors hover:text-cyan-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
          >
            CipherCam
          </button>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 text-sm font-medium text-slate-400 md:flex"
          >
            <a
              href="#overview"
              className="transition-colors duration-150 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
            >
              Overview
            </a>
            <a
              href="#hud-preview"
              className="transition-colors duration-150 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
            >
              HUD Preview
            </a>
            <a
              href="#features"
              className="transition-colors duration-150 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
            >
              Features
            </a>
            <a
              href="#creator"
              className="transition-colors duration-150 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
            >
              Creator
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setContactModalOpen(true)}
              className="rounded-lg border border-cyan-400/55 bg-cyan-400/15 px-4 py-2 text-sm font-semibold text-cyan-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] transition-all duration-150 hover:bg-cyan-400/25 hover:text-white active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
            >
              Email Contact
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Command Hub Hero */}
        <section id="overview" className="relative overflow-hidden pt-12 pb-16 md:pt-16 md:pb-20">
          {/* Subtle Top Ambient Radial Accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(34,211,238,0.09)_0%,rgba(16,185,129,0.04)_45%,transparent_75%)]"
          />

          <div className="relative mx-auto max-w-6xl px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400">
                    <span>Android Phones Only</span>
                    <span aria-hidden="true">·</span>
                    <span>Coming Soon</span>
                    <span aria-hidden="true">·</span>
                    <span>Official App Information</span>
                  </div>

                  {/* Live HUD Telemetry Badges */}
                  <div className="mt-5 flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-400/40 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-300 shadow-[0_0_16px_rgba(16,185,129,0.14)] whitespace-nowrap shrink-0">
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      E2EE ACTIVE
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-cyan-400/40 bg-cyan-400/10 px-3 py-1 font-mono text-[11px] font-semibold text-cyan-200 shadow-[0_0_16px_rgba(34,211,238,0.12)] whitespace-nowrap shrink-0">
                      <KeyRound className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                      60-DIGIT VERIFIED
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-amber-400/40 bg-amber-400/10 px-3 py-1 font-mono text-[11px] font-semibold text-amber-200 shadow-[0_0_16px_rgba(245,158,11,0.12)] whitespace-nowrap shrink-0">
                      <EyeOff className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                      SCREEN GUARD ON
                    </span>
                  </div>

                  <h1 className="mt-5 text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-white text-balance">
                    Private rooms, encrypted calls, and zero-trace chat for Android.
                  </h1>

                  <p className="mt-5 max-w-xl text-base leading-relaxed tracking-[0.01em] text-slate-300 md:text-[17px]">
                    CipherCam is an upcoming Android-only communication app created by Sudheesh Raj from Ezhuthachan, Kerala. Explore the complete technical dossier and visual HUD preview of every capability below.
                  </p>
                </div>

                {/* Actionable Game-Lobby Preview CTAs */}
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleLobbyPreviewSelect('call')}
                    className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/60 bg-emerald-500/20 px-4 py-3 text-sm font-semibold text-emerald-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_0_24px_rgba(16,185,129,0.2)] transition-all duration-150 hover:bg-emerald-500/30 hover:text-white active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                  >
                    <PhoneCall className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                    <span>Start Encrypted Call</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleLobbyPreviewSelect('room')}
                    className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/55 bg-cyan-400/15 px-4 py-3 text-sm font-semibold text-cyan-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_0_20px_rgba(34,211,238,0.16)] transition-all duration-150 hover:bg-cyan-400/25 hover:text-white active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                  >
                    <Users className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                    <span>Enter Room</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleLobbyPreviewSelect('chat')}
                    className="inline-flex items-center gap-2 rounded-xl border border-amber-400/50 bg-amber-400/15 px-4 py-3 text-sm font-semibold text-amber-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_0_18px_rgba(245,158,11,0.14)] transition-all duration-150 hover:bg-amber-400/25 hover:text-white active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
                  >
                    <Flame className="h-4 w-4 text-amber-300" aria-hidden="true" />
                    <span>Open Chat</span>
                  </button>
                </div>
              </div>

              {/* Hero Product Visual */}
              <div className="lg:col-span-6">
                <div className="relative h-full min-h-[290px] overflow-hidden rounded-2xl border border-cyan-400/25 bg-[#0C111B] shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
                  {!heroImgFailed ? (
                    <img
                      src={HERO_IMAGE_SRC}
                      alt="Matte-black Android smartphone displaying CipherCam encrypted session shield on dark slate stone"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full min-h-[290px] flex-col items-center justify-center bg-gradient-to-br from-[#0C111B] via-[#080B12] to-[#06080D] p-8 text-center">
                      <Smartphone className="h-12 w-12 text-cyan-300" aria-hidden="true" />
                      <p className="mt-4 font-display text-lg font-semibold text-white">
                        CipherCam for Android
                      </p>
                      <p className="mt-1 text-sm text-slate-400">
                        DTLS-SRTP WebRTC Calls · X25519 AES-GCM Ephemeral Chat
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* 3D Parallax Depth Cards */}
            <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
              <TiltCard
                accentGlow="cyan"
                className="rounded-2xl border border-slate-800 bg-[#0C111B] p-6 transition-colors duration-150 hover:border-cyan-400/45"
              >
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <Users className="h-5 w-5 text-cyan-300" aria-hidden="true" />
                      <span className="font-mono text-xs text-cyan-300/80">01</span>
                    </div>
                    <h2 className="mt-4 text-xl font-semibold text-white">Rooms Option</h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      Dedicated room spaces for multi-participant Android sessions, protected with unified room security and live captions.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleLobbyPreviewSelect('room')}
                    className="mt-5 inline-flex items-center text-xs font-semibold text-cyan-300 hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                  >
                    Preview Room HUD →
                  </button>
                </div>
              </TiltCard>

              <TiltCard
                accentGlow="emerald"
                className="rounded-2xl border border-slate-800 bg-[#0C111B] p-6 transition-colors duration-150 hover:border-emerald-400/45"
              >
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <PhoneCall className="h-5 w-5 text-emerald-300" aria-hidden="true" />
                      <span className="font-mono text-xs text-emerald-300/80">02</span>
                    </div>
                    <h2 className="mt-4 text-xl font-semibold text-white">Encrypted Calls</h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      End-to-End Encrypted WebRTC voice and video calls secured with DTLS-SRTP, Call Voice Translation, and Perfect Forward Secrecy.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleLobbyPreviewSelect('call')}
                    className="mt-5 inline-flex items-center text-xs font-semibold text-emerald-300 hover:text-emerald-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                  >
                    Preview Call HUD →
                  </button>
                </div>
              </TiltCard>

              <TiltCard
                accentGlow="gold"
                className="rounded-2xl border border-slate-800 bg-[#0C111B] p-6 transition-colors duration-150 hover:border-amber-400/45"
              >
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <Languages className="h-5 w-5 text-amber-300" aria-hidden="true" />
                      <span className="font-mono text-xs text-amber-300/80">03</span>
                    </div>
                    <h2 className="mt-4 text-xl font-semibold text-white">
                      Own-Language Chat
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      Chat in your preferred language with auto-deleting messages backed by X25519 ECDH key exchange and AES-GCM encryption.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleLobbyPreviewSelect('chat')}
                    className="mt-5 inline-flex items-center text-xs font-semibold text-amber-300 hover:text-amber-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
                  >
                    Preview Ephemeral Chat →
                  </button>
                </div>
              </TiltCard>
            </div>

            {/* 4-Column Platform Specification Strip */}
            <div className="mt-8 grid grid-cols-1 divide-y divide-slate-800 rounded-2xl border border-slate-800 bg-[#0A0E17] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
              {PLATFORM_SPECS.map((spec, index) => (
                <div
                  key={spec.label}
                  className={`px-6 py-4 ${
                    index >= 2 ? 'sm:border-t sm:border-slate-800 lg:border-t-0' : ''
                  } ${index % 2 === 1 ? 'sm:border-l sm:border-slate-800 lg:border-l-0' : ''}`}
                >
                  <p className="text-xs font-medium text-slate-400">{spec.label}</p>
                  <p className="mt-1 font-display text-base font-semibold text-white">
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 01: Interactive Room, Call, Chat & Safety HUD Preview */}
        <section
          id="hud-preview"
          className="border-t border-slate-800/80 bg-[#080B12] py-16 md:py-24"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium text-cyan-300">
                01. TACTICAL HUD PREVIEW &amp; VERIFICATION
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white md:text-4xl text-balance">
                Interactive visual preview of CipherCam&apos;s Android interface.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                Inspect how CipherCam renders group rooms, voice translation, live captions, auto-deleting ephemeral messages, 60-digit safety verification, and enforcement warnings on Android.
              </p>
            </div>

            <div className="mt-10 space-y-10">
              <HudPreviewShowcase activeMode={hudMode} onModeChange={setHudMode} />
              <SafetyNumberInspector />
            </div>
          </div>
        </section>

        {/* Section 02: Complete 11-Feature Technical Directory */}
        <section
          id="features"
          className="border-t border-slate-800/80 bg-[#06080D] py-16 md:py-24"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-medium text-emerald-300">
                  02. COMPLETE FEATURE SPECIFICATION
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-white md:text-4xl text-balance">
                  All eleven CipherCam features documented in full.
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-300">
                  Filter by capability group or expand any card to inspect the underlying protocol and Android enforcement behavior.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Filter CipherCam features by category"
                className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-800 bg-[#0C111B] p-1"
              >
                {CATEGORY_TABS.map((tab) => {
                  const active = selectedCategory === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedCategory(tab.id)}
                      className={`rounded-lg px-3 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
                        active
                          ? 'bg-cyan-400/20 text-cyan-200 ring-1 ring-cyan-400/40'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredFeatures.map((feature) => {
                const isExpanded = !!expandedFeatureIds[feature.id];
                const spanTwo = selectedCategory === 'all' && feature.featuredSpan;

                return (
                  <article
                    key={feature.id}
                    className={`flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0C111B] p-6 transition-colors duration-150 hover:border-cyan-400/35 ${
                      spanTwo ? 'lg:col-span-2' : ''
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4 text-xs text-slate-400">
                        <span className="font-mono font-semibold tabular-nums text-cyan-300">
                          {feature.index}
                        </span>
                        <span>{feature.categoryLabel}</span>
                      </div>

                      <h3 className="mt-3 text-xl font-semibold tracking-tight text-white">
                        {feature.name}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                        {feature.summary}
                      </p>

                      {isExpanded && (
                        <div className="mt-4 border-t border-slate-800 pt-4 text-sm leading-relaxed text-slate-200">
                          {feature.technicalDetail}
                        </div>
                      )}
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-4 border-t border-slate-800/80 pt-4">
                      <span className="truncate font-mono text-xs text-slate-400">
                        {feature.mechanism}
                      </span>

                      <button
                        type="button"
                        onClick={() => toggleFeatureDetail(feature.id)}
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-1 text-xs font-medium text-cyan-300 transition-colors duration-150 hover:text-cyan-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                      >
                        <span>{isExpanded ? 'Hide Spec' : 'View Spec'}</span>
                        {isExpanded ? (
                          <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 03: Creator & Origin */}
        <section
          id="creator"
          className="border-t border-slate-800/80 bg-[#080B12] py-16 md:py-24"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
              <div className="lg:col-span-5">
                <div className="h-full min-h-[280px] overflow-hidden rounded-2xl border border-slate-800 bg-[#0C111B]">
                  {!studioImgFailed ? (
                    <img
                      src={KERALA_STUDIO_IMAGE_SRC}
                      alt="Creator workspace overlooking misty green hills in Ezhuthachan, Kerala"
                      referrerPolicy="no-referrer"
                      onError={() => setStudioImgFailed(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full min-h-[280px] flex-col items-center justify-center bg-[#0C111B] p-8 text-center">
                      <Shield className="h-10 w-10 text-cyan-300" aria-hidden="true" />
                      <p className="mt-3 font-display text-lg font-semibold text-white">
                        Ezhuthachan, Kerala
                      </p>
                      <p className="mt-1 text-sm text-slate-400">
                        Home of CipherCam creator Sudheesh Raj
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0C111B] p-8 lg:col-span-7">
                <div>
                  <p className="font-mono text-xs font-medium text-amber-300">
                    03. CREATOR &amp; ORIGIN
                  </p>
                  <h2 className="mt-2 text-3xl font-bold tracking-tight text-white text-balance">
                    Created by Sudheesh Raj in Ezhuthachan, Kerala.
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-slate-300">
                    CipherCam is independently designed and administered by{' '}
                    <strong className="font-semibold text-white">Sudheesh Raj</strong>, whose home place is{' '}
                    <strong className="font-semibold text-white">Ezhuthachan, Kerala</strong>. While{' '}
                    <strong className="font-semibold text-white">CipherCam</strong> is the official name of the upcoming Android communication application, this informational website links the creator&apos;s work in Ezhuthachan, Kerala directly to CipherCam.
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    This site exists strictly to store and display official product details for CipherCam. It intentionally excludes social media feeds, live user chat, live video calling, shopping, payments, or multi-administrator portals.
                  </p>
                </div>

                <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-slate-800 pt-6 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs font-medium text-slate-400">Application Name</dt>
                    <dd className="mt-1 text-sm font-semibold text-white">
                      {CREATOR_INFO.appName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-slate-400">
                      Creator &amp; Sole Administrator
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-white">
                      {CREATOR_INFO.creatorName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-slate-400">Creator Location</dt>
                    <dd className="mt-1 text-sm font-semibold text-white">
                      {CREATOR_INFO.originPlace}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-slate-400">Target Availability</dt>
                    <dd className="mt-1 text-sm font-semibold text-white">
                      {CREATOR_INFO.platformNote}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* Section 04: Official Email Contact */}
        <section
          id="contact"
          className="border-t border-slate-800/80 bg-[#06080D] py-16 md:py-20"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="rounded-2xl border border-cyan-400/25 bg-[#0C111B] p-8 md:p-10">
              <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-xl">
                  <p className="font-mono text-xs font-medium text-cyan-300">
                    04. OFFICIAL ADMINISTRATOR CONTACT
                  </p>
                  <h2 className="mt-2 text-2xl font-bold tracking-tight text-white md:text-3xl">
                    Direct Email Contact for CipherCam
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-slate-300">
                    CipherCam is coming soon exclusively for Android phones. Click Email Contact to display the official administrator address.
                  </p>
                </div>

                <div className="flex flex-col items-start gap-4 lg:items-end">
                  <button
                    type="button"
                    onClick={() => setInlineEmailRevealed((prev) => !prev)}
                    aria-expanded={inlineEmailRevealed}
                    className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/60 bg-cyan-400/15 px-5 py-3 text-sm font-semibold text-cyan-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_0_22px_rgba(34,211,238,0.18)] transition-all duration-150 hover:bg-cyan-400/25 hover:text-white active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {inlineEmailRevealed ? 'Hide Email Contact' : 'Show Email Contact'}
                    </span>
                  </button>

                  {inlineEmailRevealed && (
                    <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-700 bg-[#06080D] px-4 py-3">
                      <a
                        href={`mailto:${CREATOR_INFO.email}?subject=CipherCam%20Inquiry`}
                        className="font-mono text-sm font-semibold text-cyan-300 underline-offset-4 hover:underline"
                      >
                        {CREATOR_INFO.email}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyInlineEmail}
                        className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-[#11192A] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                      >
                        {inlineCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-800/80 bg-[#06080D] py-10">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-6 md:flex-row md:items-center">
          <div>
            <p className="font-display text-base font-bold text-white">CipherCam</p>
            <p className="mt-1 text-xs text-slate-400">
              Android App Information · Coming Soon · Created by Sudheesh Raj, Ezhuthachan, Kerala
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-400">
            <a href="#overview" className="hover:text-white whitespace-nowrap shrink-0">
              Overview
            </a>
            <a href="#hud-preview" className="hover:text-white whitespace-nowrap shrink-0">
              HUD Preview
            </a>
            <a href="#features" className="hover:text-white whitespace-nowrap shrink-0">
              Features
            </a>
            <a href="#creator" className="hover:text-white whitespace-nowrap shrink-0">
              Creator
            </a>
            {CREATOR_INFO.privacyPolicyUrl ? (
              <a
                href={CREATOR_INFO.privacyPolicyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white whitespace-nowrap shrink-0"
              >
                Privacy Policy
              </a>
            ) : (
              <button
                type="button"
                onClick={() => setPrivacyModalOpen(true)}
                className="hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                Privacy Policy
              </button>
            )}
            <button
              type="button"
              onClick={() => setContactModalOpen(true)}
              className="text-cyan-300 hover:text-cyan-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
            >
              Email Contact
            </button>
          </div>
        </div>
      </footer>

      <EmailContactModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
      />

      <PrivacyPolicyModal
        isOpen={privacyModalOpen}
        onClose={() => setPrivacyModalOpen(false)}
      />
    </div>
  );
}
