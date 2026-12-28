import { useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Globe, Layers, MousePointer2 } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { EASE, MaskText } from './Motion';
import { ResilientImage } from './ResilientImage';
import ironvaultClassImg from '../assets/images/ironvault_class.jpg';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
  onOpenProject: (project: ProjectItem) => void;
  introStarted: boolean;
}

const heroProject = PROJECTS[0];
const SPRING = { stiffness: 160, damping: 20, mass: 0.5 };

export function Hero({ onNavigate, onOpenProject, introStarted }: HeroProps) {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [hovered, setHovered] = useState(false);

  // Scroll parallax
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const copyScrollY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const visualScrollY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const scrollFade = useTransform(scrollYProgress, [0, 0.85], [1, 0.3]);

  // Pointer-driven 3D tilt + depth parallax
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), SPRING);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), SPRING);

  const badgeLeftX = useSpring(useTransform(mx, [-0.5, 0.5], [-22, 22]), SPRING);
  const badgeLeftY = useSpring(useTransform(my, [-0.5, 0.5], [-18, 18]), SPRING);
  const badgeRightX = useSpring(useTransform(mx, [-0.5, 0.5], [26, -26]), SPRING);
  const badgeRightY = useSpring(useTransform(my, [-0.5, 0.5], [20, -20]), SPRING);

  const imgX = useSpring(useTransform(mx, [-0.5, 0.5], [14, -14]), SPRING);
  const imgY = useSpring(useTransform(my, [-0.5, 0.5], [14, -14]), SPRING);

  // Cursor spotlight
  const spotX = useMotionValue(240);
  const spotY = useMotionValue(240);
  const spotlight = useMotionTemplate`radial-gradient(480px circle at ${spotX}px ${spotY}px, rgba(255, 106, 43, 0.17), transparent 70%)`;

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    mx.set(px / rect.width - 0.5);
    my.set(py / rect.height - 0.5);
    spotX.set(px);
    spotY.set(py);
  };

  const handlePointerLeave = () => {
    setHovered(false);
    mx.set(0);
    my.set(0);
  };

  const riseProps = (delay: number, y = 24) =>
    reduce
      ? { initial: false as const, animate: { opacity: 1, y: 0 } }
      : {
          initial: { opacity: 0, y },
          animate: introStarted ? { opacity: 1, y: 0 } : { opacity: 0, y },
          transition: { duration: 0.85, delay, ease: EASE },
        };

  const ctas = (
    <div className="flex flex-wrap items-center gap-3">
      {heroProject.liveUrl && (
        <a
          href={heroProject.liveUrl}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-2 bg-[#F3F1EC] px-4 py-2.5 text-[12px] font-semibold text-[#0A0A0A] shadow-lg transition-colors hover:bg-[#FF6A2B]"
        >
          <Globe className="h-3.5 w-3.5" strokeWidth={1.8} />
          <span>Open Live Site</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      )}
      <button
        type="button"
        onClick={() => onOpenProject(heroProject)}
        className="group inline-flex items-center gap-2 border border-white/20 bg-[#111110]/80 px-4 py-2.5 text-[12px] font-medium text-[#F3F1EC] backdrop-blur-md transition-colors hover:border-[#FF6A2B] hover:text-[#FF6A2B]"
      >
        <Layers className="h-3.5 w-3.5" strokeWidth={1.6} />
        <span>Case Study</span>
      </button>
    </div>
  );

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-label="Introduction"
      className="relative overflow-hidden bg-[#070707] pt-24 md:pt-28"
    >
      {/* Ambient glow */}
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 right-[-10%] h-[520px] w-[520px] rounded-full bg-[#FF6A2B]/[0.07] blur-[120px]" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-[10%] h-[260px] w-[360px] rounded-full bg-[#FF6A2B]/[0.04] blur-[100px]" />

      <div className="mx-auto max-w-[1480px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left: headline + intro copy */}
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
              <button type="button" onClick={() => onNavigate('work')} className="group relative inline-flex items-center gap-3 overflow-hidden bg-[#F3F1EC] px-7 py-4 text-[14px] font-semibold text-[#0A0A0A] transition-colors duration-300 hover:bg-[#FF6A2B] hover:text-[#0A0A0A]">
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

          {/* Right: interactive 3D browser composition */}
          <motion.div style={{ y: reduce ? 0 : visualScrollY }} className="relative lg:col-span-5 lg:pb-8">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 50, scale: 0.96 }}
              animate={introStarted || reduce ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 50, scale: 0.96 }}
              transition={{ duration: 1.05, delay: 0.28, ease: EASE }}
              className="relative mx-auto max-w-[600px] lg:max-w-none"
            >
              <div style={{ perspective: '1400px' }}>
                <motion.div
                  onPointerMove={handlePointerMove}
                  onPointerEnter={(e) => { if (e.pointerType === 'mouse') setHovered(true); }}
                  onPointerLeave={handlePointerLeave}
                  style={{
                    rotateX: reduce ? 0 : rotateX,
                    rotateY: reduce ? 0 : rotateY,
                    transformStyle: 'preserve-3d',
                  }}
                  className="group relative"
                >
                  {/* Top-right interactive hint pill */}
                  <div className="mb-4 flex items-center justify-between px-1" style={{ transform: 'translateZ(25px)' }}>
                    <span className="font-mono text-[10px] tracking-[0.18em] text-[#7E7C77] uppercase">Featured Build / 01</span>
                    <span className={`inline-flex items-center gap-2 border px-2.5 py-1 font-mono text-[9px] tracking-[0.14em] uppercase transition-colors duration-300 ${hovered ? 'border-[#FF6A2B]/50 text-[#FF6A2B]' : 'border-[#2A2927] text-[#8F8D88]'}`}>
                      <MousePointer2 className="h-3 w-3" strokeWidth={1.6} />
                      <span className="hidden sm:inline">{hovered ? 'Interactive preview' : 'Hover to explore'}</span>
                      <span className="sm:hidden">Tap to open</span>
                    </span>
                  </div>

                  {/* Browser window */}
                  <div
                    className={`relative overflow-hidden border bg-[#121211] transition-all duration-500 ${
                      hovered
                        ? 'border-[#FF6A2B]/50 shadow-[0_40px_120px_rgba(255,106,43,0.12),0_30px_90px_rgba(0,0,0,0.65)]'
                        : 'border-[#2A2927] shadow-[0_30px_100px_rgba(0,0,0,0.55)]'
                    }`}
                  >
                    <div className="relative z-20 flex items-center justify-between border-b border-[#2A2927] bg-[#121211] px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        <span className={`h-2.5 w-2.5 rounded-full transition-colors duration-300 ${hovered ? 'bg-[#FF6A2B]' : 'bg-[#3A3835]'}`} />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#3A3835]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#3A3835]" />
                      </div>
                      <div className="mx-4 flex max-w-[280px] flex-1 items-center justify-center gap-2 truncate border border-[#232220] bg-[#0C0C0B] px-3 py-1.5 text-center font-mono text-[10px] tracking-[0.04em] text-[#8F8D88]">
                        <span className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${hovered ? 'bg-[#4ADE80]' : 'bg-[#3A3835]'}`} />
                        <span className="truncate">charanpatnaik-dev.github.io/ironvault-gym</span>
                      </div>
                      <span className="font-mono text-[9px] tracking-[0.14em] text-[#7E7C77] uppercase">01</span>
                    </div>

                    <div className="relative aspect-[4/5] overflow-hidden bg-[#0A0A0A] sm:aspect-[5/6] lg:aspect-[4/5]">
                      <motion.div style={{ x: reduce ? 0 : imgX, y: reduce ? 0 : imgY }} className="absolute -inset-5">
                        <ResilientImage
                          src={heroProject.image}
                          alt={heroProject.imageAlt}
                          fallbackLabel="IRONVAULT"
                          containerClassName="h-full w-full"
                          className={`object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${hovered ? 'scale-[1.05]' : 'scale-100'}`}
                          loading="eager"
                        />
                      </motion.div>
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070707] via-[#070707]/15 to-transparent" />

                      {/* Shine sweep on hover */}
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.09] to-transparent transition-transform duration-1000 ease-out ${
                          hovered ? 'translate-x-[320%]' : '-translate-x-[220%]'
                        }`}
                      />

                      {/* Bottom caption + hover CTAs */}
                      <div className="absolute bottom-0 left-0 right-0 z-20 p-5 md:p-6">
                        <p className="font-mono text-[10px] tracking-[0.2em] text-[#FF6A2B] uppercase">Featured project</p>
                        <p className="mt-2 font-serif text-[2rem] italic leading-none text-[#F3F1EC] md:text-[2.6rem]">{heroProject.title}</p>
                        <p className="mt-2 text-[13px] text-[#CFCBC2]">Premium fitness website & booking flow</p>

                        <div className="mt-5 hidden md:block">
                          <motion.div
                            initial={false}
                            animate={reduce ? { opacity: 1, y: 0 } : { opacity: hovered ? 1 : 0, y: hovered ? 0 : 14 }}
                            transition={{ duration: 0.35, ease: EASE }}
                            className={`${hovered ? 'pointer-events-auto' : 'pointer-events-none'}`}
                          >
                            {ctas}
                          </motion.div>
                        </div>
                      </div>

                      {/* Cursor spotlight overlay */}
                      <motion.div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-10"
                        style={{ background: spotlight }}
                        animate={{ opacity: hovered && !reduce ? 1 : 0 }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                  </div>

                  {/* Touch / small screen CTAs (always visible, no hover required) */}
                  <div className="mt-4 md:hidden">{ctas}</div>

                  {/* Floating label — left (3D floating bob + cursor parallax) */}
                  <motion.div
                    style={{ x: reduce ? 0 : badgeLeftX, y: reduce ? 0 : badgeLeftY, transformStyle: 'preserve-3d' }}
                    className="pointer-events-none absolute -left-4 top-20 z-30 hidden md:block lg:-left-8"
                  >
                    <motion.div
                      animate={reduce ? {} : { y: [0, -7, 0] }}
                      transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
                      className={`border bg-[#111110]/90 px-3.5 py-2.5 backdrop-blur-md transition-colors duration-300 ${hovered ? 'border-[#FF6A2B]/50' : 'border-[#2A2927]'}`}
                    >
                      <p className="flex items-center gap-2 font-mono text-[9px] tracking-[0.18em] text-[#8F8D88] uppercase">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]" /> Live Project
                      </p>
                      <p className="mt-1 text-[12px] font-medium text-[#F3F1EC]">{heroProject.title}</p>
                    </motion.div>
                  </motion.div>

                  {/* Floating label — right */}
                  <motion.div
                    style={{ x: reduce ? 0 : badgeRightX, y: reduce ? 0 : badgeRightY, transformStyle: 'preserve-3d' }}
                    className="pointer-events-none absolute -right-3 bottom-40 z-30 hidden md:block lg:-right-6"
                  >
                    <motion.div
                      animate={reduce ? {} : { y: [0, 8, 0] }}
                      transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut', delay: 0.6 }}
                      className={`border bg-[#111110]/90 px-3.5 py-2.5 backdrop-blur-md transition-colors duration-300 ${hovered ? 'border-[#FF6A2B]/50' : 'border-[#2A2927]'}`}
                    >
                      <p className="font-mono text-[9px] tracking-[0.18em] text-[#FF6A2B] uppercase">React + TypeScript</p>
                      <p className="mt-1 text-[12px] text-[#CFCBC2]">Real product build</p>
                    </motion.div>
                  </motion.div>

                  {/* Small secondary preview card */}
                  <motion.button
                    type="button"
                    onClick={() => onOpenProject(heroProject)}
                    style={{ x: reduce ? 0 : badgeLeftX, y: reduce ? 0 : badgeLeftY }}
                    className={`absolute -bottom-8 -left-5 z-30 hidden w-[43%] border bg-[#121211] text-left shadow-[0_24px_60px_rgba(0,0,0,0.55)] transition-all duration-500 lg:block ${
                      hovered ? '-translate-y-2 border-[#FF6A2B]/45' : 'border-[#2A2927] hover:border-[#FF6A2B]/50'
                    }`}
                    aria-label="Open IRONVAULT case study — class booking flow"
                  >
                    <div className="flex items-center justify-between border-b border-[#2A2927] px-3 py-2">
                      <div className="flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#FF6A2B]" />
                        <span className="h-1.5 w-1.5 rounded-full bg-[#3A3835]" />
                        <span className="ml-2 font-mono text-[8px] tracking-[0.12em] text-[#B9B5AD]">CLASS BOOKING</span>
                      </div>
                      <ArrowUpRight className={`h-3 w-3 transition-all duration-300 ${hovered ? 'text-[#FF6A2B] opacity-100' : 'text-[#8F8D88] opacity-60'}`} />
                    </div>
                    <div className="aspect-[4/3] overflow-hidden">
                      <ResilientImage
                        src={ironvaultClassImg}
                        alt="IRONVAULT class booking preview"
                        containerClassName="h-full w-full"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="eager"
                      />
                    </div>
                  </motion.button>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        <div className="mt-16 flex items-center justify-between border-t border-[#232220] py-5 md:mt-14">
          <span className="font-mono text-[10px] tracking-[0.18em] text-[#7E7C77] uppercase">( 01 / 05 ) — Scroll to explore</span>
          <button type="button" onClick={() => onNavigate('work')} aria-label="Scroll to work" className="group inline-flex items-center gap-2 text-[12px] text-[#8F8D88] transition-colors hover:text-[#F3F1EC]">
            <span className="font-mono tracking-[0.12em] uppercase">Scroll</span>
            <motion.span
              animate={reduce ? {} : { y: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
              className="inline-flex"
            >
              <ArrowDownRight className="h-3.5 w-3.5 text-[#FF6A2B]" strokeWidth={1.5} />
            </motion.span>
          </button>
        </div>
      </div>
    </section>
  );
}
