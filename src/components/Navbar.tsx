import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { NAV_ITEMS } from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); };
  }, [open]);

  const go = (id: string) => { setOpen(false); onNavigate(id); };

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? 'bg-[#070707]/88 border-b border-[#232220] backdrop-blur-xl' : 'bg-transparent border-b border-transparent'}`}>
        <div className="mx-auto flex h-[72px] max-w-[1480px] items-center justify-between gap-6 px-6 md:h-20 md:px-10 lg:px-14">
          <a href="#home" onClick={(e) => { e.preventDefault(); go('home'); }} className="group flex items-baseline gap-2 whitespace-nowrap">
            <span className="text-[15px] font-semibold tracking-[0.24em] text-[#F3F1EC] md:text-[16px]">{SITE_CONFIG.brand.primary}</span>
            <span className="text-[11px] font-medium tracking-[0.26em] text-[#8F8D88] transition-colors group-hover:text-[#CFCBC2] md:text-[12px]">{SITE_CONFIG.brand.secondary}</span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id;
              return (
                <a key={item.id} href={`#${item.id}`} onClick={(e) => { e.preventDefault(); go(item.id); }}
                  className={`relative py-2 text-[13px] tracking-[0.04em] transition-colors duration-200 ${active ? 'text-[#F3F1EC]' : 'text-[#8F8D88] hover:text-[#F3F1EC]'}`}>
                  {item.label}
                  {active && <motion.span layoutId="nav-line" className="absolute -bottom-[1px] left-0 h-px w-full bg-[#FF6A2B]" transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 30 }} />}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-5">
            <div className="hidden items-center gap-2.5 md:flex">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF6A2B] opacity-40" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF6A2B]" />
              </span>
              <span className="text-[12px] tracking-[0.02em] text-[#A8A5A0]">{SITE_CONFIG.availability.label}</span>
            </div>
            <a href="#contact" onClick={(e) => { e.preventDefault(); go('contact'); }} className="hidden border border-[#3A3835] px-5 py-2.5 text-[13px] font-medium text-[#F3F1EC] transition-all duration-300 hover:border-[#FF6A2B] hover:text-[#FF6A2B] md:inline-flex">
              Let's talk
            </a>
            <button type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((v) => !v)} className="inline-flex h-11 w-11 items-center justify-center text-[#F3F1EC] lg:hidden">
              {open ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 flex flex-col bg-[#070707] px-6 pt-24 pb-10 md:px-10 lg:hidden">
            <nav className="flex flex-1 flex-col justify-center border-t border-[#232220]">
              {NAV_ITEMS.map((item, i) => {
                const active = activeSection === item.id;
                return (
                  <a key={item.id} href={`#${item.id}`} onClick={(e) => { e.preventDefault(); go(item.id); }}
                    className={`group flex items-baseline justify-between border-b border-[#232220] py-5 ${active ? 'text-[#F3F1EC]' : 'text-[#8F8D88]'}`}>
                    <span className={`font-serif text-[2rem] leading-none tracking-[-0.02em] ${active ? 'italic text-[#F3F1EC]' : 'group-hover:text-[#F3F1EC]'}`}>{item.label}</span>
                    <span className="font-mono text-[11px] tracking-[0.14em] text-[#6E6C68]">0{i + 1}</span>
                  </a>
                );
              })}
            </nav>
            <div className="border-t border-[#232220] pt-6">
              <p className="flex items-center gap-2 text-[14px] text-[#F3F1EC]"><span className="h-1.5 w-1.5 rounded-full bg-[#FF6A2B]" />{SITE_CONFIG.availability.label}</p>
              <p className="mt-2 text-[13px] text-[#8F8D88]">{SITE_CONFIG.brand.role}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
