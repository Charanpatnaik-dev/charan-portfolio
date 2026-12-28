import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Plus } from 'lucide-react';
import { SERVICES } from '../data/portfolio';
import { EASE, MaskText, Reveal } from './Motion';

interface Props { onSelectService: (value: string) => void; }

export function Services({ onSelectService }: Props) {
  const [open, setOpen] = useState<string>('01');
  const reduce = useReducedMotion();

  return (
    <section id="services" aria-labelledby="services-heading" className="border-y border-[#232220] bg-[#0D0D0C] py-24 md:py-32">
      <div className="mx-auto max-w-[1480px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Sticky left intro while service list scrolls */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <Reveal y={18}>
                <p className="font-mono text-[11px] tracking-[0.2em] text-[#FF6A2B] uppercase">[ 03 / Services ]</p>
              </Reveal>
              <h2 id="services-heading" className="mt-5 text-balance text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.035em] text-[#F3F1EC]">
                <MaskText delay={0.05}>What I can</MaskText>
                <MaskText delay={0.13} innerClassName="font-serif italic font-normal text-[#CFCBC2]">build for you.</MaskText>
              </h2>
              <Reveal y={20} delay={0.18}>
                <p className="mt-6 max-w-[34ch] text-[15px] leading-[1.8] text-[#A8A5A0]">
                  From a business website to a custom web app or automation - built with clarity, care, and real purpose.
                </p>
              </Reveal>
              <Reveal y={20} delay={0.24} className="mt-10 hidden border-t border-[#232220] pt-6 lg:block">
                <p className="font-mono text-[10px] tracking-[0.16em] text-[#7E7C77] uppercase">How it works</p>
                <p className="mt-3 text-[14px] leading-[1.75] text-[#A8A5A0]">Pick a service, share your idea, and I&apos;ll tell you the clearest way to build it.</p>
              </Reveal>
            </div>
          </div>

          {/* Interactive service accordion */}
          <div className="lg:col-span-8">
            <div className="border-t border-[#232220]">
              {SERVICES.map((s, i) => {
                const isOpen = open === s.number;
                return (
                  <motion.div
                    key={s.number}
                    initial={reduce ? false : { opacity: 0, x: 28 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.65, delay: i * 0.06, ease: EASE }}
                    className="group relative border-b border-[#232220] transition-colors duration-300 hover:bg-[#131311]/70"
                  >
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? '' : s.number)}
                      aria-expanded={isOpen}
                      aria-controls={`service-panel-${s.number}`}
                      className="flex w-full items-start gap-5 px-2 py-7 text-left md:gap-8 md:px-4 md:py-8"
                    >
                      <span className={`pt-1 font-mono text-[11px] tracking-[0.12em] transition-colors duration-300 ${isOpen ? 'text-[#FF6A2B]' : 'text-[#7E7C77] group-hover:text-[#FF6A2B]'}`}>{s.number}</span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-4">
                          <h3 className={`text-[1.35rem] font-medium leading-[1.15] tracking-[-0.02em] transition-all duration-300 md:text-[1.7rem] ${isOpen ? 'text-[#F3F1EC]' : 'text-[#CFCBC2] group-hover:translate-x-1 group-hover:text-[#F3F1EC]'}`}>{s.title}</h3>
                          <span className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center border transition-all duration-300 ${isOpen ? 'rotate-45 border-[#FF6A2B] text-[#FF6A2B]' : 'border-[#3A3835] text-[#8F8D88] group-hover:border-[#8F8D88]'}`}>
                            <Plus className="h-4 w-4" strokeWidth={1.5} />
                          </span>
                        </div>
                        <p className="mt-3 max-w-[620px] text-[14px] leading-[1.75] text-[#A8A5A0] md:text-[15px]">{s.description}</p>
                      </div>
                    </button>

                    <motion.div
                      id={`service-panel-${s.number}`}
                      initial={false}
                      animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                      transition={{ duration: reduce ? 0 : 0.38, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="px-2 pb-7 pl-[3.25rem] md:px-4 md:pb-8 md:pl-[4.5rem]">
                        <p className="max-w-[620px] text-[14px] leading-[1.8] text-[#8F8D88]">{s.detail}</p>
                        <button
                          type="button"
                          onClick={() => onSelectService(s.projectTypeValue)}
                          className="group/cta mt-5 inline-flex items-center gap-2 text-[13px] font-medium text-[#F3F1EC] transition-colors hover:text-[#FF6A2B]"
                        >
                          <span>Discuss this service</span>
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5" strokeWidth={1.5} />
                        </button>
                      </div>
                    </motion.div>

                    {/* Hover accent line */}
                    <span aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-[#FF6A2B] transition-transform duration-500 ease-out group-hover:scale-x-100" />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
