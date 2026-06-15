'use client';

import { motion } from 'framer-motion';
import { MapPin, Maximize, BadgeCheck } from 'lucide-react';
import { useLanguage } from '../lib/language-context';
import { Property } from '../lib/data';
import { whatsappLinkWithMessage } from '../lib/site-config';

function formatTZS(value: number) {
  return new Intl.NumberFormat('en-US').format(value);
}

const statusStyles: Record<Property['status'], string> = {
  available: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  reserved: 'bg-gold-50 text-gold-600 border-gold-200',
  sold: 'bg-mist-100 text-navy-400 border-mist-200',
};

export default function PropertyCard({ property, index = 0 }: { property: Property; index?: number }) {
  const { locale, t } = useLanguage();
  const title = locale === 'en' ? property.titleEn : property.titleSw;
  const statusLabel =
    property.status === 'available'
      ? t.properties.statusAvailable
      : property.status === 'reserved'
      ? t.properties.statusReserved
      : t.properties.statusSold;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
      className="passport-card shadow-card hover:shadow-card-hover transition-shadow group"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={property.image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

        {/* Verified stamp */}
        <span className="verify-stamp top-4 left-4">
          <BadgeCheck className="w-3.5 h-3.5" />
          Verified
        </span>

        {/* Status badge */}
        <span
          className={`absolute top-4 right-4 text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full border ${statusStyles[property.status]} bg-white/90 backdrop-blur-sm`}
        >
          {statusLabel}
        </span>

        {/* Ref code */}
        <span className="absolute bottom-3 left-4 text-[11px] font-mono text-white/80 tracking-wider">
          REF {property.refCode}
        </span>
      </div>

      {/* Perforation divider */}
      <div className="passport-perforation" />

      {/* Details */}
      <div className="p-5 sm:p-6">
        <h3 className="font-display font-semibold text-lg text-navy-900">{title}</h3>

        <div className="mt-2 flex items-center gap-4 text-sm text-navy-400">
          <span className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5" />
            {property.district}, {property.region}
          </span>
          <span className="flex items-center gap-1.5">
            <Maximize className="w-3.5 h-3.5" />
            {property.size}
          </span>
        </div>

        <div className="mt-4 pt-4 border-t border-mist-200 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-wider text-navy-400">
              {t.properties.price}
            </p>
            <p className="ledger-figure text-xl font-semibold text-navy-800">
              {formatTZS(property.price)}{' '}
              <span className="text-xs font-body text-navy-400">{t.common.tzs}</span>
            </p>
          </div>

          <a
            href={whatsappLinkWithMessage(
              `Hi Vijana Real Estate, I'm interested in ${property.titleEn} (${property.refCode}).`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold px-4 py-2.5 rounded-full bg-navy-600 text-white hover:bg-navy-700 transition-colors text-center shrink-0"
          >
            {t.properties.cta}
          </a>
        </div>
      </div>
    </motion.article>
  );
}
