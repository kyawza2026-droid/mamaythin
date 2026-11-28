import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { translations, type Language } from './i18n';
import {
  MapPin, Clock, Star, Phone, Mail, Globe, Menu, X,
  ChevronRight, Camera, Users, Award, Languages,
  Instagram, Facebook, Send, ArrowUp
} from 'lucide-react';

// Image URLs
const images = {
  hero: 'https://image.qwenlm.ai/generated-images/d639894b-590d-403d-9fdb-0e367b3906aa/_result.png',
  guide: 'https://image.qwenlm.ai/generated-images/3fdf2524-e1e4-4a6e-aad1-9f3a480b076a/_result.png',
  bagan: 'https://image.qwenlm.ai/generated-images/47ee81e1-93f6-4274-9a29-44432a2a5988/_result.png',
  mandalay: 'https://image.qwenlm.ai/generated-images/bc297946-f4d8-45af-ac69-315a2ab437bd/_result.png',
  pyinoolwin: 'https://image.qwenlm.ai/generated-images/89ae5b6f-83d0-4031-8834-da3e01d33092/_result.png',
  taunggyi: 'https://image.qwenlm.ai/generated-images/7f4e5a7e-352f-4869-bfb6-a3d30814f960/_result.png',
};

const languageNames: Record<Language, string> = {
  my: 'မြန်မာ',
  en: 'English',
  ru: 'Русский',
};

function getTestimonials(lang: Language) {
  const data = [
    {
      name: 'John Smith',
      country: '🇺🇸 USA',
      texts: {
        my: 'အံ့ဩဖွယ်ကောင်းသော ခရီးစဉ်! ပုဂံဘုရားများကို လည်ပတ်ရတာ အလွန်ကောင်းခဲ့ပါတယ်။ Guide က အရမ်းကျွမ်းကျင်ပါတယ်။',
        en: 'Amazing trip! Visiting Bagan temples was incredible. Our guide was very professional and knowledgeable.',
        ru: 'Невероятное путешествие! Посещение храмов Багана было потрясающим. Наш гид был очень профессиональным.',
      },
      rating: 5,
    },
    {
      name: 'Anna Petrova',
      country: '🇷🇺 Russia',
      texts: {
        my: 'အင်းလေးကန် ခရီးစဉ်က ဘဝမှာ တစ်ခါမှမမေ့နိုင်ပါ။ ရေပေါ်ရွာတွေနဲ့ ခြေဖြင့်လှော်ငါးဖမ်းသူတွေကို မြင်ရတာ အံ့ဩစရာပါ။',
        en: 'The Inle Lake trip was unforgettable. The floating villages and leg-rowing fishermen were amazing!',
        ru: 'Путешествие на озеро Инле незабываемо. Плавучие деревни и рыбаки просто удивительны!',
      },
      rating: 5,
    },
    {
      name: 'Takeshi Yamamoto',
      country: '🇯🇵 Japan',
      texts: {
        my: 'မန္တလေး နှင့် ပြင်ဦးလွင် ခရီးစဉ်က အလွန်ကောင်းမွန်ခဲ့ပါတယ်။ ယဉ်ကျေးမှုနဲ့ သဘာဝအလှအပကို ကောင်းစွာ ခံစားခဲ့ရပါတယ်။',
        en: 'The Mandalay and Pyin Oo Lwin tour was excellent. We experienced the culture and natural beauty perfectly.',
        ru: 'Тур по Мандалаю и Пин У Лвину был прекрасным. Мы отлично почувствовали культуру и природу.',
      },
      rating: 5,
    },
  ];
  return data.map(item => ({
    ...item,
    text: item.texts[lang],
  }));
}

