'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView, animate } from 'framer-motion';
import { useLanguage } from '../lib/language-context';

const stats = [
  { value: 500, suffix: '+', key: 'stat1' as const },
  { value: 1000, suffix: '+', key: 'stat2' as const },
  { value: 15, suffix: '+', key: 'stat3' as const },
  { value: 10, suffix: '+', key: 'stat4' as const },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: 'easeOut',
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref} className="ledger-figure text-4xl sm:text-5xl font-bold text-white">
      {display}
      {suffix}
    </span>
  );
}

export default function Statistics() {
  const { t } = useLanguage();

  return (
    <section className="py-20 sm:py-24 bg-navy-radial">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <span className="section-eyebrow text-gold-300 before:bg-gold-300">{t.stats.eyebrow}</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white">{t.stats.title}</h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-6 rounded-2xl glass-panel"
            >
              <Counter value={stat.value} suffix={stat.suffix} />
              <p className="mt-2 text-sm text-white/60 uppercase tracking-wider">
                {t.stats[stat.key]}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
