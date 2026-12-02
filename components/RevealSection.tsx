'use client';

import type { ReactNode } from 'react';
import { motion } from 'motion/react';

interface RevealSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export default function RevealSection({
  children,
  className = '',
  delay = 0,
  immediate = false,
}: RevealSectionProps) {
  if (immediate) {
    return (
      <div className={`animate-hero-enter ${className}`}>{children}</div>
    );
  }

  return (
    <motion.div
      className={`reveal-section ${className}`}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
