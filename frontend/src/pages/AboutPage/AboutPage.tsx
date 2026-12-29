import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import StarIcon from '@mui/icons-material/Star';
import SendIcon from '@mui/icons-material/Send';
import { Seo } from '../../components/Seo';
import { API_BASE_URL } from '../../config';

const SITE_URL = 'https://nlgarcadesforevents.vercel.app';

// Describes the founder section below. Google expects structured data to
// match what the page visibly shows, so every field here appears there.
const founderSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Mouemen Akkarie',
  jobTitle: 'Founder and Developer',
  description: 'Founder of Next Level Game, and the developer who designed and built its website and the management system the team uses to run events.',
  worksFor: {
    '@type': 'Organization',
    name: 'Next Level Game',
    url: SITE_URL,
  },
  url: `${SITE_URL}/about`,
  sameAs: ['https://github.com/Moemenakari'],
};

export function AboutUs() {
  const [showQuickForm, setShowQuickForm] = useState(false);
  const [quickForm, setQuickForm] = useState({ name: '', phone: '' });
  // The real review count and average, from the same reviews the home page
  // shows, so this page never claims more reviews than exist.
  const [reviewStats, setReviewStats] = useState<{ count: number; average: string } | null>(null);

  useEffect(() => {
    fetch(`${API_BASE_URL}/ratings/platform/public`)
      .then(r => r.json())
      .then(data => {
        const list: { rating: number }[] = data?.success && Array.isArray(data.ratings) ? data.ratings : [];
        if (!list.length) return;
        const avg = list.reduce((sum, r) => sum + Number(r.rating || 0), 0) / list.length;
        setReviewStats({ count: list.length, average: avg.toFixed(1) });
      })
      .catch(() => {});
  }, []);

  const handleWhatsApp = () => {
    const waMsg = 'Hello! I am contacting you from the Next Level Game website. I would like to request an event.';
    const details = showQuickForm && quickForm.name ? `\nMy name is: ${quickForm.name}\nMy phone is: ${quickForm.phone}` : '';
    const waLink = `https://wa.me/9613919876?text=${encodeURIComponent(waMsg + details)}`;
    window.open(waLink, '_blank');
  };

  return (
    <div className="bg-[#f8f9fb] min-h-screen pb-16 font-sans">
      <Seo
        title="About Next Level Game | Tripoli, Lebanon"
        description="Meet Next Level Game, an arcade and carnival rental company based in Tripoli, proudly serving events across Beirut and the whole country."
        canonical="/about"
        jsonLd={[founderSchema]}
      />
      {/* SECTION 1: ABOUT NEXT LEVEL GAME */}
      <section className="bg-[#1a2332] py-20 px-4 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto">
          <h1 className="text-3xl sm:text-5xl font-black text-white mb-10" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            About <span className="text-[#E53935]">Next Level Game</span>
          </h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-sm border border-white/10">
              <h3 className="text-[#FFD700] text-xl font-bold mb-3 uppercase tracking-wider">Our Vision</h3>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                "To be the leading provider of arcade entertainment across Lebanon, bringing joy and excitement to every corner of the country."
              </p>
            </div>
            
            <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-sm border border-white/10">
              <h3 className="text-[#FFD700] text-xl font-bold mb-3 uppercase tracking-wider">Our Mission</h3>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                "Supplying the best arcade machines for sale and rent, transforming festivals and events into unforgettable high-energy gaming zones."
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* SECTION 2: CONTACT & RATING */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 -mt-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Contact Information */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8 flex flex-col gap-6 justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: 'Montserrat, sans-serif', color: '#1a2332' }}>Get In Touch</h2>
              <div className="flex flex-col gap-5">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center flex-shrink-0 text-[#E53935]">
                    <PhoneIcon />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-0.5">Phone Number</h4>
                    <a href="tel:+9613919876" className="text-base font-semibold text-[#1a2332] hover:underline">03 919 876</a>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center flex-shrink-0 text-[#25D366]">
                    <WhatsAppIcon />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-0.5">Direct Message</h4>
                    <button onClick={handleWhatsApp} className="text-base font-semibold text-[#25D366] hover:underline text-left">
                      Chat on WhatsApp
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {reviewStats && (
              <div className="mt-8 pt-6 border-t border-gray-100">
                <h4 className="text-sm font-bold text-[#1a2332] mb-3">Customer Rating</h4>
                <div className="flex items-center gap-2">
                  <div className="flex text-[#FFD700]">
                    {[1, 2, 3, 4, 5].map(star => (
                      <StarIcon key={star} style={{ color: star <= Math.round(Number(reviewStats.average)) ? '#FFD700' : '#d1d5db' }} />
                    ))}
                  </div>
                  <span className="font-bold text-[#1a2332] text-lg">{reviewStats.average}</span>
                  <span className="text-gray-400 text-sm">({reviewStats.count} {reviewStats.count === 1 ? 'review' : 'reviews'})</span>
                </div>
              </div>
            )}
          </motion.div>

          {/* Request Event Section */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8 flex flex-col justify-center items-center text-center">
            
            <div className="w-16 h-16 bg-[#1a2332] rounded-2xl flex items-center justify-center mb-6 text-[#FFD700] rotate-12 shadow-lg">
              <SendIcon style={{ fontSize: 32 }} />
            </div>
            
            <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Montserrat, sans-serif', color: '#1a2332' }}>Request an Event</h2>
            <p className="text-gray-500 mb-8 text-sm">Skip the complex forms. Just send us a quick WhatsApp message and we'll handle the rest!</p>
            
            {!showQuickForm ? (
              <div className="flex flex-col gap-3 w-full max-w-xs mx-auto">
                <button onClick={() => setShowQuickForm(true)} className="w-full py-3.5 bg-gray-100 hover:bg-gray-200 text-[#1a2332] rounded-xl font-bold text-sm transition-all">
                  Leave my Name & Phone
                </button>
                <button onClick={handleWhatsApp} className="w-full py-3.5 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-lg shadow-green-500/30">
                  <WhatsAppIcon /> Direct Request
                </button>
              </div>
            ) : (
              <div className="w-full max-w-sm mx-auto space-y-4 animate-in fade-in slide-in-from-bottom-4">
                <input type="text" placeholder="Your Name" value={quickForm.name} onChange={e => setQuickForm({...quickForm, name: e.target.value})} className="w-full px-4 py-3 bg-gray-50 text-sm rounded-xl border border-gray-200 focus:bg-white focus:border-[#E53935] outline-none transition-all" />
                <input type="tel" placeholder="Your Phone Number" value={quickForm.phone} onChange={e => setQuickForm({...quickForm, phone: e.target.value})} className="w-full px-4 py-3 bg-gray-50 text-sm rounded-xl border border-gray-200 focus:bg-white focus:border-[#E53935] outline-none transition-all" />
                <div className="flex gap-2">
                  <button onClick={() => setShowQuickForm(false)} className="px-4 py-3 bg-gray-100 text-gray-500 rounded-xl font-bold text-sm hover:bg-gray-200 transition-all">Back</button>
                  <button onClick={handleWhatsApp} className="flex-1 py-3 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-lg shadow-green-500/30">
                    <WhatsAppIcon /> Send via WhatsApp
                  </button>
                </div>
              </div>
            )}
            
          </motion.div>
        </div>
      </div>

      {/* SECTION 3: FOUNDER */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 mt-10" aria-labelledby="founder-heading">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
          <p className="text-[#E53935] text-sm font-bold uppercase tracking-widest mb-2" style={{ fontFamily: 'Open Sans, sans-serif' }}>
            Founder
          </p>
          <h2 id="founder-heading" className="text-2xl font-bold mb-1" style={{ fontFamily: 'Montserrat, sans-serif', color: '#1a2332' }}>
            Mouemen Akkarie
          </h2>
          <p className="text-gray-500 mb-4" style={{ fontFamily: 'Open Sans, sans-serif' }}>Founder and Developer</p>
          <p className="text-gray-600 leading-relaxed mb-5" style={{ fontFamily: 'Open Sans, sans-serif' }}>
            Mouemen founded Next Level Game in Tripoli. He also designed and built this website and the
            management system the team uses to plan events, track the machines and run the business.
          </p>
          <a href="https://github.com/Moemenakari" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#1a2332] hover:text-[#E53935] transition-colors"
            style={{ fontFamily: 'Montserrat, sans-serif' }}>
            GitHub profile →
          </a>
        </div>
      </section>
    </div>
  );
}

