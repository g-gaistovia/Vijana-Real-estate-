'use client';

import { motion } from 'framer-motion';
import {
  ShieldCheck,
  FileText,
  Wallet,
  Users,
  Briefcase,
  Headset,
} from 'lucide-react';
import { useLanguage } from '../lib/language-context';

export default function WhyChooseUs() {
  const { t } = useLanguage();

  const cards = [
    { icon: ShieldCheck, title: t.why.card1Title, body: t.why.card1Body },
    { icon: FileText, title: t.why.card2Title, body: t.why.card2Body },
    { icon: Wallet, title: t.why.card3Title, body: t.why.card3Body },
    { icon: Users, title: t.why.card4Title, body: t.why.card4Body },
    { icon: Briefcase, title: t.why.card5Title, body: t.why.card5Body },
    { icon: Headset, title: t.why.card6Title, body: t.why.card6Body },
  ];

  return (
    <section className="py-20 sm:py-28 bg-mist-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <span className="section-eyebrow">{t.why.eyebrow}</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-navy-900">{t.why.title}</h2>
          <p className="mt-3 text-navy-400 text-base sm:text-lg">{t.why.sub}</p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card, idx) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="relative p-6 sm:p-7 rounded-2xl bg-white border border-mist-200 hover:border-navy-200 hover:shadow-card-hover transition-all group"
            >
              <span className="absolute top-5 right-5 font-mono text-xs text-mist-300 group-hover:text-gold-300 transition-colors">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span className="flex items-center justify-center w-12 h-12 rounded-xl bg-navy-50 text-navy-600 group-hover:bg-navy-600 group-hover:text-white transition-colors mb-4">
                <card.icon className="w-6 h-6" />
              </span>
              <h3 className="font-display font-semibold text-lg text-navy-900">{card.title}</h3>
              <p className="mt-2 text-sm text-navy-400">{card.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
