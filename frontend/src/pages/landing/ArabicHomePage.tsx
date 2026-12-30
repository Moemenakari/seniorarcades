/**
 * ============================================================
 * ARABIC PAGE — /ar
 * ============================================================
 * Most people in Lebanon search in Arabic ("تأجير ألعاب للمناسبات",
 * "ألعاب أركيد للإيجار"), and until now every page on the site was
 * English, so those searches had nothing of ours to find.
 *
 * Everything here restates what the English pages already say:
 * the base in Tripoli, delivery across Lebanon, staff and setup
 * included, the event types and the games in the catalog. No venue,
 * school or festival is named, on purpose.
 *
 * The page links to the English home page and back through hreflang,
 * so Google shows each language to the people searching in it.
 * ============================================================
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, ArrowLeft, CheckCircle2, ChevronLeft } from 'lucide-react';
import { Seo } from '../../components/Seo';

const SITE_URL = 'https://nlgarcadesforevents.vercel.app';
const WHATSAPP_NUMBER = '9613919876';
const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  'مرحبا، بدي استأجر ألعاب لمناسبة. التاريخ: ، المنطقة: ، عدد الضيوف تقريباً: '
)}`;

const FONT = { fontFamily: "'Segoe UI', Tahoma, 'Noto Sans Arabic', Arial, sans-serif" };

/** Each game links to its own page, so this page also spreads links across the catalog. */
const GAMES: { name: string; english: string; to: string }[] = [
  { name: 'الكلاو البشري', english: 'Human Claw Machine', to: '/sponsorship' },
  { name: 'آلة الملاكمة', english: 'Boxing Machine', to: '/product/1' },
  { name: 'لعبة المطرقة (اختبار القوة)', english: 'King of the Hammer', to: '/product/2' },
  { name: 'آلة الكلاو والدباديب', english: 'Claw Machine', to: '/product/10' },
  { name: 'طاولة الهوكي الهوائي', english: 'Air Hockey Table', to: '/product/9' },
  { name: 'هوكي الطاولة', english: 'Table Hockey', to: '/product/3' },
  { name: 'محاكي سباق السيارات', english: 'Racing Simulator', to: '/product/8' },
  { name: 'لعبة الرماية', english: 'Shooting Game', to: '/product/7' },
  { name: 'لعبة ردّة الفعل', english: 'Reflex', to: '/product/4' },
  { name: 'اضرب الخُلد', english: 'Whack-a-Mole', to: '/product/6' },
  { name: 'آلة كرة السلة', english: 'Basketball Machine', to: '/product/12' },
  { name: 'جدار البالونات فقّع واربح', english: 'Pop & Win', to: '/product/13' },
  { name: 'لعبة التوقيت', english: 'Stopwatch', to: '/product/14' },
  { name: 'التقاط العصي', english: 'Catch Stick', to: '/product/15' },
  { name: 'ترامبولين البنجي', english: 'Bungee Trampoline', to: '/product/11' },
];

const EVENTS: { label: string; to: string }[] = [
  { label: 'أيام ونشاطات الجامعات', to: '/events/universities' },
  { label: 'المدارس والحضانات وأيام الترفيه', to: '/events/schools' },
  { label: 'المهرجانات والأسواق', to: '/services/festival-supply' },
  { label: 'افتتاح المحلات والمولات', to: '/events/store-openings' },
  { label: 'أعياد الميلاد والحفلات الخاصة', to: '/events/birthdays' },
  { label: 'الجمعيات ونشاطات الـNGO', to: '/events/ngo' },
];

const AREAS: { label: string; to: string }[] = [
  { label: 'طرابلس والشمال وعكار', to: '/areas/tripoli' },
  { label: 'الكورة', to: '/areas/koura' },
  { label: 'بيروت', to: '/areas/beirut' },
  { label: 'جونية وجبيل والبترون', to: '/areas/jounieh-batroun' },
];

