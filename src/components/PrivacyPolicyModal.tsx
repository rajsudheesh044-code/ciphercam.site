import { useEffect } from 'react';
import { Shield, X } from 'lucide-react';
import { CREATOR_INFO } from '../data/ciphercamData';

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrivacyPolicyModal({ isOpen, onClose }: PrivacyPolicyModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#06080D]/80 px-4 py-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-policy-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-cyan-400/30 bg-[#0C111B] p-6 md:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.75)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <Shield className="h-5 w-5 text-cyan-300 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-mono text-xs text-cyan-300">
                CIPHERCAM · OFFICIAL PRIVACY POLICY
              </p>
              <h3
                id="privacy-policy-modal-title"
                className="mt-1 text-xl font-semibold tracking-tight text-white"
              >
                Privacy Policy
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Privacy Policy dialog"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-300">
          <p>
            <strong className="text-white">CipherCam</strong> is an upcoming Android-only communication application administered solely by{' '}
            <strong className="text-white">{CREATOR_INFO.creatorName}</strong> from{' '}
            <strong className="text-white">{CREATOR_INFO.originPlace}</strong>.
          </p>

          <div>
            <h4 className="font-semibold text-white">1. Informational Website Scope</h4>
            <p className="mt-1 text-slate-300">
              This public website serves solely to store and display official product details for CipherCam. It does not collect user accounts, social media profiles, chat logs, payment information, or tracking analytics.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white">2. Zero-Retention App Architecture</h4>
            <p className="mt-1 text-slate-300">
              In the CipherCam Android app, voice and video calls use End-to-End Encrypted WebRTC (DTLS-SRTP), and Ephemeral Chat uses X25519 ECDH key exchange with AES-GCM encryption so messages automatically delete after viewing or session close.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white">3. Screen Capture &amp; Safety Enforcement</h4>
            <p className="mt-1 text-slate-300">
              CipherCam enforces Android display surface protection to block screenshots and screen recording, alongside 60-digit safety number checks, Instant Ban for severe violations, and a 3-Strike Ban System.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white">4. Administrator Contact</h4>
            <p className="mt-1 text-slate-300">
              Questions regarding privacy or policy updates can be sent directly to{' '}
              <a
                href={`mailto:${CREATOR_INFO.email}?subject=CipherCam%20Privacy%20Policy`}
                className="font-mono text-cyan-300 underline-offset-4 hover:underline"
              >
                {CREATOR_INFO.email}
              </a>
              .
            </p>
          </div>
        </div>

        <div className="mt-6 flex justify-end border-t border-slate-800 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-cyan-400/50 bg-cyan-400/15 px-4 py-2 text-sm font-semibold text-cyan-200 transition-colors hover:bg-cyan-400/25 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 whitespace-nowrap shrink-0"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
