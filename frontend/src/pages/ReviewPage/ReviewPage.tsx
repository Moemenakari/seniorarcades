import React from 'react';
import { Seo } from '../../components/Seo';
import { Testimonials } from '../../components/Testimonials';

/** Short link to send to customers after an event: /review */
export function ReviewPage() {
  return (
    <>
      <Seo
        title="Leave a Review | Next Level Game"
        description="Played with Next Level Game or hired us for an event in Lebanon? Rate it and tell others how it went."
        canonical="/review"
        noindex
      />
      <Testimonials headingLevel="h1" />
    </>
  );
}
