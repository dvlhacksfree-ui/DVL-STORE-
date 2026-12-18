export type StoreView = 'home' | 'android' | 'ios' | 'gameplay' | 'proofs';

export type PanelPlatform = 'Android' | 'iOS';

export interface PanelPlan {
  id: string;
  platform: PanelPlatform;
  durationLabel: string;
  validity: string;
  price: number;
  badge?: string;
  features: string[];
}

export interface GameplayClip {
  id: string;
  title: string;
  platform: PanelPlatform;
  duration: string;
  fps: string;
  device: string;
  thumbnail: string;
  highlights: string[];
  description: string;
}

export interface ProofItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'payment' | 'delivery' | 'video';
  amount?: string;
  method?: string;
  timestamp: string;
  planName: string;
  customerHandle: string;
  imageUrl?: string;
  utrMasked?: string;
}

export interface PurchaseRecord {
  id: string;
  planId: string;
  platform: PanelPlatform;
  durationLabel: string;
  validity: string;
  price: number;
  utr: string;
  licenseKey: string;
  purchasedAt: number;
}

export const STORE_LOGO_URL = '/assets/devil_logo_transparent.png';
export const DEFAULT_SCANNER_QR_URL = '/assets/aistudio/Screenshot_20261215-225449_GPay_95cc6103.png';
export const REPURCHASE_COOLDOWN_MS = 3 * 60 * 1000;

export const ANDROID_PLANS: PanelPlan[] = [
  {
    id: 'android-1d',
    platform: 'Android',
    durationLabel: '1 Day Access',
    validity: '1 Day',
    price: 70,
    features: [
      'Aimbot',
      'Smooth Drag Aim',
      'ESP Line',
      'Fast Setup',
      'Instant Key',
    ],
  },
  {
    id: 'android-10d',
    platform: 'Android',
    durationLabel: '10 Days Access',
    validity: '10 Days',
    price: 200,
    badge: 'Popular',
    features: [
      'Silent Aim + Drag',
      'Recoil Control',
      'ESP Line + Box',
      'Player Location',
      'Setup Support',
    ],
  },
  {
    id: 'android-15d',
    platform: 'Android',
    durationLabel: '15 Days Access',
    validity: '15 Days',
    price: 250,
    badge: 'Best Value',
    features: [
      'Full Aimbot + Silent Aim',
      'Advanced Recoil Control',
      'ESP Line + Box + Skeleton',
      'Anti-Ban Safety Shield',
      '24/7 Priority Support',
    ],
  },
];

export const IOS_PLANS: PanelPlan[] = [
  {
    id: 'ios-1d',
    platform: 'iOS',
    durationLabel: '1 Day Access',
    validity: '1 Day',
    price: 195,
    features: [
      'Safe iOS Aimbot',
      'Smooth Drag Tuning',
      'ESP Line + Health Bar',
      'No-Jailbreak Certificate',
      'Instant Auto Delivery',
    ],
  },
  {
    id: 'ios-3d',
    platform: 'iOS',
    durationLabel: '3 Days Access',
    validity: '3 Days',
    price: 465,
    badge: 'Popular',
    features: [
      'Precision Silent Aim',
      'Recoil Stabilizer',
      'Full ESP Box & Distance',
      'Anti-Revoke Protection',
      'Priority Setup Support',
    ],
  },
  {
    id: 'ios-7d',
    platform: 'iOS',
    durationLabel: '7 Days Access',
    validity: '7 Days',
    price: 945,
    badge: 'VIP Access',
    features: [
      'Pro iOS Aim + Headlock',
      'Custom Sensitivity Profile',
      'Full ESP + Radar Overlay',
      'Backup Certificate Included',
      '24/7 VIP Concierge Support',
    ],
  },
];

export const GAMEPLAY_CLIPS: GameplayClip[] = [
  {
    id: 'clip-android-1',
    title: 'Android Panel — Smooth Drag & 120 FPS Tracking',
    platform: 'Android',
    duration: '0:42',
    fps: '120 FPS',
    device: 'Snapdragon 8 Gen 3',
    thumbnail: '/src/assets/images/gameplay_android_arena_1797355065914.jpg',
    highlights: ['Aimbot', 'ESP Line', 'Zero Frame Drop'],
    description:
      'Live ranked arena demonstration showing instant target lock, smooth drag recoil control, and clean ESP visibility on Android without lag.',
  },
  {
    id: 'clip-ios-1',
    title: 'iOS Panel — Rooftop Long-Range & Silent Aim',
    platform: 'iOS',
    duration: '0:56',
    fps: '120 FPS',
    device: 'iPhone 15 Pro Max',
    thumbnail: '/src/assets/images/gameplay_ios_rooftop_1797355067067.jpg',
    highlights: ['iOS No-Jailbreak', 'Silent Aim', 'Distance ESP'],
    description:
      'Clean non-jailbroken iOS certificate build running smoothly at native ProMotion refresh rates with precision silent aim calibration.',
  },
  {
    id: 'clip-android-2',
    title: 'Close-Quarters Clutch — Recoil Control & Box ESP',
    platform: 'Android',
    duration: '0:38',
    fps: '90 FPS',
    device: 'OnePlus 12R',
    thumbnail: '/src/assets/images/gameplay_close_combat_1797355066146.jpg',
    highlights: ['Recoil Control', 'ESP Box', 'Fast Setup'],
    description:
      'Close-range multi-target engagement showcasing steady crosshair stabilization and instant enemy position indicators.',
  },
];

export const INITIAL_PROOFS: ProofItem[] = [
  {
    id: 'proof-gpay-1',
    title: 'Instant Delivery 😊',
    subtitle: 'Verified ₹1,000 GPay order completed with instant key delivery',
    category: 'payment',
    amount: '₹1,000',
    method: 'Google Pay',
    timestamp: '17 Nov 2026 · Verified',
    planName: 'Devil Store VIP Order',
    customerHandle: 'Verified Customer',
    imageUrl: '/assets/aistudio/Screenshot_20261206-175616_GPay_87f04270.png',
  },
  {
    id: 'proof-gpay-2',
    title: '100% Safe Panel 😄',
    subtitle: 'Main ID safe panel order verified via PhonePe / Google Pay',
    category: 'payment',
    amount: '₹350',
    method: 'Google Pay',
    timestamp: '1 Dec 2026 · Verified',
    planName: 'Main ID Safe Panel',
    customerHandle: 'Verified Customer',
    imageUrl: '/assets/aistudio/Screenshot_20261206-175510_GPay_2186965c.png',
  },
  {
    id: 'proof-gpay-3',
    title: 'Main ID Safe 😁',
    subtitle: 'Verified ₹250 payment received — instant setup delivered',
    category: 'delivery',
    amount: '₹250',
    method: 'Google Pay',
    timestamp: '1 Dec 2026 · Verified',
    planName: 'Safe Main ID Access',
    customerHandle: 'Verified Customer',
    imageUrl: '/assets/aistudio/Screenshot_20261206-175556_GPay_ecf96b84.png',
  },
  {
    id: 'proof-gpay-4',
    title: '100% Final VIP 😊',
    subtitle: '100% Final VIP order completed and activated immediately',
    category: 'delivery',
    amount: '₹160',
    method: 'Google Pay',
    timestamp: '28 Nov 2026 · Verified',
    planName: 'VIP Panel Access',
    customerHandle: 'Verified Customer',
    imageUrl: '/assets/aistudio/Screenshot_20261206-175608_GPay_a3054f31.png',
  },
];
