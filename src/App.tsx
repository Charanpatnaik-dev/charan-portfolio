/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { Process } from './components/Process';
import { ProjectModal } from './components/ProjectModal';
import { Services } from './components/Services';
import { WhyWorkWithMe } from './components/WhyWorkWithMe';
import { Work } from './components/Work';
import { PROJECTS, type ProjectItem } from './data/portfolio';

const OBSERVED = ['home', 'work', 'services', 'about', 'contact', 'why', 'process'];

export default function App() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.2 });
  const [activeSection, setActiveSection] = useState('home');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [selectedProjectType, setSelectedProjectType] = useState('');
  const [referenceNote, setReferenceNote] = useState('');
  const [introStarted, setIntroStarted] = useState(false);
  const [selectionVersion, setSelectionVersion] = useState(0);

  const handleRevealStart = useCallback(() => setIntroStarted(true), []);

  const onNavigate = useCallback((id: string) => {
    const el = document.getElementById(id);
    const behavior: ScrollBehavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    if (el) el.scrollIntoView({ behavior, block: 'start' });
    else if (id === 'home') window.scrollTo({ top: 0, behavior });
    setActiveSection(id);
  }, []);

  useEffect(() => {
    const els = OBSERVED.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el));
    if (!els.length) return;
    const io = new IntersectionObserver((entries) => {
      const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible?.target.id) setActiveSection(visible.target.id);
    }, { rootMargin: '-20% 0px -55% 0px', threshold: [0, 0.25, 0.5] });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const handleProjectInquiry = useCallback((projectType: string, projectTitle: string) => {
    setSelectedProjectType(projectType);
    setReferenceNote(`Similar to ${projectTitle}`);
    setActiveProject(null);
    window.setTimeout(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
  }, []);

  return (
    <div className="bg-[#070707] text-[#F3F1EC] min-h-screen font-sans antialiased">
      <Preloader onRevealStart={handleRevealStart} />
      {!reduce && <motion.div className="fixed left-0 top-0 z-[60] h-[2px] w-full origin-left bg-[#FF6A2B]" style={{ scaleX }} />}
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Navbar activeSection={activeSection} onNavigate={onNavigate} />
      <main id="main-content">
        <Hero onNavigate={onNavigate} onOpenProject={setActiveProject} introStarted={introStarted} />
        <Work onOpenProject={setActiveProject} />
        <Services onSelectService={(t) => { setSelectedProjectType(t); setReferenceNote(''); setSelectionVersion((v) => v + 1); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }} />
        <WhyWorkWithMe />
        <Process />
        <About />
        <Contact selectedProjectType={selectedProjectType} referenceNote={referenceNote} selectionVersion={selectionVersion} />
      </main>
      <Footer onNavigate={onNavigate} />
      <FloatingWhatsApp />
      <ProjectModal project={activeProject} allProjects={PROJECTS} onClose={() => setActiveProject(null)} onSelectProject={setActiveProject} onInquire={handleProjectInquiry} />
    </div>
  );
}
