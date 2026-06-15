'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Flame, CalendarCheck, MapPin } from 'lucide-react';
import { useLanguage } from '../lib/language-context';
import { offerProperties } from '../lib/data';
import { whatsappLinkWithMessage } from '../lib/site-config';

function formatTZS(value: number) {
  return new Intl.NumberFormat('en-US').format(value);
}

function getEndOfMonth() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);
}

function useCountdown() {
  const [target] = useState(getEndOfMonth);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });

  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, target.getTime() - Date.now());
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);
      setTimeLeft({ days, hours, mins, secs });
    };
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [target]);

  return timeLeft;
}

export default function LimitedOffer() {
  const { locale, t } = useLanguage();
  const countdown = useCountdown();

  const units: { label: string; value: number }[] = [
    { label: t.offer.days, value: countdown.days },
    { label: t.offer.hours, value: countdown.hours },
    { label: t.offer.mins, value: countdown.mins },
    { label: t.offer.secs, value: countdown.secs },
  ];

  return (
    <section className="relative py-20 sm:py-28 overflow-hidden bg-navy-radial">
      {/* Decorative grid lines */}
      <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:64px_64px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-xl"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-400/15 border border-gold-400/40 text-gold-300 text-xs font-mono uppercase tracking-widest">
              <Flame className="w-3.5 h-3.5" />
              {t.offer.eyebrow}
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-white">{t.offer.title}</h2>
            <p className="mt-3 text-white/70 text-base sm:text-lg">{t.offer.sub}</p>
          </motion.div>

          {/* Countdown */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="glass-panel rounded-2xl px-5 py-4"
          >
            <p className="text-white/60 text-xs font-mono uppercase tracking-widest mb-3">
              {t.offer.endsIn}
            </p>
            <div className="flex gap-3 sm:gap-4">
              {units.map((unit) => (
                <div key={unit.label} className="text-center min-w-[58px]">
                  <div className="ledger-figure text-2xl sm:text-3xl font-semibold text-white">
                    {String(unit.value).padStart(2, '0')}
                  </div>
                  <div className="text-[10px] sm:text-xs text-white/50 uppercase tracking-wider mt-1">
                    {unit.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Offer cards */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {offerProperties.map((offer, idx) => {
            const discount = Math.round(
              ((offer.oldPrice - offer.newPrice) / offer.oldPrice) * 100
            );
            const title = locale === 'en' ? offer.titleEn : offer.titleSw;

            return (
              <motion.div
                key={offer.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="rounded-2xl overflow-hidden glass-panel group"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={offer.image}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/10 to-transparent" />
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-gold-400 text-navy-900 text-xs font-bold">
                    -{discount}%
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="font-display font-semibold text-white">{title}</h3>
                  <p className="mt-1.5 flex items-center gap-1.5 text-white/60 text-sm">
                    <MapPin className="w-3.5 h-3.5" />
                    {offer.region} · {offer.size}
                  </p>

                  <div className="mt-4 flex items-end gap-3">
                    <div>
                      <p className="text-[11px] text-white/40 uppercase tracking-wider">
                        {t.offer.was}
                      </p>
                      <p className="ledger-figure text-sm text-white/50 line-through">
                        {formatTZS(offer.oldPrice)}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] text-gold-300 uppercase tracking-wider">
                        {t.offer.now}
                      </p>
                      <p className="ledger-figure text-xl font-semibold text-white">
                        {formatTZS(offer.newPrice)}{' '}
                        <span className="text-xs font-body text-white/50">{t.common.tzs}</span>
                      </p>
                    </div>
                  </div>

                  <a
                    href={whatsappLinkWithMessage(
                      `Hi Vijana Real Estate, I'm interested in the June offer for ${offer.titleEn}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 flex items-center justify-center gap-2 w-full px-4 py-3 rounded-full bg-gold-400 text-navy-900 font-semibold text-sm hover:bg-gold-300 transition-colors"
                  >
                    <CalendarCheck className="w-4 h-4" />
                    {t.offer.cta}
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
