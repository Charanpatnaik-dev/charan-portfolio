import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { SITE_CONFIG, getWhatsAppUrl } from '../config/site';
import { EASE } from './Motion';

export function FloatingWhatsApp() {
  const [show, setShow] = useState(false);
  const reduce = useReducedMotion();
  const url = getWhatsAppUrl();

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 480);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!url || !SITE_CONFIG.contact.whatsappNumber) return null;

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href={url}
          target="_blank"
          rel="noreferrer"
          aria-label={`Chat on WhatsApp (${SITE_CONFIG.contact.whatsappDisplay})`}
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.9 }}
          animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.92 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="group fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full border border-[#2E3A32] bg-[#121714]/95 py-3 pl-3.5 pr-3.5 text-[#F3F1EC] shadow-[0_16px_40px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-300 hover:border-[#25D366]/60 hover:bg-[#15201A] sm:bottom-7 sm:right-7 sm:hover:pr-5"
        >
          <span className="relative flex h-7 w-7 items-center justify-center">
            <span className="absolute inline-flex h-full w-full rounded-full bg-[#25D366]/15 transition-transform duration-500 group-hover:scale-125" />
            <svg viewBox="0 0 24 24" className="relative h-6 w-6 text-[#25D366]" fill="currentColor" aria-hidden="true">
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm0 18.03c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.23 8.23 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 4.54 0 8.24 3.69 8.24 8.23 0 4.55-3.7 8.24-8.24 8.24zm4.52-6.16c-.25-.13-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.16 0-.43.06-.66.31-.23.25-.86.85-.86 2.07s.89 2.4 1.01 2.57c.13.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28z" />
            </svg>
          </span>
          <span className="max-w-0 overflow-hidden whitespace-nowrap text-[13px] font-medium text-[#F3F1EC] opacity-0 transition-all duration-300 group-hover:max-w-[200px] group-hover:opacity-100">
            {SITE_CONFIG.contact.whatsappDisplay}
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
