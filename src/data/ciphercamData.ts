export type FeatureCategory =
  | 'all'
  | 'calls-rooms'
  | 'language-captions'
  | 'crypto-privacy'
  | 'moderation-bans';

export interface CipherCamFeature {
  id: string;
  index: string;
  name: string;
  category: Exclude<FeatureCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  technicalDetail: string;
  mechanism: string;
  featuredSpan?: boolean;
}

export const CATEGORY_TABS: { id: FeatureCategory; label: string }[] = [
  { id: 'all', label: 'All Features (11)' },
  { id: 'calls-rooms', label: 'Calls & Rooms' },
  { id: 'language-captions', label: 'Language & Captions' },
  { id: 'crypto-privacy', label: 'Cryptography & Privacy' },
  { id: 'moderation-bans', label: 'Moderation & Bans' },
];

export const CIPHERCAM_FEATURES: CipherCamFeature[] = [
  {
    id: 'rooms-option',
    index: '01',
    name: 'Rooms Option',
    category: 'calls-rooms',
    categoryLabel: 'Calls & Rooms',
    summary: 'Dedicated room spaces for group sessions and calls.',
    technicalDetail:
      'Create isolated, session-scoped room spaces on Android where multiple verified participants can join voice, video, and ephemeral text sessions under unified room rules.',
    mechanism: 'Session-scoped multi-participant rooms',
    featuredSpan: true,
  },
  {
    id: 'e2ee-webrtc-calls',
    index: '02',
    name: 'End-to-End Encrypted (E2EE) WebRTC Calls',
    category: 'calls-rooms',
    categoryLabel: 'Calls & Rooms',
    summary: 'Encrypted voice and video calls protected with DTLS-SRTP.',
    technicalDetail:
      'Peer-to-peer and room media streams negotiate cryptographic keys directly between endpoints using Datagram Transport Layer Security (DTLS) and Secure Real-time Transport Protocol (SRTP).',
    mechanism: 'WebRTC · DTLS-SRTP media encryption',
  },
  {
    id: 'call-voice-translation',
    index: '03',
    name: 'Call Voice Translation',
    category: 'language-captions',
    categoryLabel: 'Language & Captions',
    summary: 'Real-time voice translation across 13+ languages during calls.',
    technicalDetail:
      'Spoken audio during active voice and video calls is translated in real time across 13+ supported languages so participants speaking different languages can communicate clearly across Android devices.',
    mechanism: '13+ languages · Real-time voice translation',
  },
  {
    id: 'live-captions',
    index: '04',
    name: 'Live Captions (CC)',
    category: 'language-captions',
    categoryLabel: 'Language & Captions',
    summary: 'Real-time closed captions across 13+ languages for calls and audio.',
    technicalDetail:
      'Live on-screen closed captioning transcribes spoken dialogue across 13+ languages during active calls and audio streams for clarity in quiet environments and accessibility.',
    mechanism: '13+ languages · Live audio closed captions',
  },
  {
    id: 'own-language-chat',
    index: '05',
    name: 'Own-Language Chat',
    category: 'language-captions',
    categoryLabel: 'Language & Captions',
    summary: 'Ability to chat in your own preferred language across 13+ supported languages.',
    technicalDetail:
      'Each participant can write and read text messages in their chosen native language (13+ languages supported) while keeping the conversation thread synchronized across room members.',
    mechanism: '13+ languages · Preferred language rendering',
  },
  {
    id: 'ephemeral-chat',
    index: '06',
    name: 'Ephemeral / Auto-Delete Chat',
    category: 'crypto-privacy',
    categoryLabel: 'Cryptography & Privacy',
    summary:
      'Chat messages automatically delete after viewing or session close, backed by X25519 ECDH key exchange and AES-GCM encryption.',
    technicalDetail:
      'Messages are encrypted client-side with AES-GCM using shared secrets derived via X25519 Elliptic-Curve Diffie-Hellman key exchange, then purged automatically once viewed or when the session closes.',
    mechanism: 'X25519 ECDH · AES-GCM · Zero persistence',
    featuredSpan: true,
  },
  {
    id: 'perfect-forward-secrecy',
    index: '07',
    name: 'Perfect Forward Secrecy',
    category: 'crypto-privacy',
    categoryLabel: 'Cryptography & Privacy',
    summary: 'Session-level key protection safeguarding past and future communications.',
    technicalDetail:
      'Ephemeral session keys are freshly negotiated per session and never reused. Compromising any single key cannot expose past recordings, messages, or future sessions.',
    mechanism: 'Isolated ephemeral session key rotation',
  },
  {
    id: 'safety-number-verification',
    index: '08',
    name: '60-Digit Safety Number Verification',
    category: 'crypto-privacy',
    categoryLabel: 'Cryptography & Privacy',
    summary: '60-digit safety number check to verify connection security and identity.',
    technicalDetail:
      'Both endpoints derive an identical 60-digit cryptographic fingerprint from their public identity keys, allowing callers to confirm there is no interception before sharing sensitive audio or text.',
    mechanism: '12 × 5-digit identity key fingerprint',
  },
  {
    id: 'no-screenshot-recording',
    index: '09',
    name: 'No Screenshot & No Screen Recording',
    category: 'crypto-privacy',
    categoryLabel: 'Cryptography & Privacy',
    summary: 'Blocks screenshots and screen recording attempts.',
    technicalDetail:
      'Enforces Android display surface protection to block system screenshots, screen casting, and background screen recording while active rooms, calls, or ephemeral chats are open.',
    mechanism: 'Android surface capture prevention',
  },
  {
    id: 'instant-ban',
    index: '10',
    name: 'Instant Ban',
    category: 'moderation-bans',
    categoryLabel: 'Moderation & Bans',
    summary: 'Immediate enforcement ban for severe violations.',
    technicalDetail:
      'Severe policy breaches or abusive activity trigger an immediate access revocation, terminating active room participation without delay.',
    mechanism: 'Zero-delay violation revocation',
  },
  {
    id: 'three-strike-ban',
    index: '11',
    name: '3-Strike Ban System',
    category: 'moderation-bans',
    categoryLabel: 'Moderation & Bans',
    summary: 'Progressive 3-strike network and hardware ban enforcement.',
    technicalDetail:
      'Repeated violations escalate across three documented strikes, culminating in combined network-level and Android hardware-level ban enforcement.',
    mechanism: 'Progressive 3-strike network & hardware lock',
  },
];

export const PLATFORM_SPECS = [
  { label: 'Target Platform', value: 'Android Phones Only' },
  { label: 'Language Support', value: '13+ Languages' },
  { label: 'Media Transport', value: 'WebRTC · DTLS-SRTP' },
  { label: 'Message Cipher', value: 'X25519 · AES-GCM' },
];

export const CREATOR_INFO = {
  appName: 'CipherCam',
  creatorName: 'Sudheesh Raj',
  role: 'Founder',
  originPlace: 'Ezhuthachan, Kerala, India',
  email: 'ciphercam1@gmail.com',
  platformNote: 'Android Smartphones Only (Coming Soon)',
  privacyPolicyUrl: 'https://rajsudheesh044-code.github.io/ciphercam-privacy../',
};
