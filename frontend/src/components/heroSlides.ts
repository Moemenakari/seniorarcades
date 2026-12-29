export interface HeroAction {
  label: string;
  /** A route, or a `#id` on the home page. */
  to: string;
}

export interface HeroSlide {
  src: string;
  srcSmall?: string;
  alt: string;
  title: string;
  /** Second line of the title, in the brand red. */
  titleAccent?: string;
  titleAr?: string;
  text?: string;
  actions: HeroAction[];
  /** Set for pictures that are designs, so nobody takes them for a photo. */
  isDesign?: boolean;
  /** The picture is wide enough to fill a computer screen without cropping its subject. */
  isWide?: boolean;
  /** An upright picture: shown whole on a computer screen instead of cropped. */
  isTall?: boolean;
  /** Where to hold the picture when it is cropped. Slides without it drift sideways. */
  focus?: string;
}

const EVENTS = '/images/events';

/** The first slide carries the page's only h1, so it must stay first. */
export const HERO_SLIDES: HeroSlide[] = [
  {
    src: `${EVENTS}/game-cabin-day.webp`, srcSmall: `${EVENTS}/game-cabin-day-640.webp`,
    alt: 'Next Level Game cabin with air hockey, whack-a-mole, racing and claw machine at an outdoor event in Lebanon',
    title: 'Rent & Buy Arcade Games', titleAccent: 'in Lebanon',
    actions: [{ label: 'See the games', to: '#catalog' }],
  },
  {
    src: `${EVENTS}/full-event-setup.webp`, srcSmall: `${EVENTS}/full-event-setup-640.webp`,
    alt: 'Design of a full event with a human claw machine, carnival games, bungee trampoline and arcade machines',
    title: 'Build your event', titleAr: 'ركّب إيفنتك متل ما بدّك',
    actions: [
      { label: 'Festival', to: '/build-your-event?type=festival' },
      { label: 'School', to: '/build-your-event?type=school' },
      { label: 'University', to: '/build-your-event?type=university' },
      { label: 'Birthday', to: '/build-your-event?type=birthday' },
      { label: 'Store opening', to: '/build-your-event?type=brand' },
    ],
    isDesign: true, isWide: true,
  },
  {
    src: `${EVENTS}/human-claw-machine.webp`, srcSmall: `${EVENTS}/human-claw-machine-640.webp`,
    alt: 'Human Claw Machine by Next Level Game full of plush toys at an event in Lebanon',
    title: 'Human Claw Machine', titleAr: 'إنت الملقط!',
    text: 'Come and win your best today. We have a lot more games.',
    actions: [{ label: 'Discover it', to: '/sponsorship' }],
  },
  {
    src: `${EVENTS}/claw-machine-tall.webp`, srcSmall: `${EVENTS}/claw-machine-tall-640.webp`,
    alt: 'Claw machine filled with blue and pink plush toys',
    title: 'Claw Machine', titleAr: 'الدبدوب ناطرك',
    text: 'Come and win your best today. We have a lot more games.',
    actions: [{ label: 'See more games', to: '/catalog' }],
    isTall: true, focus: '50% 35%',
  },
  {
    src: '/images/custom/custom-spin-and-win-wheel.webp',
    alt: 'Design of a branded spin and win wheel with space for a company logo',
    title: 'Your brand on the game', titleAr: 'منصمّملك لعبتك بلوغوك',
    actions: [{ label: 'Design your game', to: '/services/custom-games' }],
    isDesign: true, isTall: true, focus: '50% 30%',
  },
  {
    src: `${EVENTS}/game-cabin-night.webp`, srcSmall: `${EVENTS}/game-cabin-night-640.webp`,
    alt: 'People gathered around the Next Level Game cabin at night',
    title: 'We bring the crowd', titleAr: 'العجقة علينا',
    actions: [{ label: 'Our services', to: '/services' }],
  },
];
