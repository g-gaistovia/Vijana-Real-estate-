'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { useLanguage } from '../lib/language-context';
import { regionPins } from '../lib/data';

export default function PropertyMap() {
  const { t } = useLanguage();
  const [active, setActive] = useState(regionPins[1]); // default Pwani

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
          <span className="section-eyebrow">{t.map.eyebrow}</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-navy-900">{t.map.title}</h2>
          <p className="mt-3 text-navy-400 text-base sm:text-lg">{t.map.sub}</p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {/* Map */}
          <div className="lg:col-span-2 relative rounded-2xl border border-mist-200 bg-white p-4 sm:p-6 shadow-card">
            <svg
              viewBox="0 0 100 80"
              className="w-full h-auto"
              role="img"
              aria-label="Map of Tanzania showing regions covered"
            >
              {/* Simplified Tanzania silhouette */}
              <path
                d="M20,10 L60,8 L75,15 L88,28 L85,45 L80,60 L70,72 L55,75 L40,70 L25,65 L15,50 L10,30 Z"
                fill="#EEF4FC"
                stroke="#CCD6E4"
                strokeWidth="0.5"
              />

              {regionPins.map((pin) => (
                <g key={pin.id}>
                  <motion.circle
                    cx={pin.x}
                    cy={pin.y}
                    r={active.id === pin.id ? 2.6 : 1.8}
                    fill={active.id === pin.id ? '#D4A537' : '#0F52AC'}
                    className="cursor-pointer transition-all"
                    onClick={() => setActive(pin)}
                    whileHover={{ scale: 1.3 }}
                  />
                  {active.id === pin.id && (
                    <motion.circle
                      cx={pin.x}
                      cy={pin.y}
                      r={4.5}
                      fill="none"
                      stroke="#D4A537"
                      strokeWidth="0.5"
                      initial={{ opacity: 0.8, scale: 0.6 }}
                      animate={{ opacity: 0, scale: 1.8 }}
                      transition={{ repeat: Infinity, duration: 1.6 }}
                    />
                  )}
                </g>
              ))}
            </svg>

            {/* Legend */}
            <div className="mt-4 flex flex-wrap gap-3">
              {regionPins.map((pin) => (
                <button
                  key={pin.id}
                  onClick={() => setActive(pin)}
                  className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${
                    active.id === pin.id
                      ? 'bg-navy-600 text-white border-navy-600'
                      : 'border-mist-300 text-navy-600 hover:bg-mist-100'
                  }`}
                >
                  {pin.name}
                </button>
              ))}
            </div>
          </div>

          {/* Active region details */}
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl border border-mist-200 bg-white p-6 sm:p-8 shadow-card"
          >
            <span className="flex items-center justify-center w-12 h-12 rounded-xl bg-navy-50 text-navy-600 mb-4">
              <MapPin className="w-6 h-6" />
            </span>
            <h3 className="font-display font-semibold text-xl text-navy-900">{active.name}</h3>
            <p className="mt-2 ledger-figure text-3xl font-bold text-navy-800">
              {active.listings}
            </p>
            <p className="text-sm text-navy-400">
              {t.map.viewListings} {active.name}
            </p>

            <a
              href="#properties"
              className="mt-6 inline-flex items-center justify-center w-full px-5 py-3 rounded-full bg-navy-600 text-white font-semibold text-sm hover:bg-navy-700 transition-colors"
            >
              {t.map.viewListings} {active.name}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
