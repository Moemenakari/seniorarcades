/**
 * ============================================================
 * FRONTEND HERO COMPONENT
 * ============================================================
 * Final Graduation Project Refactor
 * Purpose: High-impact introduction to the NLG brand.
 * Features: full-width slideshow with a title and buttons on
 * each picture, then a short strip with what we offer.
 * ============================================================
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { HeroSlideshow } from './HeroSlideshow';
import { useGameCount } from '../hooks/useGameCount';

const WHATSAPP_HREF = `https://wa.me/9613919876?text=${encodeURIComponent('Hi, I want to ask about your games.')}`;

export function Hero() {
  const gameCount = useGameCount();
  // Games follows the live catalog; the other figures were confirmed by the
  // business owner. "Events" is a running total, not a yearly rate.
  const stats = [
    { value: gameCount ? String(gameCount) : '…', label: 'games' },
    { value: '1000+', label: 'events' },
    { value: '100%', label: 'satisfaction' },
  ];

  return (
    <section style={{ backgroundColor: '#1a2332' }}>
      <div className="h-[74vh] min-h-[460px] max-h-[640px] lg:h-[82vh] lg:min-h-[560px] lg:max-h-[820px]">
        <HeroSlideshow />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-7 lg:flex lg:items-center lg:justify-between lg:gap-10">
        <div className="max-w-2xl">
          <p lang="ar" dir="rtl" className="text-lg sm:text-xl text-white font-semibold text-left">
            نوفر ألعاب أركيد وكرنفال احترافية لجميع الإيفنتات والمهرجانات في لبنان
          </p>
          <p className="mt-1.5 text-sm sm:text-base text-gray-300 leading-relaxed" style={{ fontFamily: 'Open Sans, sans-serif' }}>
            Boxing, basketball, shooting games, inflatables & more for parties, corporate events & festivals.
            {' '}Call us: <a href="tel:+9613919876" className="text-[#FFD700] hover:underline whitespace-nowrap">03 919 876</a>
          </p>
          <p className="mt-2 text-xs sm:text-sm text-gray-400">
            {stats.map((stat, i) => (
              <span key={stat.label}>
                {i > 0 && ' · '}
                <strong style={{ color: '#FFD700' }}>{stat.value}</strong> {stat.label}
              </span>
            ))}
          </p>
        </div>
        <div className="mt-4 lg:mt-0 flex flex-wrap gap-2.5 flex-shrink-0" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer"
            className="flex-1 lg:flex-none inline-flex items-center justify-center gap-2 px-4 sm:px-5 min-h-[46px] rounded-xl whitespace-nowrap text-sm font-bold text-[#1a2332] bg-[#FFD700] hover:bg-white transition-colors">
            <MessageCircle className="w-4 h-4" /> Talk to us on WhatsApp
          </a>
          <Link to="/catalog"
            className="flex-1 lg:flex-none inline-flex items-center justify-center px-4 sm:px-5 min-h-[46px] rounded-xl whitespace-nowrap text-sm font-bold text-white border border-white/40 hover:bg-white/10 transition-colors">
            See all the games
          </Link>
        </div>
      </div>
    </section>
  );
}
