'use client';

import { motion } from 'framer-motion';
import { MessageCircle, CalendarCheck, ShieldCheck, Wallet, Headset, ChevronDown } from 'lucide-react';
import { useLanguage } from '../lib/language-context';
import { whatsappLinkWithMessage } from '../lib/site-config';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-end overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2400&auto=format&fit=crop"
          alt="Aerial drone view of open land plots in Tanzania"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-hero-gradient" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 pt-44">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <span className="section-eyebrow text-gold-300 before:bg-gold-300">
            {t.hero.eyebrow}
          </span>

          <h1 className="mt-4 font-display font-bold text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] max-w-4xl">
            {t.hero.headline}
          </h1>

          <p className="mt-5 text-white/85 text-base sm:text-lg max-w-xl">
            {t.hero.sub}
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#properties"
              className="px-6 py-3.5 rounded-full bg-white text-navy-800 font-semibold text-sm sm:text-base hover:bg-mist-100 transition-colors shadow-glass"
            >
              {t.hero.ctaPrimary}
            </a>
            <a
              href="#site-visits"
              className="flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/40 text-white font-semibold text-sm sm:text-base hover:bg-white/10 transition-colors"
            >
              <CalendarCheck className="w-4 h-4" />
              {t.hero.ctaSecondary}
            </a>
            <a
              href={whatsappLinkWithMessage('Hi Vijana Real Estate, I am interested in your properties.')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-semibold text-sm sm:text-base hover:from-emerald-600 hover:to-emerald-700 transition-colors shadow-glass"
            >
              <MessageCircle className="w-4 h-4" />
              {t.hero.ctaWhatsapp}
            </a>
          </div>
        </motion.div>

        {/* Trust indicators bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: 'easeOut' }}
          className="mt-14 glass-panel rounded-2xl px-5 sm:px-8 py-5 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-3xl"
        >
          <TrustItem icon={<ShieldCheck className="w-5 h-5" />} label={t.hero.trust1} />
          <TrustItem icon={<Wallet className="w-5 h-5" />} label={t.hero.trust2} />
          <TrustItem icon={<Headset className="w-5 h-5" />} label={t.hero.trust3} />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-6 right-6 sm:right-10 hidden md:flex flex-col items-center gap-2 text-white/70 text-xs font-mono tracking-widest uppercase"
      >
        <span className="[writing-mode:vertical-rl]">{t.hero.scroll}</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}

function TrustItem({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-3 text-white">
      <span className="flex items-center justify-center w-9 h-9 rounded-full bg-gold-400/20 text-gold-300 shrink-0">
        {icon}
      </span>
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
}
