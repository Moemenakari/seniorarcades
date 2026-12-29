export interface GalleryImage {
  src: string;
  alt: string;
  name: string;
  width: number;
  height: number;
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
];
