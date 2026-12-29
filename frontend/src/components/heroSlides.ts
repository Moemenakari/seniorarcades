export interface HeroSlide {
  /** File name in /images/events or /images/custom, without extension. */
  src: string;
  srcSmall?: string;
  alt: string;
  caption: string;
  captionAr: string;
  to: string;
  /** Set for pictures that are designs, so nobody takes them for a photo. */
  isDesign?: boolean;
  fit?: 'cover' | 'contain';
}

const EVENTS = '/images/events';

export const HERO_SLIDES: HeroSlide[] = [
  {
    src: `${EVENTS}/game-cabin-day.webp`, srcSmall: `${EVENTS}/game-cabin-day-640.webp`,
    alt: 'Next Level Game cabin with air hockey, whack-a-mole, racing and claw machine at an outdoor event in Lebanon',
    caption: 'Our games, set up at your event', captionAr: 'كل الألعاب لعندك', to: '/catalog',
  },
  {
    src: `${EVENTS}/full-event-setup.webp`, srcSmall: `${EVENTS}/full-event-setup-640.webp`,
    alt: 'Design of a full event with a human claw machine, carnival games, bungee trampoline and arcade machines',
    caption: 'Build your event', captionAr: 'ركّب إيفنتك متل ما بدّك', to: '/build-your-event', isDesign: true,
  },
  {
    src: `${EVENTS}/human-claw-machine.webp`, srcSmall: `${EVENTS}/human-claw-machine-640.webp`,
    alt: 'Human Claw Machine by Next Level Game full of plush toys at an event in Lebanon',
    caption: 'Human Claw Machine', captionAr: 'إنت الملقط!', to: '/sponsorship',
  },
  {
    src: `${EVENTS}/game-cabin-night.webp`, srcSmall: `${EVENTS}/game-cabin-night-640.webp`,
    alt: 'People gathered around the Next Level Game cabin at night',
    caption: 'Nights that stay busy', captionAr: 'العجقة علينا', to: '/services/festival-supply',
  },
  {
    src: '/images/custom/custom-spin-and-win-wheel.webp',
    alt: 'Design of a branded spin and win wheel with space for a company logo',
    caption: 'Designed for your brand', captionAr: 'منصمّملك لعبتك بلوغوك', to: '/services/custom-games', isDesign: true,
  },
  {
    src: `${EVENTS}/claw-machine.webp`, srcSmall: `${EVENTS}/claw-machine-640.webp`,
    alt: 'Claw machine filled with blue and pink plush toys',
    caption: 'Claw machines', captionAr: 'الدبدوب ناطرك', to: '/catalog',
  },
  {
    src: '/images/custom/custom-staff-vest.webp',
    alt: 'Design of an orange Next Level Game staff vest with game stickers, front and back',
    caption: 'Matching team vests', captionAr: 'حتى الجيليه منصمّمها', to: '/services/custom-games', isDesign: true, fit: 'contain',
  },
];
