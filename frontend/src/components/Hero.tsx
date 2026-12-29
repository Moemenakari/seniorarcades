/**
 * ============================================================
 * FRONTEND HERO COMPONENT
 * ============================================================
 * Final Graduation Project Refactor
 * Purpose: High-impact introduction to the NLG brand.
 * Features: sliding event photos beside the headline (above it
 * on phones), and Material UI icons.
 * ============================================================
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SportsEsportsIcon from '@mui/icons-material/SportsEsports';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import SportsScoreIcon from '@mui/icons-material/SportsScore';
import CelebrationIcon from '@mui/icons-material/Celebration';
import ThumbUpAltIcon from '@mui/icons-material/ThumbUpAlt';
import { HeroSlideshow } from './HeroSlideshow';
import { useGameCount } from '../hooks/useGameCount';

export function Hero() {
  const gameCount = useGameCount();
  const scrollToCatalog = () => {
    const element = document.getElementById('catalog');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative overflow-hidden lg:grid lg:grid-cols-[5fr_7fr] lg:min-h-[640px] lg:h-[82vh] lg:max-h-[820px]" style={{ backgroundColor: '#1a2332' }}>
      <div className="h-[56vh] min-h-[340px] max-h-[520px] lg:h-full lg:max-h-none lg:order-2">
        <HeroSlideshow />
      </div>

      <div className="flex items-center px-4 sm:px-6 lg:pl-8 xl:pl-12 lg:pr-8 py-8 lg:py-6">
        <div className="max-w-2xl">

          {/* =============================
              2. CONTENT
              ============================= */}
          <motion.div
            className="flex flex-col gap-3 sm:gap-5"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            {/* Authority Badge */}
            <motion.div
              className="inline-flex self-start items-center gap-1.5 px-2.5 py-1 rounded-full"
              style={{ backgroundColor: 'rgba(255,215,0,0.15)', border: '1px solid rgba(255,215,0,0.3)' }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <EmojiEventsIcon style={{ fontSize: 14, color: '#FFD700' }} />
              <span
                className="text-xs sm:text-sm tracking-wide"
                style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, color: '#FFD700' }}
              >
                Arcade Entertainment in Lebanon
              </span>
            </motion.div>

            {/* Main Title — compact on mobile */}
            <h1
              className="text-[32px] sm:text-5xl lg:text-[44px] xl:text-[54px] leading-[1.1] text-white"
              style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800 }}
            >
              {/* Covers both rent and buy. The rental-only phrase belongs to
                  /services/arcade-rental, so Home must not compete for it. */}
              Rent & Buy Arcade Games
              <span className="block mt-1 text-[#E53935]">
                in Lebanon
              </span>
            </h1>

            <h2
              className="text-lg sm:text-xl text-white/90 text-left"
              style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 600, direction: 'rtl' }}
            >
              نوفر ألعاب أركيد وكرنفال احترافية لجميع الإيفنتات والمهرجانات في لبنان
            </h2>

            {/* Description — small and readable on mobile */}
            <p
              className="text-base sm:text-lg text-gray-200 leading-relaxed"
              style={{ fontFamily: 'Open Sans, sans-serif' }}
            >
              Boxing, basketball, shooting games, inflatables & more for parties, corporate events & festivals.
              {' '}<br className="hidden sm:block" />
              Call or WhatsApp: <a href="tel:+9613919876" className="text-[#FFD700] hover:underline">03 919 876</a>. Book now!
            </p>

            {/* Call to Actions — compact buttons on mobile */}
            <div className="flex flex-row gap-2.5 sm:gap-3 pt-1">
              <Link to="/build-your-event"
                className="flex items-center justify-center gap-2 px-4 sm:px-5 py-3 whitespace-nowrap rounded-xl text-[#1a2332] text-sm font-bold bg-[#FFD700] hover:bg-white transition-colors"
                style={{ fontFamily: 'Montserrat, sans-serif' }}>
                <CelebrationIcon style={{ fontSize: 18 }} />
                Build your event
              </Link>
              <button type="button" onClick={scrollToCatalog}
                className="flex items-center justify-center gap-2 px-4 sm:px-5 py-3 whitespace-nowrap rounded-xl border border-white/40 text-white text-sm font-bold hover:bg-white/10 transition-colors"
                style={{ fontFamily: 'Montserrat, sans-serif' }}>
                <SportsEsportsIcon style={{ fontSize: 18 }} />
                See the games
              </button>
            </div>

            {/* Performance Stats — mini cards */}
            <div className="flex items-center gap-3 sm:gap-5 pt-3 sm:pt-5 mt-1 sm:mt-2" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
              {[
                // Games follows the live catalog; the other figures were confirmed
                // by the business owner. "Events" is a running total, not a yearly rate.
                { val: gameCount ? String(gameCount) : '…', label: 'Games', icon: SportsScoreIcon },
                { val: '1000+', label: 'Events', icon: CelebrationIcon },
                { val: '100%', label: 'Satisfaction', icon: ThumbUpAltIcon },
              ].map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="flex items-center gap-2">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'rgba(229,57,53,0.15)' }}>
                      <Icon style={{ fontSize: 14, color: '#E53935' }} />
                    </div>
                    <div className="flex flex-col">
                      <span
                        className="text-base sm:text-lg font-extrabold leading-none"
                        style={{ fontFamily: 'Montserrat, sans-serif', color: '#FFD700' }}
                      >
                        {stat.val}
                      </span>
                      <span
                        className="text-[10px] sm:text-xs uppercase tracking-wider text-gray-400 leading-tight"
                        style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 600 }}
                      >
                        {stat.label}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
