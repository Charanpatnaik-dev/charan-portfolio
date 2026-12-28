import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, Github, Globe } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { EASE, MaskText, Parallax, Reveal } from './Motion';
import { ResilientImage } from './ResilientImage';

interface WorkProps {
  onOpenProject: (project: ProjectItem) => void;
}

type Filter = 'all' | 'websites' | 'webapps' | 'automation';
const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All work' },
  { value: 'websites', label: 'Websites' },
  { value: 'webapps', label: 'Web Apps' },
  { value: 'automation', label: 'Automation' },
];

function FeaturedProject({ project, onOpen }: { project: ProjectItem; onOpen: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const rawY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  const imgY = useSpring(rawY, { stiffness: 110, damping: 26, mass: 0.4 });

  return (
    <motion.article
      ref={ref}
      initial={reduce ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.85, ease: EASE }}
      className="group mt-12 grid grid-cols-1 gap-0 border border-[#232220] bg-[#0D0D0C] transition-colors duration-500 hover:border-[#3A3835] lg:grid-cols-12"
    >
      <button type="button" onClick={onOpen} className="group/btn relative overflow-hidden text-left lg:col-span-7" aria-label={`Open ${project.title} case study`}>
        <div className="aspect-[16/10] overflow-hidden lg:aspect-auto lg:h-full lg:min-h-[560px]">
          <motion.div
            style={{ y: reduce ? 0 : imgY, scale: 1.12 }}
            className="h-full w-full will-change-transform"
          >
            <ResilientImage
              src={project.image}
              alt={project.imageAlt}
              fallbackLabel={project.title}
              containerClassName="h-full w-full"
              className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:scale-[1.04]"
              loading="lazy"
            />
          </motion.div>
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070707]/70 via-transparent to-transparent transition-opacity duration-500" />
        <div className="absolute left-5 top-5 flex items-center gap-3">
          <span className="border border-[#3A3835] bg-[#070707]/75 px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] text-[#F3F1EC] backdrop-blur-sm uppercase">{project.status}</span>
        </div>
        <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] tracking-[0.18em] text-[#FF8A57] uppercase">Featured / Actual repository project</p>
            <p className="mt-2 font-serif text-[2.4rem] italic leading-none text-[#F3F1EC] md:text-[3.2rem]">{project.title}</p>
          </div>
          <span className="hidden h-12 w-12 shrink-0 items-center justify-center border border-[#FF6A2B]/50 bg-[#070707]/70 text-[#FF6A2B] backdrop-blur-sm transition-all duration-500 group-hover/btn:bg-[#FF6A2B] group-hover/btn:text-[#070707] sm:flex">
            <ArrowUpRight className="h-5 w-5" strokeWidth={1.6} />
          </span>
        </div>
      </button>

      <div className="flex flex-col justify-between border-t border-[#232220] p-7 md:p-9 lg:col-span-5 lg:border-l lg:border-t-0">
        <div>
          <Reveal y={16} delay={0.1}>
            <div className="flex items-center gap-3 text-[12px] text-[#8F8D88]">
              <span className="font-mono text-[#FF6A2B]">{project.number}</span>
              <span aria-hidden="true" className="h-px w-6 bg-[#3A3835]" />
              <span>{project.category}</span>
            </div>
          </Reveal>
          <Reveal y={20} delay={0.16}>
            <h3 className="mt-5 text-[1.6rem] font-medium leading-[1.15] tracking-[-0.02em] text-[#F3F1EC] md:text-[2rem]">{project.shortDescription}</h3>
          </Reveal>
          <Reveal y={20} delay={0.22}>
            <p className="mt-5 text-[14px] leading-[1.8] text-[#A8A5A0]">{project.overview}</p>
          </Reveal>
          <motion.div
            initial={reduce ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.05, delayChildren: 0.2 } } }}
            className="mt-7 flex flex-wrap gap-2"
          >
            {project.stack.map((s) => (
              <motion.span
                key={s}
                variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } } }}
                className="border border-[#2A2927] px-2.5 py-1.5 font-mono text-[10px] tracking-[0.04em] text-[#B9B5AD] transition-colors hover:border-[#FF6A2B]/40 hover:text-[#F3F1EC]"
              >
                {s}
              </motion.span>
            ))}
          </motion.div>
        </div>
        <Reveal y={16} delay={0.28} className="mt-9 flex flex-wrap items-center gap-4 border-t border-[#232220] pt-6">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 bg-[#F3F1EC] px-5 py-3 text-[13px] font-semibold text-[#0A0A0A] transition-colors hover:bg-[#FF6A2B]">
              <Globe className="h-4 w-4" strokeWidth={1.6} /><span>View Live Website</span>
            </a>
          )}
          {project.repoUrl && (
            <a href={project.repoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border border-[#3A3835] px-5 py-3 text-[13px] font-medium text-[#F3F1EC] transition-colors hover:border-[#F3F1EC]">
              <Github className="h-4 w-4" strokeWidth={1.6} /><span>GitHub</span>
            </a>
          )}
          <button type="button" onClick={onOpen} className="editorial-link inline-flex items-center gap-2 py-2 text-[13px] font-medium text-[#F3F1EC]">
            <span>Case study</span><ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
        </Reveal>
      </div>
    </motion.article>
  );
}

