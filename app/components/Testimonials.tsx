'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useLanguage } from '../lib/language-context';
import { testimonials } from '../lib/data';

export default function Testimonials() {
  const { locale, t } = useLanguage();
  const [index, setIndex] = useState(0);

  const next = () => setIndex((i) => (i + 1) % testimonials.length);
  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);

  const current = testimonials[index];
  const review = locale === 'en' ? current.reviewEn : current.reviewSw;

  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center"
        >
          <span className="section-eyebrow justify-center">
            {t.testimonials.eyebrow}
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-navy-900">
            {t.testimonials.title}
          </h2>
          <p className="mt-3 text-navy-400 text-base sm:text-lg">{t.testimonials.sub}</p>
        </motion.div>

        <div className="mt-12 max-w-3xl mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.35 }}
              className="rounded-2xl border border-mist-200 bg-mist-50 p-8 sm:p-10 text-center relative"
            >
              <Quote className="w-8 h-8 text-gold-400 mx-auto" />

              <div className="mt-4 flex justify-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < current.rating ? 'fill-gold-400 text-gold-400' : 'text-mist-300'
                    }`}
                  />
                ))}
              </div>

              <p className="mt-5 text-navy-700 text-base sm:text-lg leading-relaxed">{review}</p>

              <div className="mt-6 flex items-center justify-center gap-3">
                <img
                  src={current.image}
                  alt={current.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-card"
                />
                <div className="text-left">
                  <p className="font-display font-semibold text-navy-900">{current.name}</p>
                  <p className="text-sm text-navy-400">{current.location}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              aria-label="Previous testimonial"
              className="flex items-center justify-center w-10 h-10 rounded-full border border-mist-300 text-navy-600 hover:bg-navy-600 hover:text-white hover:border-navy-600 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((item, i) => (
                <button
                  key={item.id}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`w-2.5 h-2.5 rounded-full transition-colors ${
                    i === index ? 'bg-navy-600' : 'bg-mist-300'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              aria-label="Next testimonial"
              className="flex items-center justify-center w-10 h-10 rounded-full border border-mist-300 text-navy-600 hover:bg-navy-600 hover:text-white hover:border-navy-600 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
