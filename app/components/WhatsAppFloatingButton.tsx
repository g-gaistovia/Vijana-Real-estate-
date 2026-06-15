'use client';

import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../lib/language-context';
import { whatsappLinkWithMessage } from '../lib/site-config';

export default function WhatsAppFloatingButton() {
  const { t } = useLanguage();

  return (
    <motion.a
      href={whatsappLinkWithMessage('Hi Vijana Real Estate, I would like to chat with an agent.')}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.2, duration: 0.4 }}
      whileHover={{ scale: 1.05 }}
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 pl-4 pr-5 py-3.5 rounded-full bg-emerald-500 text-white font-semibold text-sm shadow-glass hover:bg-emerald-600 transition-colors"
      aria-label={t.whatsappWidget.label}
    >
      <span className="relative flex items-center justify-center">
        <MessageCircle className="w-5 h-5" />
        <span className="absolute inset-0 rounded-full bg-white/30 animate-ping" />
      </span>
      <span className="hidden sm:inline">{t.whatsappWidget.label}</span>
    </motion.a>
  );
}
