import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Cake, GraduationCap, PartyPopper, School, Store } from 'lucide-react';

/** Keys match EVENT_TYPES in BuildEventPage, which opens on the chosen one. */
const TYPES = [
  { key: 'festival', label: 'Festival', icon: PartyPopper },
  { key: 'university', label: 'University', icon: GraduationCap },
  { key: 'school', label: 'School', icon: School },
  { key: 'birthday', label: 'Birthday', icon: Cake },
  { key: 'brand', label: 'Store opening', icon: Store },
];

export function BuildEventTeaser() {
  return (
    <section className="py-10 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-5xl text-[#1a2332]" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800 }}>
          Build your event
        </h2>
        <p className="mt-2 text-base sm:text-lg text-gray-600" style={{ fontFamily: 'Open Sans, sans-serif' }}>
          Pick the occasion, set a budget and choose your games.
        </p>
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {TYPES.map(({ key, label, icon: Icon }) => (
            <Link key={key} to={`/build-your-event?type=${key}`}
              className="group flex items-center gap-3 px-4 py-4 rounded-xl border border-gray-200 text-[#1a2332] font-bold hover:border-[#E53935] transition-colors last:col-span-2 sm:last:col-span-1">
              <Icon className="w-6 h-6 flex-shrink-0 text-[#E53935]" aria-hidden="true" />
              <span className="flex-1">{label}</span>
              <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#E53935]" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
