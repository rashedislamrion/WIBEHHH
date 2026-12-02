import type { ReactNode } from 'react';

interface FloatingVisualProps {
  children: ReactNode;
  glowClassName?: string;
  className?: string;
}

export default function FloatingVisual({
  children,
  glowClassName = 'bg-[#7c3aed]/35',
  className = '',
}: FloatingVisualProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Slowly pulsing ambient violet glow */}
      <div
        aria-hidden="true"
        className={`animate-pulse-aura pointer-events-none absolute inset-4 rounded-full blur-[54px] ${glowClassName}`}
      />

      {/* Gentle vertical levitation */}
      <div className="animate-float-gentle relative z-10 w-full">{children}</div>
    </div>
  );
}
