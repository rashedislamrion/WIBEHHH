import { ArrowRight } from 'lucide-react';
import { CHECKOUT_URL } from '@/lib/config';

interface CtaButtonProps {
  label: string;
  variant?: 'default' | 'wide';
  className?: string;
}

export default function CtaButton({
  label,
  variant = 'default',
  className = '',
}: CtaButtonProps) {
  const isWide = variant === 'wide';

  return (
    <a
      href={CHECKOUT_URL}
      className={`group relative inline-flex min-h-[52px] items-center justify-between gap-2 rounded-full border border-white/35 bg-gradient-to-r from-[#cbb4ff] via-[#b89bfa] to-[#a78bfa] text-[#14072b] shadow-[0_0_28px_rgba(167,139,250,0.42),inset_0_1px_1px_rgba(255,255,255,0.65)] transition-[transform,box-shadow] duration-200 ease-out motion-safe:hover:scale-[1.03] motion-safe:active:scale-[0.99] hover:shadow-[0_0_40px_rgba(196,181,253,0.72),inset_0_1px_1px_rgba(255,255,255,0.85)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0620] ${
        isWide
          ? 'w-full max-w-[460px] py-2 pl-4 pr-1.5 sm:pl-6 sm:pr-2'
          : 'w-full max-w-[310px] py-2 pl-7 pr-2 sm:max-w-[340px]'
      } ${className}`}
    >
      <span
        className={`flex-1 whitespace-nowrap text-center font-sans font-semibold text-[#14072b] ${
          isWide
            ? 'text-[12.5px] tracking-[-0.01em] sm:text-[14.5px] sm:tracking-[0.005em]'
            : 'text-[15.5px] tracking-[0.01em] sm:text-[16.5px]'
        }`}
      >
        {label}
      </span>

      <span
        aria-hidden="true"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#231047] shadow-sm transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
      >
        <ArrowRight className="h-4 w-4 stroke-[2.25]" />
      </span>
    </a>
  );
}
