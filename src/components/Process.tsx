import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { PROCESS_STEPS } from '../data/portfolio';
import { EASE, MaskText, Reveal } from './Motion';

export function Process() {
  const reduce = useReducedMotion();
  const gridRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: gridRef, offset: ['start 82%', 'end 62%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 26, mass: 0.4 });

  return (
    <section id="process" aria-labelledby="process-heading" className="border-y border-[#232220] bg-[#0D0D0C] py-24 md:py-32">
      <div className="mx-auto max-w-[1480px] px-6 md:px-10 lg:px-14">
        <div className="flex flex-col gap-6 border-b border-[#232220] pb-12 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal y={18}>
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#FF6A2B] uppercase">[ 05 / Process ]</p>
            </Reveal>
            <h2 id="process-heading" className="mt-5 text-balance text-[clamp(2rem,4.2vw,3.6rem)] font-medium leading-[1.05] tracking-[-0.035em] text-[#F3F1EC]">
              <MaskText delay={0.05}>A clear path from</MaskText>
              <MaskText delay={0.13} innerClassName="font-serif italic font-normal text-[#CFCBC2]">idea to launch.</MaskText>
            </h2>
          </div>
          <Reveal y={20} delay={0.18}>
            <p className="max-w-[42ch] text-[14px] leading-[1.75] text-[#A8A5A0]">A simple process that keeps things clear, collaborative, and moving forward.</p>
          </Reveal>
        </div>

        <div ref={gridRef} className="relative mt-0 grid grid-cols-1 md:grid-cols-5">
          {/* Desktop scroll-linked horizontal progress line */}
          <div aria-hidden="true" className="absolute left-0 top-[66px] hidden h-px w-full bg-[#232220] md:block">
            <motion.div
              className="h-full w-full origin-left bg-[#FF6A2B]"
              style={{ scaleX: reduce ? 1 : progress }}
            />
          </div>

          {/* Mobile scroll-linked vertical progress line */}
          <div aria-hidden="true" className="absolute bottom-10 left-[17px] top-10 w-px bg-[#232220] md:hidden">
            <motion.div
              className="h-full w-full origin-top bg-[#FF6A2B]"
              style={{ scaleY: reduce ? 1 : progress }}
            />
          </div>

          {PROCESS_STEPS.map((step, i) => (
            <motion.div
              key={step.number}
              initial={reduce ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.65, delay: i * 0.1, ease: EASE }}
              className="group relative border-b border-[#232220] py-10 last:border-b-0 md:border-b-0 md:py-12 md:pr-8"
            >
              <div className="relative z-10 flex items-center gap-4 md:block">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#3A3835] bg-[#0D0D0C] font-mono text-[10px] tracking-[0.1em] text-[#FF6A2B] transition-all duration-500 group-hover:border-[#FF6A2B] group-hover:bg-[#FF6A2B] group-hover:text-[#070707]">
                  {step.number}
                </div>
                <div className="md:mt-8">
                  <h3 className="text-[1.3rem] font-medium tracking-[-0.01em] text-[#F3F1EC]">{step.title}</h3>
                  <p className="mt-3 max-w-[28ch] text-[14px] leading-[1.75] text-[#A8A5A0]">{step.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