const FAQS: { question: string; answer: string }[] = [
  {
    question: 'وين فيني استأجر ألعاب أركيد وكرنفال بلبنان؟',
    answer: 'نكست ليفل غايم (Next Level Game) بتأجّر ألعاب أركيد وكرنفال للمناسبات بكل لبنان، من مقرّها بطرابلس. التوصيل والتركيب والفريق اللي بيشغّل الألعاب كلّه ضمن السعر. ابعتلنا عالواتساب على 03 919 876.',
  },
  {
    question: 'قدّيش بيكلّف تأجير الألعاب؟',
    answer: 'السعر بيتوقّف على عدد الألعاب، وعدد الأيام، وبُعد المكان عن طرابلس. ابعت التاريخ والمنطقة وعدد الضيوف تقريباً عالواتساب، ومنبعتلك سعر للتجهيز كلّه مع التوصيل والفريق. سعر كل لعبة لوحدها موجود بصفحة الألعاب.',
  },
  {
    question: 'بتوصلوا لبيروت وجونية والبترون والمناطق الجبلية؟',
    answer: 'إيه، منغطّي كل لبنان. اشتغلنا بطرابلس وعكار والكورة وشكا وبيروت، وطلعنا بالألعاب لقرى جبلية متل بقاعكفرا. قلّنا المكان بالزبط، ومنخطّط الطريق والكهربا قبل المناسبة.',
  },
  {
    question: 'بتجي الألعاب مع حدا يشغّلها؟',
    answer: 'إيه. فريقنا بيجي مع الألعاب، بيركّبها وبيشغّلها وبينظّم الصف، وبعد المناسبة بيفكّها وبيرجّعها. ما في داعي تحطّ حدا من فريقك عالألعاب.',
  },
  {
    question: 'إيمتى لازم احجز؟',
    answer: 'بأقرب وقت، خاصة بموسم المهرجانات وبآخر السنة الدراسية، لأنو بيصير في كذا مناسبة بنفس الويكند. احكينا أول ما يصير عندك تاريخ، حتى لو التفاصيل مش نهائية.',
  },
  {
    question: 'فيني اشتري ألعاب أركيد بدل ما استأجر؟',
    answer: 'إيه، منبيع ألعاب أركيد كمان، ومنحطّ ألعاب بمحلات وأماكن على نظام تقاسم الأرباح. التفاصيل بصفحة شراء الألعاب وصفحة تقاسم الأرباح.',
  },
];

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
    { '@type': 'ListItem', position: 2, name: 'العربية', item: `${SITE_URL}/ar` },
  ],
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  inLanguage: 'ar',
  mainEntity: FAQS.map(item => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'تأجير ألعاب أركيد وكرنفال للمناسبات في لبنان',
  serviceType: 'Arcade and carnival game rental',
  inLanguage: 'ar',
  description:
    'تأجير ألعاب أركيد وكرنفال للمهرجانات والجامعات والمدارس وافتتاح المحلات وأعياد الميلاد في كل لبنان، مع التوصيل والتركيب وفريق التشغيل.',
  provider: { '@id': `${SITE_URL}/#localbusiness` },
  areaServed: { '@type': 'Country', name: 'Lebanon' },
  url: `${SITE_URL}/ar`,
};

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-2xl sm:text-3xl mb-5 font-extrabold" style={{ ...FONT, color: '#1a2332' }}>
      {children}
    </h2>
  );
}

