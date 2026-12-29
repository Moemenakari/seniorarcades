/**
 * The moving pictures in the hero. They slide sideways on a timer and can be
 * paused, swiped or picked by dot. Only the current picture and the next one
 * are requested, so the page does not download all of them up front.
 */

import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Pause, Play } from 'lucide-react';
import { HERO_SLIDES } from './heroSlides';

const SLIDE_MS = 3500;

export function HeroSlideshow() {
  const [index, setIndex] = useState(0);
  const [loadedUpTo, setLoadedUpTo] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const count = HERO_SLIDES.length;
  const slide = HERO_SLIDES[index];

  const goTo = (next: number) => setIndex((next + count) % count);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPaused(true);
  }, []);

  useEffect(() => {
    // Wait for the first picture before asking for the next one.
    const timer = setTimeout(() => setLoadedUpTo(n => Math.max(n, index + 1)), 1200);
    setLoadedUpTo(n => Math.max(n, index));
    return () => clearTimeout(timer);
  }, [index]);

  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(() => {
      if (!document.hidden) setIndex(i => (i + 1) % count);
    }, SLIDE_MS);
    const resume = () => { if (!document.hidden) setIndex(i => (i + 1) % count); };
    document.addEventListener('visibilitychange', resume);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', resume);
    };
  }, [index, paused, count]);

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#1a2332]" role="region" aria-roledescription="carousel" aria-label="Our events and games"
      onTouchStart={e => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={e => {
        if (touchX.current === null) return;
        const moved = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(moved) > 40) goTo(index + (moved < 0 ? 1 : -1));
      }}>
      <div className="flex h-full transition-transform duration-700 ease-out motion-reduce:transition-none"
        style={{ transform: `translateX(-${index * 100}%)` }}>
        {HERO_SLIDES.map((item, i) => (
          <div key={item.src} className="relative w-full h-full flex-shrink-0" aria-hidden={i !== index}>
            {i <= loadedUpTo && (
              <img src={item.src} alt={item.alt}
                srcSet={item.srcSmall ? `${item.srcSmall} 640w, ${item.src} 1200w` : undefined}
                sizes="(min-width: 1024px) 58vw, 100vw"
                decoding="async"
                {...(i === 0 ? { fetchpriority: 'high' } : {})}
                className={`w-full h-full ${item.fit === 'contain' ? 'object-contain' : 'object-cover'} ${i === index && !paused ? 'hero-pan' : ''}`}
                style={item.fit === 'contain' ? { backgroundColor: '#f4f0e8' } : undefined} />
            )}
          </div>
        ))}
      </div>

      <div className="absolute inset-x-0 bottom-0 px-4 sm:px-6 pb-3 sm:pb-5 pt-16 bg-gradient-to-t from-black/90 via-black/60 to-transparent pointer-events-none">
        <Link to={slide.to} className="pointer-events-auto inline-block text-white">
          <span lang="ar" dir="rtl" className="block text-left text-xl sm:text-3xl font-extrabold" style={{ color: '#FFD700' }}>{slide.captionAr}</span>
          <span className="block text-sm sm:text-base font-semibold">
            {slide.caption}{slide.isDesign && <span className="ml-2 text-xs font-normal text-white/80">(design concept)</span>}
          </span>
        </Link>
        <div className="mt-2 flex items-center pointer-events-auto">
          <button type="button" onClick={() => setPaused(p => !p)} aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
            className="w-8 h-8 -ml-1 flex items-center justify-center text-white">
            {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
          </button>
          {HERO_SLIDES.map((item, i) => (
            <button key={item.src} type="button" onClick={() => goTo(i)} aria-label={`Show picture ${i + 1}: ${item.caption}`} aria-current={i === index}
              className="h-8 px-1 flex items-center">
              <span className={`block h-2 rounded-full transition-all ${i === index ? 'w-6 bg-[#FFD700]' : 'w-2 bg-white/60'}`} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
