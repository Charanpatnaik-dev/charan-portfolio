import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl } from '../config/site';
import { EASE, MaskText, Reveal } from './Motion';
import { ResilientImage } from './ResilientImage';

export function About() {
  const reduce = useReducedMotion();
  const frameRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ['start end', 'end start'] });
  const rawY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);
  const imgY = useSpring(rawY, { stiffness: 100, damping: 26, mass: 0.4 });

  const hasPortrait = Boolean(SITE_CONFIG.media.aboutPortrait);
  const wa = getWhatsAppUrl();
  const linkedin = SITE_CONFIG.socials.find((s) => s.key === 'linkedin')?.url || '';

  return (
    <section id="about" aria-labelledby="about-heading" className="bg-[#070707] py-24 md:py-32">
      <div className="mx-auto max-w-[1480px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, ease: EASE }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#FF6A2B] uppercase">[ 06 / About ]</p>
            <h2 id="about-heading" className="mt-5 text-balance text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.035em] text-[#F3F1EC]">
              <MaskText delay={0.05}>The person behind</MaskText>
              <MaskText delay={0.13} innerClassName="font-serif italic font-normal text-[#CFCBC2]">the work.</MaskText>
            </h2>

            <div ref={frameRef} className="group mt-10 overflow-hidden border border-[#232220] bg-[#111110] transition-colors duration-500 hover:border-[#3A3835]">
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                {hasPortrait ? (
                  <motion.div style={{ y: reduce ? 0 : imgY, scale: 1.12 }} className="absolute inset-0">
                    <ResilientImage src={SITE_CONFIG.media.aboutPortrait} alt="Charan Patnaik" containerClassName="h-full w-full" className="object-cover grayscale transition-all duration-700 group-hover:grayscale-0" />
                  </motion.div>
                ) : (
                  <>
                    <motion.div style={{ y: reduce ? 0 : imgY, scale: 1.12 }} className="absolute inset-0">
                      <ResilientImage src={SITE_CONFIG.media.aboutWorkspace} alt="Workspace with notebook and laptop" containerClassName="h-full w-full" className="object-cover opacity-70 transition-all duration-700 group-hover:scale-105 group-hover:opacity-85" />
                    </motion.div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070707] via-[#070707]/30 to-[#070707]/10" />
                    <div className="absolute inset-0 flex flex-col justify-end p-7 md:p-8">
                      <p className="font-mono text-[10px] tracking-[0.2em] text-[#FF6A2B] uppercase">Charan Patnaik</p>
                      <p className="mt-3 max-w-[280px] font-serif text-[2rem] italic leading-[1.1] text-[#F3F1EC]">Building with care, clarity, and purpose.</p>
                      <p className="mt-4 font-mono text-[11px] leading-[1.7] tracking-[0.08em] text-[#A8A5A0] uppercase">India · Remote worldwide</p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
            className="lg:col-span-7 lg:pt-16"
          >
            <div className="space-y-6 text-[16px] leading-[1.9] text-[#B9B5AD] md:text-[17px]">
              <Reveal y={22}>
                <p className="text-[1.35rem] leading-[1.7] text-[#F3F1EC] md:text-[1.7rem] md:leading-[1.6] tracking-[-0.01em]">
                  I&apos;m Charan Patnaik, an independent freelance developer who enjoys turning ideas into
                  <span className="font-serif italic text-[#D8D5CE]"> useful, beautiful </span>
                  digital experiences.
                </p>
              </Reveal>
              <Reveal y={20} delay={0.06}>
                <p>
                  I work with businesses and individuals who need more than just a template - they need a website or web solution that feels right for their brand, works smoothly, and actually helps them grow.
                </p>
              </Reveal>
              <Reveal y={20} delay={0.1}>
                <p>
                  My work sits at the intersection of design and development: clean interfaces, thoughtful structure, and practical functionality. Whether it&apos;s a business website, a booking experience, or a small automation that saves time, I care about building things that feel considered and work reliably.
                </p>
              </Reveal>
              <Reveal y={20} delay={0.14}>
                <p>
                  I believe good digital work doesn&apos;t need to be complicated - it needs to be clear, honest, and built with intent.
                </p>
              </Reveal>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[#232220] pt-10 sm:grid-cols-3">
              {[
                { title: 'What I do', items: ['Business websites', 'Web applications', 'Automation & integrations'] },
                { title: 'How I work', items: ['Design-led approach', 'Clear communication', 'Detail-focused build'] },
                { title: 'Tools', items: ['React / TypeScript', 'Tailwind CSS', 'Python / APIs'] },
              ].map((col, ci) => (
                <Reveal key={col.title} y={20} delay={0.08 * ci}>
                  <p className="font-mono text-[10px] tracking-[0.16em] text-[#7E7C77] uppercase">{col.title}</p>
                  <ul className="mt-4 space-y-2.5 text-[14px] text-[#D8D5CE]">
                    {col.items.map((item) => (
                      <li key={item} className="transition-colors hover:text-[#FF6A2B]">{item}</li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>

            <Reveal y={20} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-[#232220] pt-8">
              <a href="https://github.com/Charanpatnaik-dev" target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 text-[14px] text-[#F3F1EC] transition-colors hover:text-[#FF6A2B]">
                <Github className="h-4 w-4" strokeWidth={1.5} />
                <span>See my work on GitHub</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.5} />
              </a>
              {linkedin && (
                <a href={linkedin} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 text-[14px] text-[#F3F1EC] transition-colors hover:text-[#FF6A2B]">
                  <Linkedin className="h-4 w-4" strokeWidth={1.5} />
                  <span>Connect on LinkedIn</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.5} />
                </a>
              )}
              {wa && (
                <a href={wa} target="_blank" rel="noreferrer" className="editorial-link text-[14px] text-[#A8A5A0] transition-colors hover:text-[#FF6A2B]">
                  WhatsApp: {SITE_CONFIG.contact.whatsappDisplay}
                </a>
              )}
            </Reveal>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