function App() {
  const [lang, setLang] = useState<Language>('my');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const t = translations[lang];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full flex items-center justify-center">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <span className={`text-xl font-bold ${scrolled ? 'text-gray-800' : 'text-white'}`}>
                Myanmar Guide
              </span>
            </motion.div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-6">
              {Object.entries(t.nav).map(([key, value]) => (
                <button
                  key={key}
                  onClick={() => scrollToSection(key)}
                  className={`text-sm font-medium transition-colors hover:text-amber-500 ${scrolled ? 'text-gray-700' : 'text-white/90'}`}
                >
                  {value}
                </button>
              ))}
              {/* Language Switcher */}
              <div className="flex items-center gap-1 ml-4 bg-white/10 backdrop-blur-sm rounded-full px-2 py-1">
                <Globe className={`w-4 h-4 ${scrolled ? 'text-gray-600' : 'text-white'}`} />
                {(Object.keys(languageNames) as Language[]).map((l) => (
                  <button
                    key={l}
                    onClick={() => setLang(l)}
                    className={`px-2 py-1 text-xs rounded-full transition-all ${lang === l ? 'bg-amber-500 text-white' : scrolled ? 'text-gray-600 hover:text-amber-500' : 'text-white/80 hover:text-white'}`}
                  >
                    {languageNames[l]}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`md:hidden p-2 ${scrolled ? 'text-gray-800' : 'text-white'}`}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t shadow-lg"
            >
              <div className="px-4 py-4 space-y-3">
                {Object.entries(t.nav).map(([key, value]) => (
                  <button
                    key={key}
                    onClick={() => scrollToSection(key)}
                    className="block w-full text-left px-3 py-2 text-gray-700 hover:text-amber-500 hover:bg-amber-50 rounded-lg transition-colors"
                  >
                    {value}
                  </button>
                ))}
                <div className="flex items-center gap-2 px-3 py-2">
                  <Globe className="w-4 h-4 text-gray-500" />
                  {(Object.keys(languageNames) as Language[]).map((l) => (
                    <button
                      key={l}
                      onClick={() => setLang(l)}
                      className={`px-3 py-1 text-sm rounded-full transition-all ${lang === l ? 'bg-amber-500 text-white' : 'text-gray-600 hover:bg-amber-50'}`}
                    >
                      {languageNames[l]}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={images.hero} alt="Myanmar" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              {t.hero.title}
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              {t.hero.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => scrollToSection('tours')}
                className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-full transition-all transform hover:scale-105 shadow-lg shadow-amber-500/30"
              >
                {t.hero.cta}
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="px-8 py-4 bg-white/10 backdrop-blur-sm border-2 border-white/50 hover:bg-white/20 text-white font-semibold rounded-full transition-all"
              >
                {t.hero.cta2}
              </button>
            </div>
          </motion.div>
        </div>
        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-white/70 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">{t.about.title}</h2>
            <p className="text-lg text-amber-600">{t.about.subtitle}</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <img
                src={images.guide}
                alt="Tour Guide"
                className="rounded-2xl shadow-2xl w-full max-w-md mx-auto"
              />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-amber-500 rounded-2xl flex items-center justify-center shadow-lg">
                <div className="text-center text-white">
                  <div className="text-2xl font-bold">10+</div>
                  <div className="text-xs">Years</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                {t.about.description}
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Award, label: t.about.experience, value: '10+' },
                  { icon: Users, label: t.about.tourists, value: '5000+' },
                  { icon: Camera, label: t.about.tours, value: '200+' },
                  { icon: Languages, label: t.about.languages, value: '3' },
                ].map((item, i) => (
                  <div key={i} className="bg-gray-50 rounded-xl p-4 text-center hover:shadow-md transition-shadow">
                    <item.icon className="w-8 h-8 text-amber-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-gray-800">{item.value}</div>
                    <div className="text-sm text-gray-500">{item.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Tours Section */}
      <section id="tours" className="py-20 md:py-28 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">{t.tours.title}</h2>
            <p className="text-lg text-amber-600">{t.tours.subtitle}</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Bagan */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <img src={images.bagan} alt="Bagan" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-4 right-4 bg-amber-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {t.tours.bagan.price}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-xl font-bold">{t.tours.bagan.title}</h3>
                  <div className="flex items-center gap-2 mt-1 text-sm text-white/80">
                    <Clock className="w-4 h-4" />
                    {t.tours.bagan.duration}
                  </div>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-600 mb-4">{t.tours.bagan.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {t.tours.bagan.highlights.split(', ').map((h, i) => (
                    <span key={i} className="px-2 py-1 bg-amber-50 text-amber-700 text-xs rounded-full">
                      {h}
                    </span>
                  ))}
                </div>
                <button className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold rounded-xl hover:from-amber-600 hover:to-orange-600 transition-all transform hover:scale-[1.02]">
                  {t.tours.bookNow}
                </button>
              </div>
            </motion.div>

            {/* Mandalay */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <img src={images.mandalay} alt="Mandalay" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-4 right-4 bg-amber-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {t.tours.mandalay.price}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-xl font-bold">{t.tours.mandalay.title}</h3>
                  <div className="flex items-center gap-2 mt-1 text-sm text-white/80">
                    <Clock className="w-4 h-4" />
                    {t.tours.mandalay.duration}
                  </div>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-600 mb-4">{t.tours.mandalay.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {t.tours.mandalay.highlights.split(', ').map((h, i) => (
                    <span key={i} className="px-2 py-1 bg-amber-50 text-amber-700 text-xs rounded-full">
                      {h}
                    </span>
                  ))}
                </div>
                <button className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold rounded-xl hover:from-amber-600 hover:to-orange-600 transition-all transform hover:scale-[1.02]">
                  {t.tours.bookNow}
                </button>
              </div>
            </motion.div>

            {/* Pyin Oo Lwin */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <img src={images.pyinoolwin} alt="Pyin Oo Lwin" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-4 right-4 bg-amber-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {t.tours.pyinoolwin.price}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-xl font-bold">{t.tours.pyinoolwin.title}</h3>
                  <div className="flex items-center gap-2 mt-1 text-sm text-white/80">
                    <Clock className="w-4 h-4" />
                    {t.tours.pyinoolwin.duration}
                  </div>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-600 mb-4">{t.tours.pyinoolwin.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {t.tours.pyinoolwin.highlights.split(', ').map((h, i) => (
                    <span key={i} className="px-2 py-1 bg-amber-50 text-amber-700 text-xs rounded-full">
                      {h}
                    </span>
                  ))}
                </div>
                <button className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold rounded-xl hover:from-amber-600 hover:to-orange-600 transition-all transform hover:scale-[1.02]">
                  {t.tours.bookNow}
                </button>
              </div>
            </motion.div>

            {/* Taunggyi / Inle Lake */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <img src={images.taunggyi} alt="Taunggyi" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-4 right-4 bg-amber-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {t.tours.taunggyi.price}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-xl font-bold">{t.tours.taunggyi.title}</h3>
                  <div className="flex items-center gap-2 mt-1 text-sm text-white/80">
                    <Clock className="w-4 h-4" />
                    {t.tours.taunggyi.duration}
                  </div>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-600 mb-4">{t.tours.taunggyi.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {t.tours.taunggyi.highlights.split(', ').map((h, i) => (
                    <span key={i} className="px-2 py-1 bg-amber-50 text-amber-700 text-xs rounded-full">
                      {h}
                    </span>
                  ))}
                </div>
                <button className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold rounded-xl hover:from-amber-600 hover:to-orange-600 transition-all transform hover:scale-[1.02]">
                  {t.tours.bookNow}
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">{t.gallery.title}</h2>
            <p className="text-lg text-amber-600">{t.gallery.subtitle}</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[images.bagan, images.mandalay, images.pyinoolwin, images.taunggyi, images.hero, images.bagan, images.mandalay, images.taunggyi].map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className={`relative overflow-hidden rounded-xl group cursor-pointer ${i === 0 || i === 5 ? 'md:col-span-2 md:row-span-2' : ''}`}
              >
                <img
                  src={img}
                  alt={`Gallery ${i + 1}`}
                  className={`w-full object-cover group-hover:scale-110 transition-transform duration-500 ${i === 0 || i === 5 ? 'h-64 md:h-full' : 'h-48 md:h-56'}`}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                  <Camera className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 md:py-28 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">{t.testimonials.title}</h2>
            <p className="text-lg text-amber-600">{t.testimonials.subtitle}</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {getTestimonials(lang).map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, j) => (
                    <Star key={j} className="w-5 h-5 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">"{testimonial.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center text-white font-bold">
                    {testimonial.name[0]}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">{testimonial.country}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">{t.contact.title}</h2>
            <p className="text-lg text-amber-600">{t.contact.subtitle}</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t.contact.name}</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all outline-none"
                    placeholder={t.contact.name}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t.contact.email}</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all outline-none"
                    placeholder={t.contact.email}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t.contact.phone}</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all outline-none"
                    placeholder={t.contact.phone}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t.contact.message}</label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all outline-none resize-none"
                    placeholder={t.contact.message}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold rounded-xl hover:from-amber-600 hover:to-orange-600 transition-all transform hover:scale-[1.02] shadow-lg shadow-amber-500/30 flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  {t.contact.send}
                </button>
              </form>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-8">
                <h3 className="text-xl font-bold text-gray-800 mb-6">{t.contact.address}</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-800">{t.contact.address}</div>
                      <div className="text-gray-500">{t.contact.addressValue}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-800">Phone</div>
                      <div className="text-gray-500">+95 9 123 456 789</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-800">Email</div>
                      <div className="text-gray-500">guide@myanmartour.com</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 text-white">
                <h3 className="text-xl font-bold mb-4">Social Media</h3>
                <div className="flex gap-4">
                  <a href="#" className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center hover:bg-amber-500 transition-colors">
                    <Facebook className="w-6 h-6" />
                  </a>
                  <a href="#" className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center hover:bg-amber-500 transition-colors">
                    <Instagram className="w-6 h-6" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full flex items-center justify-center">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">Myanmar Guide</span>
            </div>
            <p className="text-gray-400 text-sm text-center">{t.footer.rights}</p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-8 right-8 w-12 h-12 bg-amber-500 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-amber-600 transition-colors z-50"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
