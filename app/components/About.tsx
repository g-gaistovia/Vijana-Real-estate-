'use client';

import { motion } from 'framer-motion';
import { MapPin, CalendarCheck, ScrollText } from 'lucide-react';
import { useLanguage } from '../lib/language-context';

export default function About() {
  const { t } = useLanguage();

  const points = [
    { icon: MapPin, text: t.about.point1 },
    { icon: CalendarCheck, text: t.about.point2 },
    { icon: ScrollText, text: t.about.point3 },
  ];

  return (
    <section id="about" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1200&auto=format&fit=crop"
                alt="Vijana Real Estate team with a client"
                className="w-full h-[420px] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 hidden sm:flex glass-panel-light rounded-2xl px-6 py-5 shadow-glass">
              <div className="text-center">
                <p className="ledger-figure text-3xl font-bold text-navy-800">10+</p>
                <p className="text-xs text-navy-400 uppercase tracking-wider">Years</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className="section-eyebrow">{t.about.eyebrow}</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-navy-900">{t.about.title}</h2>
            <p className="mt-4 text-navy-500 leading-relaxed">{t.about.body1}</p>
            <p className="mt-4 text-navy-500 leading-relaxed">{t.about.body2}</p>

            <div className="mt-8 space-y-4">
              {points.map((point) => (
                <div key={point.text} className="flex items-start gap-3">
                  <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-navy-50 text-navy-600 shrink-0">
                    <point.icon className="w-4 h-4" />
                  </span>
                  <p className="text-navy-700 pt-1.5">{point.text}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
