/**
 * ============================================================
 * LOCATION CAROUSEL COMPONENT
 * ============================================================
 * Final Graduation Project Refactor
 * Purpose: Hand-scrolled showcase of locations where NLG has operated.
 * Features: Native swipe and trackpad scrolling, dynamic data from API.
 * Admin can add locations; they appear here automatically.
 * ============================================================
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import PlaceIcon from '@mui/icons-material/Place';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { API_BASE_URL } from '../config';

interface Location {
  id: number;
  name: string;
  image_url: string;
}

export function LocationCarousel() {
  const [locations, setLocations] = useState<Location[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE_URL}/locations`)
      .then(res => res.json())
      .then(data => {
        setLocations(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <section className="py-8 sm:py-14 bg-[#f8f9fb] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 sm:mb-10">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-3"
            style={{ backgroundColor: 'rgba(229,57,53,0.08)', border: '1px solid rgba(229,57,53,0.2)' }}
          >
            <PlaceIcon className="w-4 h-4 text-[#E53935]" />
            <span
              className="text-xs sm:text-sm font-bold text-[#E53935]"
              style={{ fontFamily: 'Open Sans, sans-serif' }}
            >
              Our Footprint
            </span>
          </div>
          <h2
            className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#1a2332]"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            Where We Have Been Before
          </h2>
          <p
            className="mt-2 text-sm text-gray-500 max-w-md mx-auto"
            style={{ fontFamily: 'Open Sans, sans-serif' }}
          >
            Locations added by our team appear here in real time.
          </p>
        </motion.div>
      </div>

      {/* Loading state */}
      {loading && (
        <div className="flex justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#E53935]" />
        </div>
      )}

      {/* Empty state */}
      {!loading && locations.length === 0 && (
        <div className="text-center py-8">
          <PlaceIcon style={{ fontSize: 48, color: '#d1d5db' }} />
          <p className="mt-3 text-sm text-gray-400 font-semibold uppercase tracking-widest" style={{ fontFamily: 'Open Sans, sans-serif' }}>
            No footprint data available yet
          </p>
        </div>
      )}

      {/* w-max with mx-auto centres a short row and lets a long one scroll */}
      {!loading && locations.length > 0 && (
        <div className="overflow-x-auto snap-x snap-proximity overscroll-x-contain pb-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E53935]"
          tabIndex={0} role="region" aria-label="Where we have been, scroll sideways">
          <div className="flex w-max mx-auto gap-4 sm:gap-6 px-4 sm:px-6">
              {locations.map(loc => (
                <div
                  key={loc.id}
                  className="relative w-60 h-72 sm:w-72 sm:h-80 flex-shrink-0 snap-center rounded-xl sm:rounded-2xl overflow-hidden shadow-md"
                >
                  <ImageWithFallback
                    displayWidth={320}
                    src={loc.image_url}
                    alt={loc.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-2.5 sm:p-4">
                    <div className="flex items-center gap-1.5">
                      <PlaceIcon style={{ fontSize: 14, color: '#FFD700' }} />
                      <span className="text-white font-bold text-sm sm:text-base">{loc.name}</span>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}
    </section>
  );
}
