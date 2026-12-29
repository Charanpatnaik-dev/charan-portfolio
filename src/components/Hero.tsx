import { useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { EASE, MaskText } from './Motion';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
  introStarted: boolean;
}

const SPRING = { stiffness: 140, damping: 18, mass: 0.55 };

function HeroObject({ reduce }: { reduce: boolean }) {
  const [hovered, setHovered] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [18, -18]), SPRING);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-24, 24]), SPRING);
  const liftX = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 20 });
  const liftY = useSpring(useTransform(my, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 20 });
  const coreX = useTransform(liftX, (v) => v * 0.4);
  const coreY = useTransform(liftY, (v) => v * 0.4);
  const glowX = useSpring(useTransform(mx, [-0.5, 0.5], [30, 70]), { stiffness: 120, damping: 20 });
  const glowY = useSpring(useTransform(my, [-0.5, 0.5], [30, 70]), { stiffness: 120, damping: 20 });
  const glowBg = useTransform([glowX, glowY], ([x, y]) => `radial-gradient(280px circle at ${x}% ${y}%, rgba(255,106,43,0.28), rgba(255,106,43,0.06) 35%, transparent 70%)`);

  const handleMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const handleLeave = () => {
    setHovered(false);
    mx.set(0);
    my.set(0);
  };

  return (
    <div
      onPointerMove={handleMove}
      onPointerEnter={(e) => { if (e.pointerType === 'mouse') setHovered(true); }}
      onPointerLeave={handleLeave}
      className="relative mx-auto aspect-square w-full max-w-[560px] select-none"
      style={{ perspective: '1200px' }}
      aria-hidden="true"
    >
      {/* Ambient glows */}
      <motion.div className="pointer-events-none absolute inset-[8%] rounded-full blur-3xl" style={{ background: glowBg, opacity: hovered ? 1 : 0.7 }} />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[68%] w-[68%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF6A2B]/[0.07] blur-[70px]" />

      {/* Floor shadow */}
      <motion.div
        style={{ x: liftX, scaleX: hovered ? 1.05 : 1 }}
        className="pointer-events-none absolute bottom-[8%] left-1/2 h-[18%] w-[58%] -translate-x-1/2 rounded-[100%] bg-black/60 blur-2xl"
      />

      <motion.div
        style={{ rotateX: reduce ? 0 : rotateX, rotateY: reduce ? 0 : rotateY, transformStyle: 'preserve-3d' }}
        className="absolute inset-0"
      >
        {/* Outer halo ring */}
        <motion.div
          style={{ transform: 'translateZ(-40px)', x: liftX, y: liftY }}
          className={`absolute inset-[7%] rounded-full border transition-colors duration-500 ${hovered ? 'border-[#FF6A2B]/35' : 'border-[#2A2927]'}`}
        />
        <motion.div
          style={{ transform: 'translateZ(-10px) rotateX(72deg)' }}
          className="absolute left-1/2 top-1/2 h-[86%] w-[86%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#FF6A2B]/20"
        />
        <motion.div
          style={{ transform: 'translateZ(20px) rotateY(72deg)' }}
          className="absolute left-1/2 top-1/2 h-[72%] w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#F3F1EC]/[0.08]"
        />

        {/* Orbiting dots ring */}
        <motion.div
          style={{ transform: 'translateZ(30px)' }}
          animate={reduce ? {} : { rotate: 360 }}
          transition={{ repeat: Infinity, duration: 28, ease: 'linear' }}
          className="absolute inset-[14%] rounded-full"
        >
          {[
            { cls: 'left-1/2 top-0 -translate-x-1/2 bg-[#FF6A2B]/80 shadow-[0_0_10px_rgba(255,106,43,0.8)] h-1.5 w-1.5' },
            { cls: 'right-[14%] top-[14%] bg-[#F3F1EC]/35 h-1 w-1' },
            { cls: 'right-0 top-1/2 -translate-y-1/2 bg-[#FF6A2B]/55 h-1.5 w-1.5' },
            { cls: 'bottom-[14%] right-[14%] bg-[#F3F1EC]/25 h-1 w-1' },
            { cls: 'bottom-0 left-1/2 -translate-x-1/2 bg-[#F3F1EC]/35 h-1.5 w-1.5' },
            { cls: 'bottom-[14%] left-[14%] bg-[#FF6A2B]/40 h-1 w-1' },
            { cls: 'left-0 top-1/2 -translate-y-1/2 bg-[#F3F1EC]/30 h-1.5 w-1.5' },
            { cls: 'left-[14%] top-[14%] bg-[#FF6A2B]/45 h-1 w-1' },
          ].map((dot, i) => (
            <span key={i} className={`absolute rounded-full ${dot.cls}`} />
          ))}
        </motion.div>

        {/* Core monolith */}
        <motion.div
          style={{ transform: 'translateZ(70px)', x: coreX, y: coreY }}
          className="absolute left-1/2 top-1/2 h-[46%] w-[46%] -translate-x-1/2 -translate-y-1/2"
        >
          <motion.div
            animate={reduce ? {} : { y: [0, -10, 0], rotateZ: [0, 2, 0, -2, 0] }}
            transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut' }}
            className="relative h-full w-full"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Glass plate */}
            <div className={`absolute inset-0 rounded-[28px] border bg-gradient-to-br from-[#1A1918]/90 via-[#0F0F0E]/95 to-[#0A0A0A] backdrop-blur-sm transition-all duration-500 ${hovered ? 'border-[#FF6A2B]/50 shadow-[0_20px_80px_rgba(255,106,43,0.18),inset_0_1px_0_rgba(255,255,255,0.12)]' : 'border-[#3A3835] shadow-[0_20px_80px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.08)]'}`}>
              {/* inner grid */}
              <div className="absolute inset-4 rounded-[20px] border border-white/[0.05] overflow-hidden">
                <div className="absolute inset-0 opacity-[0.18]" style={{ backgroundImage: 'linear-gradient(rgba(243,241,236,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(243,241,236,0.18) 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
                <div className="absolute inset-0 bg-gradient-to-br from-[#FF6A2B]/[0.12] via-transparent to-transparent" />
                {/* Signal bars / abstract UI */}
                <div className="absolute bottom-6 left-6 right-6 flex items-end gap-2">
                  {[28, 44, 36, 62, 48, 74, 56].map((h, i) => (
                    <motion.div
                      key={i}
                      className="flex-1 rounded-t-[2px] bg-gradient-to-t from-[#FF6A2B]/60 to-[#FF6A2B]/10"
                      style={{ height: `${h}%` }}
                      animate={reduce ? {} : { opacity: [0.35, 0.9, 0.35], scaleY: [0.85, 1, 0.85] }}
                      transition={{ repeat: Infinity, duration: 2.4, delay: i * 0.12, ease: 'easeInOut' }}
                    />
                  ))}
                </div>
                <div className="absolute left-6 top-6">
                  <p className="font-mono text-[9px] tracking-[0.22em] text-[#FF6A2B]/80 uppercase">Build</p>
                  <p className="mt-2 font-serif text-[1.7rem] italic leading-none text-[#F3F1EC]/90">Digital</p>
                  <p className="mt-1 text-[11px] tracking-[0.08em] text-[#A8A5A0]">crafted with intent</p>
                </div>
                <motion.div
                  className="absolute right-5 top-5 h-10 w-10 rounded-full border border-[#FF6A2B]/30"
                  animate={reduce ? {} : { rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 10, ease: 'linear' }}
                >
                  <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF6A2B]" />
                </motion.div>
              </div>
              {/* edge highlight */}
              <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#FF6A2B]/50 to-transparent" />
              <div className="pointer-events-none absolute inset-y-8 left-0 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent" />
            </div>

            {/* Floating accent chip */}
            <motion.div
              style={{ transform: 'translateZ(55px)' }}
              animate={reduce ? {} : { y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut', delay: 0.4 }}
              className="absolute -right-4 top-10 border border-[#FF6A2B]/40 bg-[#111110]/90 px-3 py-2 backdrop-blur-md"
            >
              <p className="font-mono text-[9px] tracking-[0.16em] text-[#FF6A2B] uppercase">Premium UI</p>
            </motion.div>

            {/* Floating accent chip 2 */}
            <motion.div
              style={{ transform: 'translateZ(40px)' }}
              animate={reduce ? {} : { y: [0, 7, 0] }}
              transition={{ repeat: Infinity, duration: 5.5, ease: 'easeInOut', delay: 0.9 }}
              className="absolute -left-5 bottom-10 border border-[#2A2927] bg-[#111110]/90 px-3 py-2 backdrop-blur-md"
            >
              <p className="font-mono text-[9px] tracking-[0.16em] text-[#A8A5A0] uppercase">React / TypeScript</p>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Outer orbit ring spinning */}
        <motion.div
          style={{ transform: 'translateZ(10px) rotateX(74deg)' }}
          animate={reduce ? {} : { rotateZ: 360 }}
          transition={{ repeat: Infinity, duration: 36, ease: 'linear' }}
          className="absolute left-1/2 top-1/2 h-[92%] w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#F3F1EC]/[0.07]"
        />

        {/* Corner markers */}
        <div className="absolute left-[10%] top-[10%] h-5 w-5 border-l border-t border-[#FF6A2B]/40" style={{ transform: 'translateZ(50px)' }} />
        <div className="absolute right-[10%] top-[10%] h-5 w-5 border-r border-t border-[#FF6A2B]/40" style={{ transform: 'translateZ(50px)' }} />
        <div className="absolute bottom-[10%] left-[10%] h-5 w-5 border-b border-l border-[#FF6A2B]/40" style={{ transform: 'translateZ(50px)' }} />
        <div className="absolute bottom-[10%] right-[10%] h-5 w-5 border-b border-r border-[#FF6A2B]/40" style={{ transform: 'translateZ(50px)' }} />
      </motion.div>

      {/* Caption */}
      <div className="pointer-events-none absolute bottom-2 left-0 right-0 flex items-center justify-between px-2 font-mono text-[9px] tracking-[0.16em] text-[#6E6C68] uppercase">
        <span className="inline-flex items-center gap-2"><span className={`h-1.5 w-1.5 rounded-full transition-colors ${hovered ? 'bg-[#FF6A2B]' : 'bg-[#3A3835]'}`} />Interactive object</span>
        <span>{hovered ? 'Tracking cursor' : 'Hover to interact'}</span>
      </div>
    </div>
  );
}

