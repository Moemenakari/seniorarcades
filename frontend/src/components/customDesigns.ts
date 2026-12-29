export interface GalleryImage {
  src: string;
  alt: string;
  name: string;
  width: number;
  height: number;
  /** Fills the space around a picture that is not 4:5. */
  background?: string;
}

/** Design renders of games NLG can build to order. Not photos of finished units. */
export const CUSTOM_DESIGNS: GalleryImage[] = [
  {
    src: '/images/custom/custom-spin-and-win-wheel.webp',
    alt: 'Design of a branded spin and win prize wheel with lit columns and space for a company logo',
    name: 'Branded Spin & Win',
    width: 1122,
    height: 1402,
  },
  {
    src: '/images/custom/custom-smash-cans-stand.webp',
    alt: '3D design of a red and gold Smash Cans carnival stand with an arched light frame and wheels',
    name: 'Smash Cans Carnival Stand',
    width: 882,
    height: 1402,
  },
  {
    src: '/images/custom/custom-staff-vest.webp',
    alt: 'Design of an orange staff vest with Next Level Game branding, front and back',
    name: 'Branded Team Vest',
    width: 1000,
    height: 692,
    background: '#f4f0e8',
  },
];
