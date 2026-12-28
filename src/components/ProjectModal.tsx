import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, Globe, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

interface Props {
  project: ProjectItem | null;
  allProjects: ProjectItem[];
  onClose: () => void;
  onSelectProject: (p: ProjectItem) => void;
  onInquire: (projectType: string, projectTitle: string) => void;
}

export function ProjectModal({ project, allProjects, onClose, onSelectProject, onInquire }: Props) {
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!project) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); };
  }, [project, onClose]);

  const idx = project ? allProjects.findIndex((p) => p.id === project.id) : -1;
  const prevP = idx >= 0 ? allProjects[(idx - 1 + allProjects.length) % allProjects.length] : null;
  const nextP = idx >= 0 ? allProjects[(idx + 1) % allProjects.length] : null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div className="fixed inset-0 z-[70] flex justify-end bg-[#050505]/78 backdrop-blur-sm" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} role="dialog" aria-modal="true" aria-label={`${project.title} case study`}>
          <motion.div onClick={(e) => e.stopPropagation()} initial={reduce ? false : { x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={reduce ? { opacity: 0 } : { x: 40, opacity: 0 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex h-full w-full max-w-[980px] flex-col overflow-y-auto border-l border-[#232220] bg-[#0A0A0A]">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#232220] bg-[#0A0A0A]/94 px-6 py-4 backdrop-blur-md md:px-10">
              <div className="flex items-center gap-3 text-[12px] text-[#8F8D88]">
                <span className="font-mono text-[#FF6A2B]">{project.number}</span>
                <span className="h-px w-5 bg-[#3A3835]" />
                <span className="text-[#D8D5CE]">{project.category}</span>
              </div>
              <button type="button" onClick={onClose} aria-label="Close case study" className="inline-flex h-10 w-10 items-center justify-center border border-[#2A2927] text-[#F3F1EC] transition-colors hover:border-[#FF6A2B] hover:text-[#FF6A2B]">
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="px-6 py-10 md:px-10 md:py-12">
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#7E7C77] uppercase">Case Study</p>
              <div className="mt-4 flex flex-wrap items-start justify-between gap-6">
                <div>
                  <h2 className="font-serif text-[clamp(2.6rem,6vw,4.8rem)] italic leading-[0.9] tracking-[-0.03em] text-[#F3F1EC]">{project.title}</h2>
                  <p className="mt-5 max-w-[640px] text-[16px] leading-[1.85] text-[#B9B5AD]">{project.shortDescription}</p>
                </div>
                <span className="border border-[#3A3835] px-3 py-2 font-mono text-[10px] tracking-[0.14em] text-[#D8D5CE] uppercase">{project.status}</span>
              </div>

              <div className="mt-10 overflow-hidden border border-[#232220] bg-[#111110]">
                <div className="aspect-[16/9] overflow-hidden">
                  <ResilientImage src={project.image} alt={project.imageAlt} fallbackLabel={project.title} containerClassName="h-full w-full" className="object-cover" loading="eager" />
                </div>
              </div>
              <p className="mt-3 text-[12px] leading-[1.7] text-[#7E7C77]">{project.imageNote}</p>

              <div className="mt-8 border border-[#2A2927] bg-[#111110] p-5 md:p-6">
                <p className="font-mono text-[10px] tracking-[0.16em] text-[#FF6A2B] uppercase">Project note</p>
                <p className="mt-2 text-[14px] leading-[1.75] text-[#B9B5AD]">{project.statusNote}</p>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-10 border-t border-[#232220] pt-10 md:grid-cols-2">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.16em] text-[#7E7C77] uppercase">Overview</p>
                  <p className="mt-4 text-[15px] leading-[1.85] text-[#B9B5AD]">{project.overview}</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.16em] text-[#7E7C77] uppercase">Design & direction</p>
                  <p className="mt-4 text-[15px] leading-[1.85] text-[#B9B5AD]">{project.direction}</p>
                </div>
              </div>

              <div className="mt-10 border-t border-[#232220] pt-10">
                <p className="font-mono text-[10px] tracking-[0.16em] text-[#7E7C77] uppercase">What was built / planned</p>
                <div className="mt-6 divide-y divide-[#232220] border-y border-[#232220]">
                  {project.features.map((f, i) => (
                    <div key={f.label} className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:gap-6">
                      <span className="font-mono text-[11px] text-[#6E6C68] sm:col-span-1">0{i + 1}</span>
                      <span className="text-[14px] font-medium text-[#F3F1EC] sm:col-span-4">{f.label}</span>
                      <span className="text-[14px] leading-[1.7] text-[#A8A5A0] sm:col-span-7">{f.note}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-10 flex flex-col gap-8 border-t border-[#232220] pt-8 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.16em] text-[#7E7C77] uppercase">Stack</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.stack.map((s) => <span key={s} className="border border-[#2A2927] px-2.5 py-1.5 font-mono text-[10px] tracking-[0.04em] text-[#CFCBC2]">{s}</span>)}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-[#F3F1EC] px-5 py-3 text-[13px] font-semibold text-[#0A0A0A] transition-colors hover:bg-[#FF6A2B]"><Globe className="h-4 w-4" strokeWidth={1.6} />Live website</a>}
                  {project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border border-[#3A3835] px-5 py-3 text-[13px] text-[#F3F1EC] transition-colors hover:border-[#F3F1EC]"><Github className="h-4 w-4" strokeWidth={1.6} />GitHub</a>}
                  <button type="button" onClick={() => onInquire(project.relatedProjectType, project.title)} className="inline-flex items-center gap-2 border border-[#3A3835] px-5 py-3 text-[13px] text-[#F3F1EC] transition-colors hover:border-[#FF6A2B] hover:text-[#FF6A2B]">
                    <span>Discuss similar project</span><ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-auto flex items-center justify-between border-t border-[#232220] px-6 py-5 md:px-10">
              <button type="button" onClick={() => prevP && onSelectProject(prevP)} className="group inline-flex items-center gap-3 text-left text-[13px] text-[#8F8D88] transition-colors hover:text-[#F3F1EC]">
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" strokeWidth={1.5} />
                <span><span className="block font-mono text-[9px] tracking-[0.14em] text-[#6E6C68] uppercase">Previous</span>{prevP?.title}</span>
              </button>
              <button type="button" onClick={() => nextP && onSelectProject(nextP)} className="group inline-flex items-center gap-3 text-right text-[13px] text-[#8F8D88] transition-colors hover:text-[#F3F1EC]">
                <span><span className="block font-mono text-[9px] tracking-[0.14em] text-[#6E6C68] uppercase">Next</span>{nextP?.title}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
