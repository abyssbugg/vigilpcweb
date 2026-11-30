import { type MouseEventHandler, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import '@/liquid-glass.css';

type LiquidGlassButtonProps = {
  children: ReactNode;
  href: string;
  compact?: boolean;
  external?: boolean;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

export default function LiquidGlassButton({ children, href, compact = false, external = false, onClick }: LiquidGlassButtonProps) {
  const reducedMotion = useReducedMotion();
  return (
    <motion.a
      href={href}
      onClick={onClick}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      className={`liquid-glass-button ${compact ? 'liquid-glass-compact' : ''}`}
      whileHover={reducedMotion ? undefined : { y: -3, scale: 1.04 }}
      whileTap={reducedMotion ? undefined : { scale: 0.94, y: 0 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
    >
      <span className="liquid-glass-reflection" aria-hidden="true" />
      <span className="liquid-glass-sheen" aria-hidden="true" />
      <span className="liquid-glass-content">{children}</span>
    </motion.a>
  );
}
