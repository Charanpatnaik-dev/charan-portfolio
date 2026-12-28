import { useEffect, useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Download, Github, Instagram, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl } from '../config/site';
import { PROJECT_TYPE_OPTIONS } from '../data/portfolio';
import { EASE, MaskText, Reveal } from './Motion';

interface Props { selectedProjectType: string; referenceNote: string; selectionVersion?: number; }
interface FormState { name: string; email: string; businessName: string; projectType: string; message: string; }

function WhatsAppIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm0 18.03c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.23 8.23 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 4.54 0 8.24 3.69 8.24 8.23 0 4.55-3.7 8.24-8.24 8.24zm4.52-6.16c-.25-.13-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.16 0-.43.06-.66.31-.23.25-.86.85-.86 2.07s.89 2.4 1.01 2.57c.13.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28z" />
    </svg>
  );
}

export function Contact({ selectedProjectType, referenceNote, selectionVersion = 0 }: Props) {
  const reduce = useReducedMotion();
  const [form, setForm] = useState<FormState>({ name: '', email: '', businessName: '', projectType: selectedProjectType || PROJECT_TYPE_OPTIONS[0], message: '' });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [prepared, setPrepared] = useState<FormState | null>(null);
  const [copied, setCopied] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  useEffect(() => { if (selectedProjectType) { setForm((p) => ({ ...p, projectType: selectedProjectType })); setPrepared(null); } }, [selectedProjectType, selectionVersion]);
  useEffect(() => { if (!copied) return; const t = window.setTimeout(() => setCopied(false), 1800); return () => window.clearTimeout(t); }, [copied]);
  useEffect(() => { if (!emailCopied) return; const t = window.setTimeout(() => setEmailCopied(false), 1800); return () => window.clearTimeout(t); }, [emailCopied]);

  const set = (k: keyof FormState, v: string) => { setForm((p) => ({ ...p, [k]: v })); setPrepared(null); if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined })); };

  const validate = () => {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) e.name = 'Name is required.';
    if (!form.email.trim()) e.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email.';
    if (!form.message.trim()) e.message = 'Please add a short project description.';
    setErrors(e); return Object.keys(e).length === 0;
  };

  const brief = (d: FormState) => [`Project Inquiry - ${SITE_CONFIG.brand.fullName}`, '----------------------------------------', `Name: ${d.name}`, `Email: ${d.email}`, `Business/Brand: ${d.businessName || 'Not specified'}`, `Project type: ${d.projectType}`, ...(referenceNote ? [`Reference: ${referenceNote}`] : []), '', 'Message:', d.message].join('\n');

  const whatsappBriefUrl = (d: FormState) =>
    `https://wa.me/${SITE_CONFIG.contact.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(brief(d))}`;

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const data = { ...form };
    setPrepared(data);
    if (SITE_CONFIG.contact.email) {
      const subject = encodeURIComponent(`Project Inquiry: ${data.projectType}`);
      const body = encodeURIComponent(brief(data));
      window.location.href = `mailto:${SITE_CONFIG.contact.email}?subject=${subject}&body=${body}`;
    }
  };

  const sendWhatsApp = () => {
    if (!validate()) return;
    const data = { ...form };
    setPrepared(data);
    window.open(whatsappBriefUrl(data), '_blank', 'noopener,noreferrer');
  };

  const copy = async () => { if (!prepared) return; try { await navigator.clipboard.writeText(brief(prepared)); setCopied(true); } catch {} };
  const copyEmail = async () => { try { await navigator.clipboard.writeText(SITE_CONFIG.contact.email); setEmailCopied(true); } catch {} };
  const download = () => {
    if (!prepared) return;
    const blob = new Blob([brief(prepared)], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob); const a = document.createElement('a');
    a.href = url; a.download = 'project-brief.txt'; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
  };

  const input = 'w-full border border-[#33312E] bg-[#0C0C0B] px-4 py-3.5 text-[14px] text-[#F3F1EC] placeholder-[#6E6C68] outline-none transition-all duration-300 focus:border-[#FF6A2B] focus:shadow-[0_0_0_3px_rgba(255,106,43,0.08)]';
  const wa = getWhatsAppUrl();
  const hasEmail = Boolean(SITE_CONFIG.contact.email);

  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative overflow-hidden bg-[#070707] py-24 md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute right-[-8%] top-10 h-[420px] w-[420px] rounded-full bg-[#FF6A2B]/[0.06] blur-[120px]" />
      <div className="mx-auto max-w-[1480px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          <motion.div {...(reduce ? {} : { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.75, ease: EASE } })} className="lg:col-span-5">
            <Reveal y={14}>
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#FF6A2B] uppercase">[ 07 / Contact ]</p>
            </Reveal>
            <h2 id="contact-heading" className="mt-5 max-w-[560px] text-balance text-[clamp(2.2rem,4.8vw,4rem)] font-medium leading-[1.02] tracking-[-0.04em] text-[#F3F1EC]">
              <MaskText delay={0.05}>Have an idea?</MaskText>
              <MaskText delay={0.14} innerClassName="font-serif italic font-normal text-[#CFCBC2]">Let&apos;s build something meaningful.</MaskText>
            </h2>
            <Reveal y={18} delay={0.18}>
              <p className="mt-7 max-w-[44ch] text-[16px] leading-[1.85] text-[#A8A5A0]">
                Tell me about your project - a website, a web app, or an idea you want to bring to life. I&apos;ll get back with a clear next step.
              </p>
            </Reveal>

            <div className="mt-10 space-y-6 border-t border-[#232220] pt-8">
              <Reveal y={20} delay={0.1}>
                <p className="font-mono text-[10px] tracking-[0.16em] text-[#7E7C77] uppercase">Email</p>
                {hasEmail ? (
                  <div className="mt-2 flex flex-wrap items-center gap-3">
                    <a href={`mailto:${SITE_CONFIG.contact.email}`} className="group inline-flex items-center gap-2.5 text-[15px] text-[#F3F1EC] transition-colors hover:text-[#FF6A2B] md:text-[16px]">
                      <Mail className="h-4 w-4 text-[#FF6A2B]" strokeWidth={1.5} />
                      <span className="underline-offset-4 group-hover:underline">{SITE_CONFIG.contact.email}</span>
                    </a>
                    <button type="button" onClick={copyEmail} aria-label="Copy email address" className="inline-flex items-center gap-1.5 border border-[#2A2927] px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] text-[#A8A5A0] uppercase transition-colors hover:border-[#FF6A2B]/50 hover:text-[#F3F1EC]">
                      {emailCopied ? <Check className="h-3 w-3 text-[#25D366]" /> : <Copy className="h-3 w-3" />}
                      <span>{emailCopied ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                ) : <p className="mt-2 text-[14px] text-[#8F8D88]">{SITE_CONFIG.contact.emailPlaceholder}</p>}
              </Reveal>

              <Reveal y={20} delay={0.16}>
                <p className="font-mono text-[10px] tracking-[0.16em] text-[#7E7C77] uppercase">WhatsApp</p>
                {wa ? (
                  <a href={wa} target="_blank" rel="noreferrer" className="group mt-2 inline-flex items-center gap-2.5 text-[15px] text-[#F3F1EC] transition-colors hover:text-[#25D366] md:text-[16px]">
                    <span className="text-[#25D366]"><WhatsAppIcon className="h-4 w-4" /></span>
                    <span>{SITE_CONFIG.contact.whatsappDisplay}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#7E7C77] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#25D366]" />
                  </a>
                ) : <p className="mt-2 text-[14px] text-[#8F8D88]">{SITE_CONFIG.contact.whatsappPlaceholder}</p>}
              </Reveal>

              <Reveal y={20} delay={0.22}>
                <p className="font-mono text-[10px] tracking-[0.16em] text-[#7E7C77] uppercase">Social</p>
                <div className="mt-3 flex flex-wrap gap-3">
                  {SITE_CONFIG.socials.filter((s) => s.url).map((s) => (
                    <a key={s.label} href={s.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border border-[#2A2927] bg-[#0D0D0C] px-4 py-2.5 text-[13px] text-[#D8D5CE] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FF6A2B]/60 hover:text-[#F3F1EC]">
                      {s.key === 'github' ? <Github className="h-4 w-4" strokeWidth={1.5} /> : s.key === 'linkedin' ? <Linkedin className="h-4 w-4 text-[#5BA8E8]" strokeWidth={1.5} /> : s.key === 'instagram' ? <Instagram className="h-4 w-4" strokeWidth={1.5} /> : <MessageCircle className="h-4 w-4" strokeWidth={1.5} />}
                      <span>{s.label}</span>
                      <ArrowUpRight className="h-3 w-3 text-[#6E6C68]" />
                    </a>
                  ))}
                </div>
              </Reveal>
            </div>
          </motion.div>

          <motion.div {...(reduce ? {} : { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.8, delay: 0.12, ease: EASE } })} className="lg:col-span-7">
            <form onSubmit={onSubmit} noValidate className="border border-[#232220] bg-[#111110] p-6 transition-colors duration-500 hover:border-[#2E2D2A] md:p-8 lg:p-10">
              <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-[#232220] pb-5">
                <p className="text-[15px] font-medium text-[#F3F1EC]">Start a project</p>
                <span className="font-mono text-[10px] tracking-[0.16em] text-[#7E7C77] uppercase">Replies on email & WhatsApp</span>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-[13px] text-[#CFCBC2]">Name *</label>
                  <input id="name" className={input} value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="Your name" autoComplete="name" />
                  {errors.name && <p className="mt-2 text-[12px] text-[#E7A08A]">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-[13px] text-[#CFCBC2]">Email *</label>
                  <input id="email" type="email" className={input} value={form.email} onChange={(e) => set('email', e.target.value)} placeholder="you@example.com" autoComplete="email" />
                  {errors.email && <p className="mt-2 text-[12px] text-[#E7A08A]">{errors.email}</p>}
                </div>
                <div>
                  <label htmlFor="business" className="mb-2 block text-[13px] text-[#CFCBC2]">Business / Brand</label>
                  <input id="business" className={input} value={form.businessName} onChange={(e) => set('businessName', e.target.value)} placeholder="Optional" autoComplete="organization" />
                </div>
                <div>
                  <label htmlFor="ptype" className="mb-2 block text-[13px] text-[#CFCBC2]">Project type</label>
                  <div className="relative">
                    <select id="ptype" className={`${input} appearance-none pr-10 cursor-pointer`} value={form.projectType} onChange={(e) => set('projectType', e.target.value)}>
                      {PROJECT_TYPE_OPTIONS.map((o) => <option key={o} value={o} className="bg-[#111110]">{o}</option>)}
                    </select>
                    <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#7E7C77]"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 9l6 6 6-6"/></svg></span>
                  </div>
                </div>
              </div>
              <div className="mt-5">
                <label htmlFor="message" className="mb-2 block text-[13px] text-[#CFCBC2]">Project details *</label>
                <textarea id="message" rows={5} className={`${input} min-h-[140px] resize-y`} value={form.message} onChange={(e) => set('message', e.target.value)} placeholder="What are you building? What do you need help with?" />
                {errors.message && <p className="mt-2 text-[12px] text-[#E7A08A]">{errors.message}</p>}
                {referenceNote && <p className="mt-3 text-[12px] text-[#8F8D88]">Reference: <span className="text-[#CFCBC2]">{referenceNote}</span></p>}
              </div>

              <div className="mt-7 flex flex-col gap-5 border-t border-[#232220] pt-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <button type="submit" className="group inline-flex items-center justify-center gap-2.5 bg-[#F3F1EC] px-6 py-3.5 text-[14px] font-semibold text-[#0A0A0A] transition-colors hover:bg-[#FF6A2B]">
                    <Mail className="h-4 w-4" strokeWidth={1.7} />
                    <span>Send via Email</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.7} />
                  </button>
                  <button type="button" onClick={sendWhatsApp} className="group inline-flex items-center justify-center gap-2.5 border border-[#2E3A32] bg-[#101814] px-6 py-3.5 text-[14px] font-semibold text-[#F3F1EC] transition-all duration-300 hover:border-[#25D366]/60 hover:bg-[#14221B] hover:text-[#25D366]">
                    <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                    <span>Send via WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.7} />
                  </button>
                </div>
                <p className="max-w-[52ch] text-[12px] leading-[1.7] text-[#7E7C77]">
                  Your email app opens a ready-to-send draft to {SITE_CONFIG.contact.email}, or WhatsApp opens directly with your project brief.
                </p>
              </div>

              {prepared && (
                <motion.div initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: EASE }} className="mt-7 border border-[#2A2927] bg-[#0C0C0B] p-5">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="text-[14px] font-medium text-[#F3F1EC]">Project brief ready</p>
                      <p className="mt-1 text-[13px] leading-[1.7] text-[#8F8D88]">Send it from the window that opened, or copy / download a backup below.</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button type="button" onClick={copy} className="inline-flex items-center gap-2 border border-[#3A3835] px-3.5 py-2.5 text-[12px] text-[#F3F1EC] transition-colors hover:bg-[#181817]">{copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}{copied ? 'Copied' : 'Copy'}</button>
                      <button type="button" onClick={download} className="inline-flex items-center gap-2 border border-[#3A3835] px-3.5 py-2.5 text-[12px] text-[#F3F1EC] transition-colors hover:bg-[#181817]"><Download className="h-3.5 w-3.5" />Download</button>
                    </div>
                  </div>
                  <pre className="mt-4 max-h-48 overflow-auto whitespace-pre-wrap border-t border-[#232220] pt-4 font-sans text-[12px] leading-[1.7] text-[#B9B5AD]">{brief(prepared)}</pre>
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
