import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { CURTAIN_EASE, EASE } from './Motion';

interface PreloaderProps {
  /** Fired right as the curtain starts lifting so the hero can reveal in sync. */
  onRevealStart: () => void;
}

export function Preloader({ onRevealStart }: PreloaderProps) {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [done, setDone] = useState(false);

  const progress = useMotionValue(0);
  const scaleX = useTransform(progress, [0, 100], [0, 1]);
  const counterRef = useRef<HTMLSpanElement>(null);

  const revealedRef = useRef(false);
  const finishedRef = useRef(false);
  const controlsRef = useRef<{ stop: () => void } | null>(null);
  const revealStartRef = useRef(onRevealStart);
  revealStartRef.current = onRevealStart;

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    document.body.style.overflow = '';
    setDone(true);
  }, []);

  const triggerReveal = useCallback(() => {
    if (revealedRef.current) return;
    revealedRef.current = true;
    revealStartRef.current();
    setVisible(false);
  }, []);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.scrollTo(0, 0);

    if (reduce) {
      progress.set(100);
      revealStartRef.current();
      finishedRef.current = true;
      document.body.style.overflow = prevOverflow;
      setDone(true);
      return;
    }

    controlsRef.current = animate(0, 100, {
      duration: 1.45,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        progress.set(v);
        if (counterRef.current) {
          counterRef.current.textContent = String(Math.round(v)).padStart(3, '0');
        }
      },
    });
    const revealTimer = window.setTimeout(triggerReveal, 1560);
    const safetyTimer = window.setTimeout(finish, 4600);

    return () => {
      controlsRef.current?.stop();
      window.clearTimeout(revealTimer);
      window.clearTimeout(safetyTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [reduce, progress, triggerReveal, finish]);

  if (done || reduce) return null;

  return (
    <AnimatePresence onExitComplete={finish}>
      {visible && (
        <>
          {/* Trailing accent curtain peeking underneath during the lift */}
          <motion.div
            key="curtain-accent"
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-[99] bg-[#FF6A2B]"
            initial={false}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.85, delay: 0.07, ease: CURTAIN_EASE }}
          />

          <motion.div
            key="curtain-main"
            role="status"
            aria-label="Loading portfolio"
            className="grain fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden bg-[#070707] px-6 py-7 text-[#F3F1EC] md:px-10 md:py-10 lg:px-14"
            initial={false}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.85, ease: CURTAIN_EASE }}
          >
            {/* Ambient glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF6A2B]/[0.08] blur-[130px]"
            />

            {/* Top meta bar */}
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 bg-[#FF6A2B]" />
                <span className="font-mono text-[11px] tracking-[0.22em] text-[#CFCBC2] uppercase">Charan Patnaik</span>
              </div>
              <div className="flex items-center gap-6">
                <span className="hidden font-mono text-[10px] tracking-[0.2em] text-[#6E6C68] uppercase sm:inline">Portfolio © 2026</span>
                <button
                  type="button"
                  onClick={() => {
                    controlsRef.current?.stop();
                    progress.set(100);
                    if (counterRef.current) counterRef.current.textContent = '100';
                    triggerReveal();
                  }}
                  className="font-mono text-[10px] tracking-[0.2em] text-[#8F8D88] uppercase transition-colors hover:text-[#FF6A2B]"
                >
                  Skip intro ↗
                </button>
              </div>
            </div>

            {/* Center brand lockup */}
            <div className="relative z-10 flex flex-col items-start justify-center py-10">
              <motion.p
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
                className="font-mono text-[10px] tracking-[0.26em] text-[#FF6A2B] uppercase md:text-[11px]"
              >
                [ Independent Freelance Web Developer ]
              </motion.p>

              <h1 className="mt-5 text-[clamp(3.4rem,13vw,10.5rem)] font-semibold leading-[0.9] tracking-[-0.045em] text-[#F3F1EC]">
                <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                  <motion.span
                    className="block"
                    initial={{ y: '115%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.95, delay: 0.12, ease: EASE }}
                  >
                    CHARAN
                  </motion.span>
                </span>
                <span className="block overflow-hidden pb-[0.14em] -mb-[0.14em] font-serif font-normal italic tracking-[-0.02em] text-[#FF6A2B]">
                  <motion.span
                    className="block"
                    initial={{ y: '115%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.95, delay: 0.24, ease: EASE }}
                  >
                    Patnaik
                  </motion.span>
                </span>
              </h1>
            </div>

            {/* Bottom progress */}
            <div className="relative z-10">
              <div className="flex items-end justify-between pb-5">
                <p className="font-mono text-[10px] tracking-[0.18em] text-[#8F8D88] uppercase">
                  Crafting digital experiences<span className="text-[#FF6A2B]">...</span>
                </p>
                <div className="font-sans text-4xl font-light tabular-nums leading-none tracking-[-0.04em] text-[#F3F1EC] md:text-6xl">
                  <span ref={counterRef}>000</span>
                  <span className="ml-1 text-lg text-[#FF6A2B] md:text-2xl">%</span>
                </div>
              </div>
              <div className="h-[2px] w-full overflow-hidden bg-[#232220]">
                <motion.div className="h-full w-full origin-left bg-[#FF6A2B]" style={{ scaleX }} />
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
