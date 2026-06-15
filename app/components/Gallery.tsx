'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../lib/language-context';
import { galleryItems, GalleryItem } from '../lib/data';

type FilterKey = 'all' | GalleryItem['category'];

export default function Gallery() {
  const { locale, t } = useLanguage();
  const [filter, setFilter] = useState<FilterKey>('all');

  const filters: { key: FilterKey; label: string }[] = [
    { key: 'all', label: t.gallery.filterAll },
    { key: 'properties', label: t.gallery.filterProperties },
    { key: 'visits', label: t.gallery.filterVisits },
    { key: 'customers', label: t.gallery.filterCustomers },
    { key: 'projects', label: t.gallery.filterProjects },
  ];

  const filtered =
    filter === 'all' ? galleryItems : galleryItems.filter((item) => item.category === filter);

  return (
    <section className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6"
        >
          <div className="max-w-xl">
            <span className="section-eyebrow">{t.gallery.eyebrow}</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-navy-900">
              {t.gallery.title}
            </h2>
            <p className="mt-3 text-navy-400 text-base sm:text-lg">{t.gallery.sub}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`text-xs sm:text-sm font-medium px-3.5 py-2 rounded-full border transition-colors ${
                  filter === f.key
                    ? 'bg-navy-600 text-white border-navy-600'
                    : 'border-mist-300 text-navy-600 hover:bg-mist-100'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div
          layout
          className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="relative rounded-2xl overflow-hidden group aspect-[4/5]"
              >
                <img
                  src={item.image}
                  alt={locale === 'en' ? item.captionEn : item.captionSw}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-navy-950/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <p className="text-white text-sm font-medium">
                    {locale === 'en' ? item.captionEn : item.captionSw}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
