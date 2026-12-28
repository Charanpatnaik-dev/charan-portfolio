import { type ReactNode, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';

export const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const CURTAIN_EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  x?: number;
  blur?: boolean;
  once?: boolean;
  amount?: number;
  className?: string;
}

export function Reveal({
  children,
  delay = 0,
  y = 28,
  x = 0,
  blur = false,
  once = true,
  amount = 0.2,
  className,
}: RevealProps) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x, ...(blur ? { filter: 'blur(8px)' } : {}) }}
      whileInView={{ opacity: 1, y: 0, x: 0, ...(blur ? { filter: 'blur(0px)' } : {}) }}
      viewport={{ once, amount, margin: '-40px' }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

interface MaskTextProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  innerClassName?: string;
  /** When provided, animates on state change (e.g. after preloader) instead of scroll. */
  animateOn?: boolean;
}

export function MaskText({ children, delay = 0, duration = 0.95, className = '', innerClassName = '', animateOn }: MaskTextProps) {
  const reduce = useReducedMotion();
  if (reduce) {
    return (
      <span className={`block ${className}`}>
        <span className={`block ${innerClassName}`}>{children}</span>
      </span>
    );
  }

  const animProps =
    animateOn !== undefined
      ? { initial: { y: '115%' }, animate: animateOn ? { y: '0%' } : { y: '115%' } }
      : {
          initial: { y: '115%' },
          whileInView: { y: '0%' },
          viewport: { once: true, margin: '-40px' },
        };

  return (
    <span className={`block overflow-hidden pb-[0.12em] -mb-[0.12em] ${className}`}>
      <motion.span
        className={`block will-change-transform ${innerClassName}`}
        {...animProps}
        transition={{ duration, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

interface ParallaxProps {
  children: ReactNode;
  offset?: number;
  className?: string;
}

export function Parallax({ children, offset = 40, className }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const rawY = useTransform(scrollYProgress, [0, 1], [offset, -offset]);
  const y = useSpring(rawY, { stiffness: 110, damping: 24, mass: 0.4 });

  return (
    <motion.div ref={ref} className={className} style={{ y: reduce ? 0 : y }}>
      {children}
    </motion.div>
  );
}
