/**
 * The hero: pictures that slide sideways on a timer, each with its own title
 * and buttons. They can be paused, swiped or picked by dot, and they wait
 * while the mouse or keyboard focus is on them so a button never slides away.
 * Only the current picture and the next one are requested up front.
 */

import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Pause, Play } from 'lucide-react';
import { HERO_SLIDES, HeroAction } from './heroSlides';

const SLIDE_MS = 4000;

const heading = { fontFamily: 'Montserrat, sans-serif', fontWeight: 800, textShadow: '0 2px 12px rgba(0,0,0,0.55)' };

function ActionButton({ action }: { action: HeroAction }) {
  const className = 'inline-flex items-center justify-center px-4 sm:px-5 min-h-[44px] rounded-xl text-sm sm:text-base font-bold whitespace-nowrap text-[#1a2332] bg-[#FFD700] hover:bg-white transition-colors';
  const style = { fontFamily: 'Montserrat, sans-serif' };
  if (action.to.startsWith('#')) {
    return (
      <button type="button" className={className} style={style}
        onClick={() => document.getElementById(action.to.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>
        {action.label}
      </button>
    );
  }
  return <Link to={action.to} className={className} style={style}>{action.label}</Link>;
}

export function HeroSlideshow() {
  const [index, setIndex] = useState(0);
  const [loadedUpTo, setLoadedUpTo] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const touchX = useRef<number | null>(null);
  const count = HERO_SLIDES.length;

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
    if (paused || held) return;
    const next = () => { if (!document.hidden) setIndex(i => (i + 1) % count); };
    const timer = setTimeout(next, SLIDE_MS);
    document.addEventListener('visibilitychange', next);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', next);
    };
  }, [index, paused, held, count]);

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#1a2332]" role="region" aria-roledescription="carousel" aria-label="Our events and games"
      onPointerEnter={e => { if (e.pointerType === 'mouse') setHeld(true); }}
      onPointerLeave={() => setHeld(false)}
      onFocus={e => { if (e.target.matches(':focus-visible')) setHeld(true); }}
      onBlur={() => setHeld(false)}
      onTouchStart={e => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={e => {
        if (touchX.current === null) return;
        const moved = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(moved) > 40) goTo(index + (moved < 0 ? 1 : -1));
      }}>
      <div className="flex h-full transition-transform duration-700 ease-out motion-reduce:transition-none"
        style={{ transform: `translateX(-${index * 100}%)` }}>
        {HERO_SLIDES.map((slide, i) => {
          const active = i === index;
          const Title = i === 0 ? 'h1' : 'h2';
          return (
            <div key={slide.src} className="relative w-full h-full flex-shrink-0 overflow-hidden" aria-hidden={!active}
              // React 18 has no `inert` prop; the attribute keeps hidden buttons out of the tab order.
              {...(active ? {} : { inert: '' })}>
              {i <= loadedUpTo && (
                <>
                  {!slide.isWide && (
                    <img src={slide.srcSmall ?? slide.src} alt="" aria-hidden="true"
                      className="hidden lg:block absolute inset-0 w-full h-full object-cover hero-backdrop" />
                  )}
                  <img src={slide.src} alt={slide.alt}
                    srcSet={slide.srcSmall ? `${slide.srcSmall} 640w, ${slide.src} 1200w` : undefined}
                    sizes={slide.isWide ? '100vw' : '(min-width: 1024px) 60vw, 100vw'}
                    decoding="async"
                    {...(i === 0 ? { fetchpriority: 'high' } : {})}
                    className={`absolute inset-y-0 right-0 w-full h-full object-cover ${slide.isWide ? '' : slide.isTall ? 'lg:w-auto lg:right-[8%] hero-photo-tall' : 'lg:w-[60%] hero-photo'} ${active && !paused && !slide.focus ? 'hero-pan' : ''}`}
                    style={slide.focus ? { objectPosition: slide.focus } : undefined} />
                </>
              )}
              <div className="absolute inset-0 hero-shade" />

              <div className="absolute inset-0 flex items-end lg:items-center px-4 sm:px-8 lg:px-12 xl:px-16 pb-16 lg:pb-12">
                <div className="w-full lg:max-w-[46%] text-white">
                  {i === 0 && (
                    <p className="mb-2 text-xs sm:text-sm font-bold" style={{ color: '#FFD700', fontFamily: 'Montserrat, sans-serif' }}>
                      Arcade Entertainment in Lebanon
                    </p>
                  )}
                  {slide.titleAr && (
                    <p lang="ar" dir="rtl" className="mb-1 text-left text-xl sm:text-2xl font-extrabold" style={{ color: '#FFD700' }}>{slide.titleAr}</p>
                  )}
                  <Title className="text-[28px] sm:text-5xl xl:text-6xl leading-[1.1]" style={heading}>
                    {slide.title}
                    {slide.titleAccent && <span className="block" style={{ color: '#FFD700' }}>{slide.titleAccent}</span>}
                  </Title>
                  {slide.text && <p className="mt-2 text-base sm:text-lg text-white/90">{slide.text}</p>}
                  <div className="mt-4 flex flex-wrap gap-2 sm:gap-3">
                    {slide.actions.map(action => <ActionButton key={action.to} action={action} />)}
                  </div>
                  {slide.isDesign && <p className="mt-2 text-xs text-white/80">Design concept</p>}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="absolute bottom-2 left-3 sm:left-7 lg:left-11 xl:left-[60px] flex items-center">
        <button type="button" onClick={() => setPaused(p => !p)} aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
          className="w-9 h-9 flex items-center justify-center text-white">
          {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
        </button>
        {HERO_SLIDES.map((slide, i) => (
          <button key={slide.src} type="button" onClick={() => goTo(i)} aria-label={`Show picture ${i + 1}: ${slide.title}`} aria-current={i === index}
            className="h-9 px-1 flex items-center">
            <span className={`block h-2 rounded-full transition-all ${i === index ? 'w-6 bg-[#FFD700]' : 'w-2 bg-white/60'}`} />
          </button>
        ))}
      </div>
    </div>
  );
}
