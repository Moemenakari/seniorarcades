/**
 * ============================================================
 * AREA PAGE — JOUNIEH, JBEIL (BYBLOS) & BATROUN
 * ============================================================
 * Target search: "arcade rental Jounieh", "carnival games Batroun",
 * "game rental Byblos", "تأجير ألعاب جونية".
 *
 * Unlike the Tripoli, Koura and Beirut pages, this one does not
 * list past events: none in the events records is in these towns,
 * and no venue or festival is ever named on the site. The page
 * covers what is true for any event on this coast — the road from
 * Tripoli, outdoor setup, power and which machines suit a seaside
 * crowd — so it is useful on its own rather than a thin copy of
 * another area page.
 * ============================================================
 */

import React from 'react';
import { LandingPage } from '../../components/LandingPage';

const SITE_URL = 'https://nlgarcadesforevents.vercel.app';

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Arcade Game Rental in Jounieh, Jbeil and Batroun',
  serviceType: 'Arcade game rental',
  description:
    'Arcade and carnival game rental for events in Batroun, Jbeil (Byblos), Jounieh and the Keserwan coast, delivered from Tripoli with setup and on-site staff.',
  provider: { '@id': `${SITE_URL}/#localbusiness` },
  areaServed: [
    { '@type': 'City', name: 'Jounieh' },
    { '@type': 'City', name: 'Byblos', alternateName: 'Jbeil' },
    { '@type': 'City', name: 'Batroun' },
    { '@type': 'AdministrativeArea', name: 'Keserwan' },
  ],
  url: `${SITE_URL}/areas/jounieh-batroun`,
};

export function CoastArea() {
  return (
    <LandingPage
      kicker="Batroun · Jbeil · Jounieh"
      h1="Arcade Game Rental in Jounieh, Jbeil & Batroun"
      lead="We bring arcade and carnival games to events along the coast between Tripoli and Beirut: Batroun, Jbeil (Byblos), Jounieh and the Keserwan towns around them. Delivery, setup, staff and collection come with every rental."
      title="Arcade Game Rental in Jounieh, Jbeil & Batroun"
      description="Rent arcade and carnival games for events in Batroun, Jbeil (Byblos) and Jounieh. Delivered from Tripoli with setup and staff included. WhatsApp 03 919 876."
      canonical="/areas/jounieh-batroun"
      breadcrumb={[
        { label: 'Areas', to: '/areas/jounieh-batroun' },
        { label: 'Jounieh, Jbeil & Batroun', to: '/areas/jounieh-batroun' },
      ]}
      sections={[
        {
          heading: 'On the coast road from our base',
          body: 'Our machines, team and transport start from Tripoli, and Batroun, Jbeil and Jounieh all sit on the coastal highway south of it. That makes this coast a regular run for us, not a special trip: we plan the drive, load the truck for your setup, and have the games installed and tested before your guests arrive.',
        },
        {
          heading: 'Festivals, seafront events and store openings',
          body: 'The coast is busy with outdoor events: town festivals, holiday markets, seafront nights, school and university days, and new shops that want a crowd on opening day. Each needs a different mix, so we suggest machines for your space and your audience rather than a fixed package.',
          bullets: [
            'Crowd-pullers that keep a queue moving: Boxing Machine, King of the Hammer, Whack-a-Mole.',
            'Prize games that bring families back: Claw Machine, Pop & Win.',
            'A centrepiece people photograph and share: the Human Claw Machine.',
            'Head-to-head games for teens and adults: Air Hockey, Racing Simulator, Shooting Game.',
          ],
        },
        {
          heading: 'Outdoor setup by the sea',
          body: 'Electronic machines are safest under cover, out of rain and direct sun, with a steady power supply for the whole event. The Human Claw Machine needs a covered area of about 3 × 3 metres. Tell us early whether your event is indoors, under a tent or in the open, and we plan the space and the power with you before the date, not on the day.',
        },
        {
          heading: 'Book early for the season',
          body: 'Summer festivals, the holiday season and the end of the school year put several events on the same weekends along this coast. Send us the date as soon as you have it, even if the details are not final, and we hold the machines for you.',
        },
      ]}
      faqs={[
        {
          question: 'Can I rent arcade games for an event in Jounieh?',
          answer: 'Yes. Next Level Game rents arcade and carnival games for events in Jounieh and the Keserwan coast, with delivery from Tripoli, installation and on-site staff included. Send the date, the venue and the number of guests on WhatsApp to 03 919 876.',
        },
        {
          question: 'Do you deliver arcade games to Batroun and Jbeil (Byblos)?',
          answer: 'Yes. Batroun and Jbeil are on the coast road between our base in Tripoli and Beirut, and we cover the whole of Lebanon. Delivery, setup and collection are part of the rental.',
        },
        {
          question: 'Can the games be set up outdoors at a seaside festival?',
          answer: 'Yes, with planning. Electronic machines are safest under cover with steady power, and the Human Claw Machine needs a covered area of about 3 × 3 metres. We go through the space and the power supply with you before the event.',
        },
        {
          question: 'How much does it cost to rent arcade games in Jounieh or Batroun?',
          answer: 'The price depends on how many machines you need, how many days you keep them and how far the venue is from Tripoli. Each game page in our catalog shows its own price range; send the details on WhatsApp for a price for the full setup.',
        },
      ]}
      whatsappMessage="Hi, I would like to rent arcade games for an event on the coast. Town: , Date: , Expected guests: "
      ctaHeading="Planning an event in Batroun, Jbeil or Jounieh?"
      ctaBody="Send the town, the date and roughly how many guests. We will tell you which games fit your space and what the full setup costs."
      related={[
        { label: 'Arcade game rental in Beirut', to: '/areas/beirut' },
        { label: 'Arcade game rental in Tripoli & North Lebanon', to: '/areas/tripoli' },
        { label: 'Complete festival supply', to: '/services/festival-supply' },
        { label: 'تأجير ألعاب بالعربي', to: '/ar' },
      ]}
      jsonLd={[serviceSchema]}
      caseStudyPlaces={['Batroun', 'Jbeil', 'Byblos', 'Jounieh', 'Keserwan', 'Kaslik', 'Zouk']}
    />
  );
}
