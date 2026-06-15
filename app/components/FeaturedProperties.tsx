'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../lib/language-context';
import { properties } from '../lib/data';
import PropertyCard from './PropertyCard';

export default function FeaturedProperties() {
  const { t } = useLanguage();

  return (
    <section id="properties" className="py-20 sm:py-28 bg-mist-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <span className="section-eyebrow">{t.properties.eyebrow}</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-navy-900">
            {t.properties.title}
          </h2>
          <p className="mt-3 text-navy-400 text-base sm:text-lg">{t.properties.sub}</p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {properties.map((property, idx) => (
            <PropertyCard key={property.id} property={property} index={idx} />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <a
            href="#site-visits"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-navy-600 text-navy-700 font-semibold text-sm hover:bg-navy-600 hover:text-white transition-colors"
          >
            {t.properties.viewAll}
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
