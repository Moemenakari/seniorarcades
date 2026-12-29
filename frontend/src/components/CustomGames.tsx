/**
 * ============================================================
 * CUSTOM GAMES — HOME PAGE SECTION
 * ============================================================
 * Tells visitors that NLG designs and builds games to order.
 * The pictures are design renders, not photos of finished
 * units, and each one is labelled that way.
 * ============================================================
 */

import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { CUSTOM_DESIGNS } from '../data/customDesigns';

const WHATSAPP_HREF = `https://wa.me/9613919876?text=${encodeURIComponent(
  'Hi, I want a custom game made. My idea: , Event or brand: , Date: '
)}`;

const STEPS = [
  { title: 'Tell us the idea', body: 'A sketch, a photo or one sentence on WhatsApp.' },
  { title: 'See the design', body: 'We draw it in your colours, with your logo.' },
  { title: 'We build it', body: 'You approve the design before anything is made.' },
];

export function CustomGames() {
  return (
    <section id="custom-games" className="relative overflow-hidden py-14 sm:py-24 text-white" style={{ backgroundColor: '#1a2332' }}>
      <div className="absolute inset-0 opacity-25 pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(circle at 15% 20%, #E53935 0%, transparent 45%), radial-gradient(circle at 85% 80%, #FFD700 0%, transparent 40%)' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }}>
          <p className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color: '#FFD700', fontFamily: 'Open Sans, sans-serif' }}>
            Custom-made games
          </p>
          <h2 className="text-4xl sm:text-6xl lg:text-7xl leading-[1.05]" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800 }}>
            You imagine the game.
            <span className="block" style={{ color: '#FFD700' }}>We make it real.</span>
          </h2>
          <p lang="ar" dir="rtl" className="mt-5 text-2xl sm:text-3xl text-left" style={{ fontWeight: 700 }}>
            تخيّل اللعبة، ونحنا منصنعها
          </p>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-white/80 leading-relaxed" style={{ fontFamily: 'Open Sans, sans-serif' }}>
            Prize wheels, carnival stands, branded challenges for your opening or festival. If it entertains people, we can design it and build it for you in Lebanon.
          </p>
        </motion.div>

        <div className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-8">
          {CUSTOM_DESIGNS.map((design, index) => (
            <motion.figure key={design.src} className="rounded-3xl overflow-hidden bg-white shadow-2xl"
              initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: index * 0.12, duration: 0.55 }}>
              <img src={design.src} alt={design.alt} width={design.width} height={design.height}
                loading="lazy" decoding="async" className="w-full aspect-[4/5] object-contain" style={{ backgroundColor: '#f9f9f9' }} />
              <figcaption className="px-5 py-4 flex items-center justify-between gap-3" style={{ color: '#1a2332' }}>
                <span className="text-lg" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800 }}>{design.name}</span>
                <span className="text-xs font-bold whitespace-nowrap px-3 py-1 rounded-full bg-gray-100 text-gray-600">Design concept</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <ol className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {STEPS.map((step, index) => (
            <li key={step.title} className="border-t-2 pt-4" style={{ borderColor: '#E53935' }}>
              <h3 className="text-lg" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700 }}>
                <span style={{ color: '#FFD700' }}>{index + 1}.</span> {step.title}
              </h3>
              <p className="mt-1 text-white/70" style={{ fontFamily: 'Open Sans, sans-serif' }}>{step.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-col sm:flex-row gap-3">
          <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold hover:scale-105 transition-transform"
            style={{ fontFamily: 'Montserrat, sans-serif', backgroundColor: '#FFD700', color: '#1a2332' }}>
            <MessageCircle className="w-5 h-5" /> Send us your idea
          </a>
          <Link to="/services/custom-games"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold border-2 border-white/60 hover:bg-white/10 transition-colors"
            style={{ fontFamily: 'Montserrat, sans-serif' }}>
            How it works <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
