import { useEffect, useState } from 'react';
import { Shield, X } from 'lucide-react';
import { CREATOR_INFO } from '../data/ciphercamData';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const KERALA_STUDIO_IMAGE_SRC = './src/assets/images/ezhuthachan_kerala_studio_1797091468694.jpg';

export function AboutModal({ isOpen, onClose }: AboutModalProps) {
  const [imgFailed, setImgFailed] = useState(false);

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
      aria-labelledby="about-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-cyan-400/30 bg-[#0C111B] p-6 md:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.75)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <p className="font-mono text-xs text-cyan-300">
              ABOUT · {CREATOR_INFO.appName.toUpperCase()}
            </p>
            <h3
              id="about-modal-title"
              className="mt-1 text-xl font-semibold tracking-tight text-white"
            >
              About CipherCam
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close About dialog"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-12 sm:items-center">
          <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#06080D] sm:col-span-5">
            {!imgFailed ? (
              <img
                src={KERALA_STUDIO_IMAGE_SRC}
                alt="Workspace in Ezhuthachan, Kerala"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-44 w-full object-cover"
              />
            ) : (
              <div className="flex h-44 flex-col items-center justify-center p-4 text-center">
                <Shield className="h-8 w-8 text-cyan-300" aria-hidden="true" />
                <p className="mt-2 text-xs text-slate-400">Ezhuthachan, Kerala</p>
              </div>
            )}
          </div>

          <div className="space-y-3 text-sm leading-relaxed text-slate-300 sm:col-span-7">
            <p>
              <strong className="font-semibold text-white">CipherCam</strong> is an upcoming Android-only communication application founded by{' '}
              <strong className="font-semibold text-white">{CREATOR_INFO.creatorName}</strong> from{' '}
              <strong className="font-semibold text-white">{CREATOR_INFO.originPlace}</strong>.
            </p>
            <p className="text-slate-400">
              This portal stores and displays official product documentation for CipherCam—including 13+ language support, encrypted WebRTC calls, rooms, and ephemeral messaging—with no social feeds, live chat, shopping, or payment features.
            </p>
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-800 pt-5 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-medium text-slate-400">Application</dt>
            <dd className="mt-1 text-sm font-semibold text-white">{CREATOR_INFO.appName}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-slate-400">Founder</dt>
            <dd className="mt-1 text-sm font-semibold text-white">
              {CREATOR_INFO.creatorName}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-slate-400">Location</dt>
            <dd className="mt-1 text-sm font-semibold text-white">
              {CREATOR_INFO.originPlace}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-slate-400">Platform &amp; Languages</dt>
            <dd className="mt-1 text-sm font-semibold text-white">
              Android Only · 13+ Languages
            </dd>
          </div>
        </dl>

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
