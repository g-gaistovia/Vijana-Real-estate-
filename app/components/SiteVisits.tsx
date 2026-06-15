'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bus,
  UserCheck,
  FileSearch,
  FileCheck2,
  CalendarCheck,
  CheckCircle2,
} from 'lucide-react';
import { useLanguage } from '../lib/language-context';
import { whatsappLinkWithMessage } from '../lib/site-config';

const galleryImages = [
  'https://images.unsplash.com/photo-1600880292089-90a7a086ee7d?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=600&auto=format&fit=crop',
];

export default function SiteVisits() {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', region: '', date: '' });

  const features = [
    { icon: Bus, title: t.siteVisit.feature1Title, body: t.siteVisit.feature1Body },
    { icon: UserCheck, title: t.siteVisit.feature2Title, body: t.siteVisit.feature2Body },
    { icon: FileSearch, title: t.siteVisit.feature3Title, body: t.siteVisit.feature3Body },
    { icon: FileCheck2, title: t.siteVisit.feature4Title, body: t.siteVisit.feature4Body },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const message = `Hi Vijana Real Estate, I would like to book a site visit.\nName: ${form.name}\nPhone: ${form.phone}\nPreferred Region: ${form.region}\nPreferred Date: ${form.date}`;
    window.open(whatsappLinkWithMessage(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="site-visits" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <span className="section-eyebrow">{t.siteVisit.eyebrow}</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-navy-900">{t.siteVisit.title}</h2>
          <p className="mt-3 text-navy-400 text-base sm:text-lg">{t.siteVisit.sub}</p>
        </motion.div>

        {/* Features grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="p-6 rounded-2xl border border-mist-200 bg-mist-50 hover:bg-white hover:shadow-card transition-all"
            >
              <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-navy-600 text-white mb-4">
                <feature.icon className="w-5 h-5" />
              </span>
              <h3 className="font-display font-semibold text-navy-900">{feature.title}</h3>
              <p className="mt-2 text-sm text-navy-400">{feature.body}</p>
            </motion.div>
          ))}
        </div>

        {/* Gallery + Form */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-display font-semibold text-lg text-navy-900 mb-4">
              {t.siteVisit.galleryTitle}
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {galleryImages.map((src, idx) => (
                <div
                  key={idx}
                  className={`rounded-2xl overflow-hidden ${idx === 0 ? 'col-span-2 h-56' : 'h-40'}`}
                >
                  <img
                    src={src}
                    alt="Vijana Real Estate site visit"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Booking form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl border border-mist-200 bg-mist-50 p-6 sm:p-8"
          >
            <h3 className="font-display font-semibold text-lg text-navy-900">
              {t.siteVisit.formTitle}
            </h3>
            <p className="mt-1.5 text-sm text-navy-400">{t.siteVisit.formSub}</p>

            {submitted ? (
              <div className="mt-6 flex items-start gap-3 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700">
                <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0" />
                <p className="text-sm">{t.siteVisit.formNote}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <Field
                  label={t.siteVisit.formName}
                  value={form.name}
                  onChange={(v) => setForm((f) => ({ ...f, name: v }))}
                  required
                />
                <Field
                  label={t.siteVisit.formPhone}
                  type="tel"
                  value={form.phone}
                  onChange={(v) => setForm((f) => ({ ...f, phone: v }))}
                  required
                />
                <Field
                  label={t.siteVisit.formRegion}
                  value={form.region}
                  onChange={(v) => setForm((f) => ({ ...f, region: v }))}
                  placeholder={t.siteVisit.regionPlaceholder}
                  required
                />
                <Field
                  label={t.siteVisit.formDate}
                  type="date"
                  value={form.date}
                  onChange={(v) => setForm((f) => ({ ...f, date: v }))}
                  required
                />

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-navy-600 text-white font-semibold hover:bg-navy-700 transition-colors"
                >
                  <CalendarCheck className="w-4 h-4" />
                  {t.siteVisit.formSubmit}
                </button>
                <p className="text-xs text-navy-400 text-center">{t.siteVisit.formNote}</p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-navy-700 mb-1.5">{label}</span>
      <input
        type={type}
        value={value}
        required={required}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-3 rounded-xl border border-mist-300 bg-white text-navy-900 placeholder:text-navy-300 focus:border-navy-500 focus:ring-1 focus:ring-navy-500 outline-none transition-colors"
      />
    </label>
  );
}
