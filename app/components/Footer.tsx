'use client';

import { motion } from 'framer-motion';
import { Instagram, Facebook, Phone, Mail, MapPin, Send } from 'lucide-react';
import { useLanguage } from '../lib/language-context';
import { siteConfig, whatsappLinkWithMessage } from '../lib/site-config';

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  const quickLinks = [
    { label: t.nav.home, href: '#home' },
    { label: t.nav.properties, href: '#properties' },
    { label: t.nav.siteVisits, href: '#site-visits' },
    { label: t.nav.about, href: '#about' },
    { label: t.nav.testimonials, href: '#testimonials' },
    { label: t.nav.contact, href: '#contact' },
  ];

  const services = [
    t.footer.service1,
    t.footer.service2,
    t.footer.service3,
    t.footer.service4,
    t.footer.service5,
    t.footer.service6,
  ];

  return (
    <footer className="bg-navy-950 text-white pt-16 sm:pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <a href="#home" className="flex items-center gap-2.5">
              <span className="flex items-center justify-center w-10 h-10 rounded-lg bg-white text-navy-700 font-display font-bold text-lg">
                VP
              </span>
              <span className="font-display font-bold text-lg">
                Vijana
                <span className="block text-[11px] font-body font-medium tracking-[0.2em] uppercase opacity-60">
                  Real Estate
                </span>
              </span>
            </a>
            <p className="mt-4 text-white/60 text-sm leading-relaxed">{t.footer.tagline}</p>

            <div className="mt-5 flex gap-3">
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-gold-400 hover:text-navy-900 transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-gold-400 hover:text-navy-900 transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={whatsappLinkWithMessage('Hi Vijana Real Estate, I have a question.')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-gold-400 hover:text-navy-900 transition-colors"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-display font-semibold mb-4">{t.footer.quickLinks}</h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-white/60 hover:text-gold-300 transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display font-semibold mb-4">{t.footer.ourServices}</h3>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service} className="text-sm text-white/60">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-display font-semibold mb-4">{t.footer.newsletter}</h3>
            <p className="text-sm text-white/60 mb-4">{t.footer.newsletterSub}</p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex gap-2"
            >
              <input
                type="email"
                required
                placeholder={t.footer.newsletterPlaceholder}
                className="flex-1 px-4 py-2.5 rounded-full bg-white/10 border border-white/15 text-sm text-white placeholder:text-white/40 focus:border-gold-400 outline-none transition-colors"
              />
              <button
                type="submit"
                aria-label={t.footer.newsletterCta}
                className="flex items-center justify-center w-10 h-10 rounded-full bg-gold-400 text-navy-900 hover:bg-gold-300 transition-colors shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

            <div className="mt-6 space-y-2 text-sm text-white/60">
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5" /> {siteConfig.phonePrimary}
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5" /> {siteConfig.email}
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 mt-0.5" /> {siteConfig.address}
              </p>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40"
        >
          <p>&copy; {year} Vijana Real Estate Company Limited. {t.footer.rights}</p>
          <p className="font-mono uppercase tracking-widest">Licensed Broker · Dar es Salaam, TZ</p>
        </motion.div>
      </div>
    </footer>
  );
}