export function Work({ onOpenProject }: WorkProps) {
  const [filter, setFilter] = useState<Filter>('all');
  const reduce = useReducedMotion();
  const items = useMemo(() => (filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.filterGroup === filter)), [filter]);
  const featured = items[0];
  const rest = items.slice(1);

  return (
    <section id="work" aria-labelledby="work-heading" className="bg-[#070707] py-24 md:py-32">
      <div className="mx-auto max-w-[1480px] px-6 md:px-10 lg:px-14">
        <div className="flex flex-col gap-8 border-b border-[#232220] pb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal y={16}>
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#FF6A2B] uppercase">[ 02 / Selected Work ]</p>
            </Reveal>
            <h2 id="work-heading" className="mt-5 max-w-[760px] text-balance text-[clamp(2.2rem,4.8vw,4rem)] font-medium leading-[1.02] tracking-[-0.035em] text-[#F3F1EC]">
              <MaskText delay={0.05}>Real work.</MaskText>
              <MaskText delay={0.14} innerClassName="font-serif italic font-normal text-[#CFCBC2]">Built to solve real problems.</MaskText>
            </h2>
          </div>
          <Reveal y={20} delay={0.15} className="md:max-w-[360px]">
            <p className="text-[14px] leading-[1.75] text-[#A8A5A0]">Actual projects and honest case studies from my repository - designed, built, and shipped with care.</p>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
              {FILTERS.map((f) => {
                const active = filter === f.value;
                const count = f.value === 'all' ? PROJECTS.length : PROJECTS.filter((p) => p.filterGroup === f.value).length;
                return (
                  <button key={f.value} type="button" aria-pressed={active} onClick={() => setFilter(f.value)}
                    className={`relative border-b pb-1.5 text-[13px] transition-colors ${active ? 'border-[#FF6A2B] text-[#F3F1EC]' : 'border-transparent text-[#7E7C77] hover:text-[#D8D5CE]'}`}>
                    {f.label} <span className="ml-1 font-mono text-[10px] opacity-70">{count}</span>
                    {active && !reduce && <motion.span layoutId="work-filter-line" className="absolute inset-x-0 bottom-0 h-[1px] bg-[#FF6A2B]" transition={{ type: 'spring', stiffness: 360, damping: 30 }} />}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Featured project */}
        {featured && (
          <motion.div
            initial={reduce ? false : { clipPath: 'inset(5% 2% 5% 2%)' }}
            whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 1, ease: EASE }}
          >
            <FeaturedProject project={featured} onOpen={() => onOpenProject(featured)} />
          </motion.div>
        )}

        {/* Remaining projects */}
        {rest.length > 0 && (
          <motion.div layout className="mt-10 grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {rest.map((project, i) => (
                <motion.div
                  layout
                  key={project.id}
                  initial={reduce ? { opacity: 1 } : { opacity: 0, y: 36, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.97 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.65, delay: i * 0.08, ease: EASE }}
                >
                  <Parallax offset={i % 2 === 1 ? 20 : -10} className="group">
                    <button type="button" onClick={() => onOpenProject(project)} className="block w-full text-left" aria-label={`Open ${project.title} case study`}>
                      <div className="relative overflow-hidden border border-[#232220] bg-[#111110] transition-colors duration-500 group-hover:border-[#FF6A2B]/35">
                        <div className="aspect-[4/3] overflow-hidden">
                          <ResilientImage src={project.image} alt={project.imageAlt} fallbackLabel={project.title} containerClassName="h-full w-full" className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]" loading="lazy" />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-[#070707]/50 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-90" />
                        <div className="absolute left-4 top-4">
                          <span className="border border-[#3A3835] bg-[#070707]/75 px-2.5 py-1 font-mono text-[9px] tracking-[0.14em] text-[#D8D5CE] backdrop-blur-sm uppercase">{project.status}</span>
                        </div>
                        <div className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-2 items-center justify-center border border-[#FF6A2B]/50 bg-[#070707]/80 text-[#FF6A2B] opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                          <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                        </div>
                      </div>
                    </button>
                    <div className="mt-5">
                      <div className="flex items-center gap-3 text-[12px] text-[#7E7C77]">
                        <span className="font-mono text-[#A8A5A0]">{project.number}</span>
                        <span aria-hidden="true" className="h-px w-5 bg-[#3A3835]" />
                        <span>{project.category}</span>
                      </div>
                      <div className="mt-2 flex items-start justify-between gap-4">
                        <h3 className="text-[1.55rem] font-medium tracking-[-0.02em] text-[#F3F1EC] transition-colors group-hover:text-[#FF6A2B]">{project.title}</h3>
                      </div>
                      <p className="mt-2.5 text-[14px] leading-[1.7] text-[#A8A5A0]">{project.shortDescription}</p>
                      <div className="mt-4 flex items-center gap-4">
                        <button type="button" onClick={() => onOpenProject(project)} className="editorial-link text-[13px] text-[#D8D5CE] hover:text-[#F3F1EC]">View case study</button>
                        {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer" className="text-[13px] text-[#8F8D88] transition-colors hover:text-[#FF6A2B]">Live site ↗</a>}
                        {project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noreferrer" className="text-[13px] text-[#8F8D88] transition-colors hover:text-[#F3F1EC]">GitHub ↗</a>}
                      </div>
                    </div>
                  </Parallax>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
