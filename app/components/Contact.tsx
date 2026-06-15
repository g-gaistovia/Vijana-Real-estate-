'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, MessageCircle, Mail, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../lib/language-context';
import { siteConfig, whatsappLinkWithMessage } from '../lib/site-config';

export default function Contact() {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const message = `Hi Vijana Real Estate.\nName: ${form.name}\nPhone: ${form.phone}\nMessage: ${form.message}`;
    window.open(whatsappLinkWithMessage(message), '_blank', 'noopener,noreferrer');
  };

  const contactItems = [
    { icon: Phone, label: t.contact.phone, value: siteConfig.phonePrimary, href: `tel:${siteConfig.phonePrimary.replace(/\s/g, '')}` },
    { icon: MessageCircle, label: t.contact.whatsapp, value: siteConfig.phoneSecondary, href: whatsappLinkWithMessage('Hi Vijana Real Estate, I would like to make an enquiry.') },
    { icon: Mail, label: t.contact.email, value: siteConfig.email, href: `mailto:${siteConfig.email}` },
    { icon: MapPin, label: t.contact.office, value: siteConfig.address, href: siteConfig.mapsLink },
  ];

  return (
    <section id="contact" className="py-20 sm:py-28 bg-mist-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <span className="section-eyebrow">{t.contact.eyebrow}</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-navy-900">{t.contact.title}</h2>
          <p className="mt-3 text-navy-400 text-base sm:text-lg">{t.contact.sub}</p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Contact info + map */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            {contactItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.label === t.contact.office ? '_blank' : undefined}
                rel={item.label === t.contact.office ? 'noopener noreferrer' : undefined}
                className="flex items-center gap-4 p-5 rounded-2xl bg-white border border-mist-200 hover:border-navy-200 hover:shadow-card transition-all"
              >
                <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-navy-50 text-navy-600 shrink-0">
                  <item.icon className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wider text-navy-400">{item.label}</p>
                  <p className="font-medium text-navy-900">{item.value}</p>
                </div>
              </a>
            ))}

            {/* Map embed */}
            <div className="rounded-2xl overflow-hidden border border-mist-200 h-64">
              <iframe
                title="Vijana Real Estate office location"
                src={`https://www.google.com/maps?q=${encodeURIComponent(
                  siteConfig.mapEmbedQuery
                )}&output=embed`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          {/* Lead form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-2xl border border-mist-200 bg-white p-6 sm:p-8"
          >
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <CheckCircle2 className="w-12 h-12 text-emerald-500" />
                <p className="mt-4 text-navy-700 font-medium">{t.contact.formSubmit}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <label className="block">
                  <span className="block text-sm font-medium text-navy-700 mb-1.5">
                    {t.contact.formName}
                  </span>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-mist-300 bg-mist-50 text-navy-900 focus:border-navy-500 focus:ring-1 focus:ring-navy-500 outline-none transition-colors"
                  />
                </label>

                <label className="block">
                  <span className="block text-sm font-medium text-navy-700 mb-1.5">
                    {t.contact.formPhone}
                  </span>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-mist-300 bg-mist-50 text-navy-900 focus:border-navy-500 focus:ring-1 focus:ring-navy-500 outline-none transition-colors"
                  />
                </label>

                <label className="block">
                  <span className="block text-sm font-medium text-navy-700 mb-1.5">
                    {t.contact.formMessage}
                  </span>
                  <textarea
                    required
                    rows={4}
                    placeholder={t.contact.messagePlaceholder}
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-mist-300 bg-mist-50 text-navy-900 placeholder:text-navy-300 focus:border-navy-500 focus:ring-1 focus:ring-navy-500 outline-none transition-colors resize-none"
                  />
                </label>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-navy-600 text-white font-semibold hover:bg-navy-700 transition-colors"
                >
                  <Send className="w-4 h-4" />
                  {t.contact.formSubmit}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
