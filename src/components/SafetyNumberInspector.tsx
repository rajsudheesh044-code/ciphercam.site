import { useState } from 'react';
import { ShieldAlert, ShieldCheck } from 'lucide-react';

const LOCAL_FINGERPRINT = [
  '48291',
  '05734',
  '91620',
  '38415',
  '72094',
  '61583',
  '20497',
  '83912',
  '54106',
  '19847',
  '67325',
  '90418',
];

const MISMATCH_FINGERPRINT = [
  '48291',
  '05734',
  '91620',
  '38415',
  '72094',
  '61583',
  '20497',
  '83912',
  '54106',
  '19847',
  '67325',
  '31902',
];

export function SafetyNumberInspector() {
  const [state, setState] = useState<'match' | 'mismatch'>('match');
  const peerBlocks = state === 'match' ? LOCAL_FINGERPRINT : MISMATCH_FINGERPRINT;

  return (
    <div className="rounded-2xl border border-slate-800 bg-[#0C111B] p-6 md:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <p className="font-mono text-xs text-cyan-300">
            IDENTITY VERIFICATION CHECK
          </p>
          <h3 className="mt-1 text-lg font-semibold text-white">
            60-Digit Safety Number Verification
          </h3>
        </div>

        <div className="flex items-center gap-1 rounded-lg border border-slate-800 bg-[#06080D] p-1">
          <button
            type="button"
            onClick={() => setState('match')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
              state === 'match'
                ? 'bg-emerald-500/20 text-emerald-200 ring-1 ring-emerald-400/50'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Verified Match
          </button>
          <button
            type="button"
            onClick={() => setState('mismatch')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-400 ${
              state === 'mismatch'
                ? 'bg-rose-500/20 text-rose-200 ring-1 ring-rose-400/50'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Key Mismatch
          </button>
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-slate-300">
        Each CipherCam session derives a deterministic 60-digit safety number from both endpoints&apos; identity keys. Comparing the 12 five-digit blocks confirms the call or ephemeral chat is free of interception.
      </p>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-800 bg-[#06080D] p-4">
          <p className="text-xs font-medium text-slate-400">Local Android Device</p>
          <div className="mt-3 grid grid-cols-3 gap-2 font-mono text-xs tabular-nums text-cyan-100">
            {LOCAL_FINGERPRINT.map((block, idx) => (
              <span
                key={`local-${idx}`}
                className="rounded border border-slate-800/80 bg-[#0E1420] px-2 py-1 text-center tracking-wider"
              >
                {block}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-[#06080D] p-4">
          <p className="text-xs font-medium text-slate-400">Remote Participant</p>
          <div className="mt-3 grid grid-cols-3 gap-2 font-mono text-xs tabular-nums">
            {peerBlocks.map((block, idx) => {
              const differs = block !== LOCAL_FINGERPRINT[idx];
              return (
                <span
                  key={`peer-${idx}`}
                  className={`rounded border px-2 py-1 text-center tracking-wider ${
                    differs
                      ? 'border-rose-400/60 bg-rose-500/20 text-rose-200'
                      : 'border-slate-800/80 bg-[#0E1420] text-cyan-100'
                  }`}
                >
                  {block}
                </span>
              );
            })}
          </div>
        </div>
      </div>

      <div
        className={`mt-5 flex items-start gap-3 rounded-xl border p-3.5 text-xs leading-relaxed ${
          state === 'match'
            ? 'border-emerald-500/40 bg-emerald-950/35 text-emerald-200'
            : 'border-rose-500/45 bg-rose-950/35 text-rose-200'
        }`}
      >
        {state === 'match' ? (
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
        ) : (
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
        )}
        <span>
          {state === 'match'
            ? '60-DIGIT VERIFIED: All 60 digits match across both Android endpoints. Identity keys and DTLS-SRTP / X25519 session setup are authentic.'
            : 'MISMATCH WARNING (Block 12 differs): The participant’s identity key changed or does not match. Do not trust the session until safety numbers are re-verified.'}
        </span>
      </div>
    </div>
  );
}
