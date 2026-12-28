import { motion, useReducedMotion } from 'framer-motion';
import { WHY_POINTS } from '../data/portfolio';
import { EASE, MaskText, Reveal } from './Motion';

export function WhyWorkWithMe() {
  const reduce = useReducedMotion();
  return (
    <section id="why" aria-labelledby="why-heading" className="bg-[#070707] py-24 md:py-32">
      <div className="mx-auto max-w-[1480px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <Reveal y={18}>
                <p className="font-mono text-[11px] tracking-[0.2em] text-[#FF6A2B] uppercase">[ 04 / Why work with me ]</p>
              </Reveal>
              <h2 id="why-heading" className="mt-5 text-balance text-[clamp(2rem,4vw,3.4rem)] font-medium leading-[1.05] tracking-[-0.035em] text-[#F3F1EC]">
                <MaskText delay={0.05}>More than a website.</MaskText>
                <MaskText delay={0.13} innerClassName="font-serif italic font-normal text-[#CFCBC2]">A solution that fits.</MaskText>
              </h2>
              <Reveal y={20} delay={0.18}>
                <p className="mt-6 max-w-[34ch] text-[15px] leading-[1.8] text-[#A8A5A0]">
                  I focus on building digital work that looks good, works well, and actually helps your business.
                </p>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 gap-x-10 gap-y-0 sm:grid-cols-2">
              {WHY_POINTS.map((point, i) => (
                <motion.div
                  key={point.title}
                  initial={reduce ? false : { opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.65, delay: (i % 2) * 0.08 + Math.floor(i / 2) * 0.05, ease: EASE }}
                  whileHover={reduce ? {} : { y: -4 }}
                  className="group relative py-8"
                >
                  <span aria-hidden="true" className="absolute left-0 top-0 h-px w-full bg-[#232220]" />
                  <motion.span
                    aria-hidden="true"
                    initial={reduce ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, delay: i * 0.07, ease: EASE }}
                    className="absolute left-0 top-0 h-px w-full origin-left bg-[#FF6A2B]/60"
                  />
                  <div className="flex items-start gap-4 transition-transform duration-300">
                    <span className="mt-0.5 font-mono text-[11px] tracking-[0.1em] text-[#FF6A2B]">0{i + 1}</span>
                    <div>
                      <h3 className="text-[17px] font-medium tracking-[-0.01em] text-[#F3F1EC] transition-colors group-hover:text-[#FF8A57]">{point.title}</h3>
                      <p className="mt-2 text-[14px] leading-[1.75] text-[#A8A5A0]">{point.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