export function Hero({ onNavigate, introStarted }: HeroProps) {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const copyScrollY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const visualScrollY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const scrollFade = useTransform(scrollYProgress, [0, 0.85], [1, 0.3]);

  const riseProps = (delay: number, y = 24) =>
    reduce
      ? { initial: false as const, animate: { opacity: 1, y: 0 } }
      : {
          initial: { opacity: 0, y },
          animate: introStarted ? { opacity: 1, y: 0 } : { opacity: 0, y },
          transition: { duration: 0.85, delay, ease: EASE },
        };

  return (
    <section id="home" ref={sectionRef} aria-label="Introduction" className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-[#070707] pt-24 md:pt-28">
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 right-[-10%] h-[520px] w-[520px] rounded-full bg-[#FF6A2B]/[0.07] blur-[120px]" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-[10%] h-[260px] w-[360px] rounded-full bg-[#FF6A2B]/[0.04] blur-[100px]" />

      <div className="mx-auto w-full max-w-[1480px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <motion.div style={{ y: reduce ? 0 : copyScrollY, opacity: reduce ? 1 : scrollFade }} className="pb-4 lg:col-span-7 lg:pb-12">
            <motion.div {...riseProps(0.02)} className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[12px] tracking-[0.08em] text-[#8F8D88]">
              <span className="inline-flex items-center gap-2 text-[#CFCBC2]">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#FF6A2B] shadow-[0_0_0_4px_rgba(255,106,43,0.12)]" />
                {SITE_CONFIG.availability.label}
              </span>
              <span aria-hidden="true" className="text-[#3A3835]">/</span>
              <span>Freelance Web Developer</span>
              <span aria-hidden="true" className="text-[#3A3835]">/</span>
              <span>India, Remote</span>
            </motion.div>

            <motion.p {...riseProps(0.08)} className="mt-8 font-mono text-[11px] tracking-[0.22em] text-[#FF6A2B] uppercase">
              [ Independent Developer / Digital Solutions ]
            </motion.p>

            <h1 className="mt-5 max-w-[980px] text-balance text-[clamp(2.8rem,6.2vw,5.8rem)] font-medium leading-[0.98] tracking-[-0.04em] text-[#F3F1EC]">
              <MaskText animateOn={introStarted} delay={0.1}>Digital experiences</MaskText>
              <MaskText animateOn={introStarted} delay={0.18} innerClassName="font-serif italic font-normal text-[#D8D3C9]">
                that help businesses
              </MaskText>
              <MaskText animateOn={introStarted} delay={0.26}>
                grow<span className="text-[#FF6A2B]">.</span>
              </MaskText>
            </h1>

            <motion.p {...riseProps(0.36)} className="mt-8 max-w-[600px] text-[16px] leading-[1.85] text-[#B9B5AD] md:text-[18px]">
              I design and develop thoughtful websites, web applications and
              practical digital solutions that help businesses build their
              presence and work smarter.
            </motion.p>

            <motion.div {...riseProps(0.44)} className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
              <button type="button" onClick={() => onNavigate('work')} className="group relative inline-flex items-center gap-3 overflow-hidden bg-[#F3F1EC] px-7 py-4 text-[14px] font-semibold text-[#0A0A0A] transition-colors duration-300 hover:bg-[#FF6A2B]">
                <span>Explore My Work</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.8} />
              </button>
              <button type="button" onClick={() => onNavigate('contact')} className="group inline-flex items-center gap-2 border-b border-[#5A5854] pb-1 text-[14px] font-medium text-[#F3F1EC] transition-colors hover:border-[#FF6A2B] hover:text-[#FF6A2B]">
                <span>Let&apos;s Work Together</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" strokeWidth={1.5} />
              </button>
            </motion.div>

            <motion.div {...riseProps(0.52)} className="mt-14 grid grid-cols-2 gap-x-8 gap-y-7 border-t border-[#232220] pt-7 sm:grid-cols-4">
              {[
                { k: 'Focus', v: 'Websites & Web Apps' },
                { k: 'Approach', v: 'Design-led, built right' },
                { k: 'For', v: 'Businesses & brands' },
                { k: 'Based in', v: 'India / Remote' },
              ].map((item) => (
                <div key={item.k}>
                  <p className="font-mono text-[10px] tracking-[0.16em] text-[#7E7C77] uppercase">{item.k}</p>
                  <p className="mt-2 text-[14px] leading-[1.55] text-[#D8D5CE]">{item.v}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div style={{ y: reduce ? 0 : visualScrollY }} className="relative lg:col-span-5 lg:pb-8">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 50, scale: 0.96 }}
              animate={introStarted || reduce ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 50, scale: 0.96 }}
              transition={{ duration: 1.05, delay: 0.28, ease: EASE }}
              className="relative"
            >
              <HeroObject reduce={!!reduce} />
            </motion.div>
          </motion.div>
        </div>

        <div className="mt-16 flex items-center justify-between border-t border-[#232220] py-5 md:mt-14">
          <span className="font-mono text-[10px] tracking-[0.18em] text-[#7E7C77] uppercase">( 01 / 05 ) - Scroll to explore</span>
          <button type="button" onClick={() => onNavigate('work')} aria-label="Scroll to work" className="group inline-flex items-center gap-2 text-[12px] text-[#8F8D88] transition-colors hover:text-[#F3F1EC]">
            <span className="font-mono tracking-[0.12em] uppercase">Scroll</span>
            <motion.span animate={reduce ? {} : { y: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }} className="inline-flex">
              <ArrowDownRight className="h-3.5 w-3.5 text-[#FF6A2B]" strokeWidth={1.5} />
            </motion.span>
          </button>
        </div>
      </div>
    </section>
  );
}