function LinkGrid({ links }: { links: { label: string; to: string }[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {links.map(link => (
        <Link key={link.to} to={link.to}
          className="flex items-center justify-between gap-3 px-5 py-4 rounded-xl border border-gray-200 hover:border-gray-400 transition-colors"
          style={{ ...FONT, color: '#1a2332' }}>
          <span className="font-semibold">{link.label}</span>
          <ChevronLeft className="w-4 h-4 flex-shrink-0" style={{ color: '#E53935' }} aria-hidden="true" />
        </Link>
      ))}
    </div>
  );
}

export function ArabicHome() {
  return (
    <div className="bg-white" dir="rtl" lang="ar" style={FONT}>
      <Seo
        lang="ar"
        title="تأجير ألعاب أركيد وكرنفال للمناسبات بلبنان | Next Level Game"
        description="تأجير ألعاب أركيد وكرنفال بكل لبنان: الكلاو البشري، آلة الملاكمة، الهوكي وغيرها، للمهرجانات والجامعات والمدارس والأعياد. التوصيل والفريق ضمن السعر."
        canonical="/ar"
        alternates={[
          { hrefLang: 'en', path: '/' },
          { hrefLang: 'ar', path: '/ar' },
          { hrefLang: 'x-default', path: '/' },
        ]}
        jsonLd={[breadcrumbSchema, faqSchema, serviceSchema]}
      />

      {/* ── HERO ── */}
      <section className="relative py-16 sm:py-20 text-white overflow-hidden" style={{ backgroundColor: '#1a2332' }}>
        <div className="absolute inset-0 opacity-20"
          style={{ backgroundImage: 'radial-gradient(circle at 80% 60%, #E53935 0%, transparent 50%), radial-gradient(circle at 20% 35%, #FFD700 0%, transparent 50%)' }} />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <p className="text-sm font-bold mb-4" style={{ color: '#FFD700' }}>
            نكست ليفل غايم · Next Level Game
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl mb-5 leading-tight font-extrabold">
            تأجير ألعاب أركيد وكرنفال للمناسبات بكل لبنان
          </h1>
          <p className="text-lg sm:text-xl text-white/80 leading-relaxed">
            منأجّر ألعاب أركيد وكرنفال للمهرجانات والجامعات والمدارس وافتتاح المحلات وأعياد الميلاد.
            مقرّنا بطرابلس ومنوصل لكل لبنان، والتوصيل والتركيب والفريق اللي بيشغّل الألعاب كلّه ضمن السعر.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold transition-all duration-300 hover:scale-105"
              style={{ backgroundColor: '#FFD700', color: '#1a2332' }}>
              <MessageCircle className="w-5 h-5" />
              احجز عالواتساب 03 919 876
            </a>
            <Link to="/catalog" lang="en" dir="ltr"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold border-2 border-white text-white transition-all duration-300 hover:scale-105">
              See all games · شوف الألعاب
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-16">
        {/* ── WHAT'S INCLUDED ── */}
        <section>
          <SectionTitle>شو بيشمل التأجير؟</SectionTitle>
          <p className="text-lg leading-relaxed text-gray-600 mb-5">
            التأجير عنّا مش بس توصيل لعبة. السعر اللي منتّفق عليه بيغطّي الشغل كلّه، فما حدا من فريقك بيضطر يفكّر بالألعاب نهار المناسبة.
          </p>
          <ul className="space-y-3">
            {[
              'توصيل الألعاب لمكان المناسبة، من طرابلس لكل لبنان.',
              'تركيب وتجربة كل لعبة قبل ما يوصلوا الضيوف.',
              'فريق من عنّا بيشغّل الألعاب وبينظّم الصف طول المناسبة.',
              'فكّ الألعاب ورجعتها بعد ما تخلص المناسبة.',
              'تخطيط الكهربا والمساحة معك قبل التاريخ، مش نهار المناسبة.',
            ].map(item => (
              <li key={item} className="flex items-start gap-3 text-gray-700">
                <CheckCircle2 className="w-5 h-5 mt-1 flex-shrink-0" style={{ color: '#E53935' }} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* ── GAMES ── */}
        <section>
          <SectionTitle>الألعاب اللي منأجّرها</SectionTitle>
          <p className="text-lg leading-relaxed text-gray-600 mb-6">
            ألعاب أركيد جديدة وألعاب كرنفال، فيك تجمع بين ألعاب القوة والرياضة وألعاب الجوائز بنفس المناسبة.
            كل لعبة إلها صفحة فيها الصور والقياس والسعر.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {GAMES.map(game => (
              <Link key={game.to} to={game.to}
                className="flex items-center justify-between gap-3 px-5 py-4 rounded-xl border border-gray-200 hover:border-gray-400 transition-colors"
                style={{ color: '#1a2332' }}>
                <span>
                  <span className="font-semibold block">{game.name}</span>
                  <span className="text-sm text-gray-500" lang="en" dir="ltr">{game.english}</span>
                </span>
                <ChevronLeft className="w-4 h-4 flex-shrink-0" style={{ color: '#E53935' }} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>

        {/* ── EVENT TYPES ── */}
        <section>
          <SectionTitle>لأي مناسبة؟</SectionTitle>
          <p className="text-lg leading-relaxed text-gray-600 mb-6">
            الجامعات والمدارس من أكتر الزباين اللي منشتغل معهن، وكمان الجمعيات والحضانات وافتتاح المحلات بطرابلس وبيروت والمهرجانات وأعياد الميلاد.
            كل مناسبة بدها تشكيلة مختلفة: عيد ميلاد بيكفيه لعبتين أو تلاتة، والمهرجان بدّو ألعاب بتمشّي صف طويل بسرعة.
          </p>
          <LinkGrid links={EVENTS} />
        </section>

        {/* ── AREAS ── */}
        <section>
          <SectionTitle>المناطق اللي منغطّيها</SectionTitle>
          <p className="text-lg leading-relaxed text-gray-600 mb-6">
            مقرّنا بطرابلس، ومنوصل لكل لبنان. اشتغلنا بطرابلس وعكار والكورة وشكا وبيروت، وطلعنا بالألعاب لقرى جبلية متل بقاعكفرا.
            إذا مكانك بعيد عن الطريق العام، قلّنا وين بالزبط ومنقلّك شو منحتاج لنوصّل الألعاب.
          </p>
          <LinkGrid links={AREAS} />
        </section>

        {/* ── HOW TO BOOK ── */}
        <section>
          <SectionTitle>كيف بتحجز؟</SectionTitle>
          <p className="text-lg leading-relaxed text-gray-600">
            ابعتلنا عالواتساب على 03 919 876 تلات شغلات: التاريخ، والمنطقة أو المكان، وعدد الناس تقريباً.
            منردّ عليك بالألعاب اللي بتناسب المساحة وبسعر للتجهيز كلّه.
            وإذا بدك تشتري ألعاب أو تحطّ ألعاب بمحلّك على نظام تقاسم الأرباح، شوف{' '}
            <Link to="/services/buy-arcade-machines" className="underline font-semibold" style={{ color: '#E53935' }}>شراء الألعاب</Link>
            {' '}و{' '}
            <Link to="/services/revenue-share" className="underline font-semibold" style={{ color: '#E53935' }}>تقاسم الأرباح</Link>.
          </p>
        </section>
      </div>

      {/* ── FAQ ── */}
      <section className="py-16 sm:py-20" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl mb-8 text-center font-extrabold" style={{ color: '#1a2332' }}>
            أسئلة بتتكرّر
          </h2>
          <div className="space-y-4">
            {FAQS.map(item => (
              <details key={item.question} className="group bg-white rounded-xl border border-gray-200 overflow-hidden">
                <summary className="flex items-center justify-between gap-4 cursor-pointer px-6 py-5 font-bold list-none"
                  style={{ color: '#1a2332' }}>
                  {item.question}
                  <ChevronLeft className="w-5 h-5 flex-shrink-0 transition-transform group-open:-rotate-90"
                    style={{ color: '#E53935' }} aria-hidden="true" />
                </summary>
                <p className="px-6 pb-5 leading-relaxed text-gray-600">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl p-10 sm:p-12 text-center" style={{ backgroundColor: '#E53935' }}>
            <h2 className="text-2xl sm:text-3xl mb-4 text-white font-extrabold">عندك مناسبة قريبة؟</h2>
            <p className="text-lg mb-8 text-white/90 max-w-2xl mx-auto">
              ابعتلنا التاريخ والمنطقة وعدد الضيوف، ومنقلّك شو بيناسبك وقدّيش بيكلّف.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold transition-all duration-300 hover:scale-105"
                style={{ backgroundColor: '#FFD700', color: '#1a2332' }}>
                <MessageCircle className="w-5 h-5" />
                واتساب 03 919 876
              </a>
              <Link to="/" lang="en" dir="ltr"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold border-2 border-white text-white transition-all duration-300 hover:scale-105">
                <ArrowLeft className="w-5 h-5" />
                English site
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
