'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MessageCircle, Home } from 'lucide-react';
import { useLanguage } from '../lib/language-context';
import { siteConfig, whatsappLinkWithMessage } from '../lib/site-config';

const navKeys = [
  { key: 'home', href: '#home' },
  { key: 'properties', href: '#properties' },
  { key: 'siteVisits', href: '#site-visits' },
  { key: 'about', href: '#about' },
  { key: 'testimonials', href: '#testimonials' },
  { key: 'contact', href: '#contact' },
] as const;

export default function Navbar() {
  const { locale, setLocale, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md shadow-card border-b border-mist-200'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2.5 group">
            <span
              className={`flex items-center justify-center w-10 h-10 rounded-lg font-display font-bold text-lg transition-colors ${
                scrolled ? 'bg-navy-600 text-white' : 'bg-white text-navy-700'
              }`}
            >
              VP
            </span>
            <span
              className={`font-display font-bold text-lg leading-tight transition-colors ${
                scrolled ? 'text-navy-800' : 'text-white'
              }`}
            >
              Vijana
              <span className="block text-[11px] font-body font-medium tracking-[0.2em] uppercase opacity-70">
                Real Estate
              </span>
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-7">
            {navKeys.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className={`text-sm font-medium transition-colors hover:text-gold-500 ${
                  scrolled ? 'text-navy-800' : 'text-white'
                }`}
              >
                {t.nav[item.key]}
              </a>
            ))}
          </nav>

          {/* Right side */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Language switcher */}
            <div
              className={`flex items-center rounded-full border p-1 text-xs font-mono font-medium ${
                scrolled
                  ? 'border-mist-300 text-navy-700'
                  : 'border-white/30 text-white'
              }`}
              role="group"
              aria-label="Language switcher"
            >
              <button
                onClick={() => setLocale('en')}
                aria-pressed={locale === 'en'}
                className={`px-3 py-1 rounded-full transition-colors ${
                  locale === 'en'
                    ? 'bg-navy-600 text-white'
                    : scrolled
                    ? 'hover:bg-mist-100'
                    : 'hover:bg-white/10'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLocale('sw')}
                aria-pressed={locale === 'sw'}
                className={`px-3 py-1 rounded-full transition-colors ${
                  locale === 'sw'
                    ? 'bg-navy-600 text-white'
                    : scrolled
                    ? 'hover:bg-mist-100'
                    : 'hover:bg-white/10'
                }`}
              >
                SW
              </button>
            </div>

            <a
              href="#properties"
              className={`text-sm font-semibold px-4 py-2.5 rounded-full transition-all border ${
                scrolled
                  ? 'border-navy-600 text-navy-700 hover:bg-navy-50'
                  : 'border-white/40 text-white hover:bg-white/10'
              }`}
            >
              {t.nav.viewProperties}
            </a>

            <a
              href={whatsappLinkWithMessage('Hi Vijana Real Estate, I would like to know more about your properties.')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-semibold px-4 py-2.5 rounded-full bg-gradient-to-r from-navy-600 to-navy-500 text-white shadow-card hover:shadow-card-hover hover:from-navy-700 hover:to-navy-600 transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              {t.nav.whatsapp}
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className={`lg:hidden p-2 rounded-lg ${scrolled ? 'text-navy-800' : 'text-white'}`}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-white border-t border-mist-200 overflow-hidden"
          >
            <div className="px-4 sm:px-6 py-4 flex flex-col gap-1">
              {navKeys.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 px-3 py-3 rounded-lg text-navy-800 font-medium hover:bg-mist-100 transition-colors"
                >
                  {item.key === 'home' && <Home className="w-4 h-4 text-navy-400" />}
                  {t.nav[item.key]}
                </a>
              ))}

              <div className="flex items-center justify-between mt-2 px-3">
                <div className="flex items-center rounded-full border border-mist-300 p-1 text-xs font-mono font-medium text-navy-700">
                  <button
                    onClick={() => setLocale('en')}
                    aria-pressed={locale === 'en'}
                    className={`px-3 py-1 rounded-full transition-colors ${
                      locale === 'en' ? 'bg-navy-600 text-white' : ''
                    }`}
                  >
                    EN
                  </button>
                  <button
                    onClick={() => setLocale('sw')}
                    aria-pressed={locale === 'sw'}
                    className={`px-3 py-1 rounded-full transition-colors ${
                      locale === 'sw' ? 'bg-navy-600 text-white' : ''
                    }`}
                  >
                    SW
                  </button>
                </div>

                <a
                  href={whatsappLinkWithMessage('Hi Vijana Real Estate, I would like to know more about your properties.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm font-semibold px-4 py-2.5 rounded-full bg-navy-600 text-white"
                >
                  <MessageCircle className="w-4 h-4" />
                  {t.nav.whatsapp}
                </a>
              </div>

              <a
                href="#properties"
                onClick={() => setMobileOpen(false)}
                className="mt-2 text-center px-4 py-3 rounded-lg border border-navy-600 text-navy-700 font-semibold"
              >
                {t.nav.viewProperties}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
