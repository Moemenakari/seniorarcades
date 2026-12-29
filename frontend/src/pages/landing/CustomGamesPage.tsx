/**
 * ============================================================
 * SERVICE PAGE — CUSTOM GAMES
 * ============================================================
 * Target search: "custom carnival games Lebanon", "branded
 * prize wheel Lebanon", "custom event games Lebanon".
 *
 * Silent on prices and lead times: neither has been confirmed,
 * so the page asks instead of promising.
 * ============================================================
 */

import React from 'react';
import { LandingPage } from '../../components/LandingPage';
import { CUSTOM_DESIGNS } from '../../components/customDesigns';

const SITE_URL = 'https://nlgarcadesforevents.vercel.app';

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Custom Game Design and Building',
  serviceType: 'Custom event and carnival games',
  description:
    'Design and building of custom entertainment games in Lebanon: branded prize wheels, carnival stands and event challenges.',
  provider: {
    '@type': 'LocalBusiness',
    name: 'Next Level Game',
    telephone: '+961-3-919-876',
    address: { '@type': 'PostalAddress', addressLocality: 'Tripoli', addressCountry: 'LB' },
  },
  areaServed: { '@type': 'Country', name: 'Lebanon' },
  url: `${SITE_URL}/services/custom-games`,
};

export function CustomGamesPage() {
  return (
    <LandingPage
      kicker="Custom-made games"
      h1="Custom Games Made in Lebanon"
      lead="Next Level Game designs and builds entertainment games to order in Lebanon: branded prize wheels, carnival stands and challenges made around your event. Send the idea on WhatsApp, approve the design, and we make it."
      title="Custom Event & Carnival Games in Lebanon | Next Level"
      description="Custom games designed and built in Lebanon: branded prize wheels, carnival stands and event challenges with your colours and logo. WhatsApp 03 919 876."
      canonical="/services/custom-games"
      breadcrumb={[
        { label: 'Services', to: '/services' },
        { label: 'Custom Games', to: '/services/custom-games' },
      ]}
      gallery={CUSTOM_DESIGNS}
      galleryNote="Design concepts. Yours is drawn in your own colours and sizes."
      sections={[
        {
          heading: 'What we can make',
          body: 'If it gets people playing, ask us. Requests usually start from one of these:',
          bullets: [
            'Prize wheels carrying your brand, your colours and your own prizes',
            'Carnival stands such as Smash Cans, ring toss and bucket toss',
            'Challenges for a store opening, a product launch or a sponsor corner',
            'Matching vests and branding for the team running your event',
            'A matching set of games for a festival or a school fair',
          ],
        },
        {
          heading: 'How it works',
          body: 'You send the idea: a sketch, a photo of something you saw, or one sentence. We draw the game with its size, colours and logo, and you ask for changes until it looks right. We build it only after you approve the design.',
        },
        {
          heading: 'What to send us',
          body: 'Tell us where the game will stand, indoors or outdoors, the space you have, who will play, and the date you need it. If it carries a brand, send the logo file. That is enough for a first answer.',
        },
      ]}
      faqs={[
        {
          question: 'Can you put our logo and colours on the game?',
          answer: 'Yes. Custom games are drawn around your brand: colours, logo, wording and the prizes shown on the game. You see the design and approve it before we build.',
        },
        {
          question: 'Can you copy a game I saw abroad?',
          answer: 'Send us the photo or video. We can make a game that plays the same way, with its own design and your branding on it.',
        },
        {
          question: 'How much does a custom game cost and how long does it take?',
          answer: 'It depends on the size, the materials and the lighting, so we quote each game separately. Send the idea and your date to 03 919 876 on WhatsApp and we answer with a price and a schedule.',
        },
      ]}
      whatsappMessage="Hi, I want a custom game made. My idea: , Event or brand: , Date: "
      ctaHeading="Got a game in mind?"
      ctaBody="Send a sketch, a photo or a sentence. We tell you how we would build it."
      related={[
        { label: 'Store opening games', to: '/events/store-openings' },
        { label: 'Complete festival supply', to: '/services/festival-supply' },
        { label: 'Rent ready-made games', to: '/services/arcade-rental' },
        { label: 'Buy arcade machines', to: '/services/buy-arcade-machines' },
      ]}
      jsonLd={[serviceSchema]}
    />
  );
}
