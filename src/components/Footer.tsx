import { ArrowUp, ArrowUpRight, Github, Instagram, Linkedin, MessageCircle } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl } from '../config/site';
import { NAV_ITEMS } from '../data/portfolio';

interface Props { onNavigate: (id: string) => void; }

export function Footer({ onNavigate }: Props) {
  const year = new Date().getFullYear();
  const wa = getWhatsAppUrl();
  const socials = [
    { label: 'GitHub', url: SITE_CONFIG.socials.find((s) => s.key === 'github')?.url || '', icon: Github },
    { label: 'LinkedIn', url: SITE_CONFIG.socials.find((s) => s.key === 'linkedin')?.url || '', icon: Linkedin },
    { label: 'Instagram', url: SITE_CONFIG.socials.find((s) => s.key === 'instagram')?.url || '', icon: Instagram },
    { label: 'WhatsApp', url: wa, icon: MessageCircle },
  ].filter((s) => s.url);

  return (
    <footer className="border-t border-[#232220] bg-[#070707]">
      <div className="mx-auto max-w-[1480px] px-6 py-14 md:px-10 md:py-16 lg:px-14">
        <div className="grid grid-cols-1 gap-10 border-b border-[#232220] pb-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <button type="button" onClick={() => onNavigate('home')} className="flex items-baseline gap-2 text-left">
              <span className="text-[16px] font-semibold tracking-[0.24em] text-[#F3F1EC]">{SITE_CONFIG.brand.primary}</span>
              <span className="text-[11px] font-medium tracking-[0.26em] text-[#8F8D88]">{SITE_CONFIG.brand.secondary}</span>
            </button>
            <p className="mt-5 max-w-[360px] font-serif text-[1.7rem] italic leading-[1.2] text-[#CFCBC2]">{SITE_CONFIG.brand.shortTagline}</p>
            <p className="mt-5 max-w-[380px] text-[14px] leading-[1.75] text-[#8F8D88]">Independent freelance developer building websites, web applications, and practical digital solutions.</p>
          </div>

          <div className="md:col-span-2">
            <p className="font-mono text-[10px] tracking-[0.16em] text-[#7E7C77] uppercase">Navigate</p>
            <ul className="mt-4 space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} onClick={(e) => { e.preventDefault(); onNavigate(item.id); }} className="text-[14px] text-[#A8A5A0] transition-colors hover:text-[#F3F1EC]">{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[10px] tracking-[0.16em] text-[#7E7C77] uppercase">Contact</p>
            <div className="mt-4 space-y-3 text-[14px]">
              {SITE_CONFIG.contact.email ? (
                <a href={`mailto:${SITE_CONFIG.contact.email}`} className="block text-[#D8D5CE] hover:text-[#FF6A2B]">{SITE_CONFIG.contact.email}</a>
              ) : <p className="text-[#6E6C68]">Email: add in site config</p>}
              {wa ? (
                <a href={wa} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[#D8D5CE] transition-colors hover:text-[#FF6A2B]"><span>{SITE_CONFIG.contact.whatsappDisplay || 'WhatsApp'}</span><ArrowUpRight className="h-3.5 w-3.5" /></a>
              ) : <p className="text-[#6E6C68]">WhatsApp: add in site config</p>}
            </div>
          </div>

          <div className="md:col-span-2">
            <p className="font-mono text-[10px] tracking-[0.16em] text-[#7E7C77] uppercase">Elsewhere</p>
            <ul className="mt-4 space-y-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[14px] text-[#A8A5A0] transition-colors hover:text-[#F3F1EC]">
                    <s.icon className="h-3.5 w-3.5" strokeWidth={1.5} /><span>{s.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-5 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12px] text-[#6E6C68]">© {year} {SITE_CONFIG.brand.fullName}. Designed & built with care.</p>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="inline-flex items-center gap-2 self-start text-[12px] text-[#8F8D88] transition-colors hover:text-[#F3F1EC] sm:self-auto">
            <span>Back to top</span><ArrowUp className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </footer>
  );
}
