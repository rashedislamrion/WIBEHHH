import {
  Atom,
  Brain,
  GlassWater,
  Leaf,
  Pill,
  ShieldCheck,
} from 'lucide-react';
import { PAGE_CONTENT, type MechanismIconKey } from '@/lib/content';
import CtaButton from './CtaButton';
import RevealSection from './RevealSection';

function MechanismIcon({ icon }: { icon: MechanismIconKey }) {
  const iconClass = 'h-4 w-4 stroke-[1.75] text-[#e5ddff] sm:h-5 sm:w-5';

  switch (icon) {
    case 'brain':
      return <Brain className={iconClass} />;
    case 'fruit':
      return <Leaf className={iconClass} />;
    case 'barrier':
      return <ShieldCheck className={iconClass} />;
    case 'molecule':
      return <Atom className={iconClass} />;
    case 'capsules':
      return <Pill className={iconClass} />;
    case 'water':
      return <GlassWater className={iconClass} />;
  }
}

export default function BloodBrainBarrierSection() {
  const { bloodBrainBarrier } = PAGE_CONTENT;

  return (
    <section
      aria-labelledby="barrier-heading"
      className="relative px-5 pt-10 pb-10 text-center sm:px-8 sm:pt-14 sm:pb-14"
    >
      <RevealSection>
        <h2
          id="barrier-heading"
          className="mx-auto max-w-[520px] font-serif text-white [text-wrap:balance]"
        >
          <span className="block text-[30px] font-normal leading-[1.12] sm:text-[38px] lg:text-[43px]">
            {bloodBrainBarrier.headingLine1}
          </span>
          <span className="block text-[30px] font-normal leading-[1.12] sm:text-[38px] lg:text-[43px]">
            {bloodBrainBarrier.headingLine2}
          </span>
          <span className="mt-1.5 inline-block border-b border-[#c4b5fd]/55 pb-0.5 text-[33px] font-medium italic leading-[1.08] text-[#efe9ff] sm:text-[40px] lg:text-[45px]">
            {bloodBrainBarrier.headingItalic}
          </span>
        </h2>

        <div className="mx-auto mt-6 max-w-[440px] space-y-4 font-sans text-[13.5px] leading-[1.7] text-[#d2cbe9] sm:mt-7 sm:max-w-[490px] sm:text-[15px] lg:text-[15.5px]">
          <p>{bloodBrainBarrier.paragraphs[0]}</p>
          <p>{bloodBrainBarrier.paragraphs[1]}</p>
        </div>
      </RevealSection>

      {/* Horizontal 6-Icon Mechanism Strip with Thin Divider */}
      <RevealSection delay={0.08} className="mx-auto mt-8 max-w-[440px] sm:max-w-[500px]">
        <ul
          aria-label="How Haritaki crosses the blood-brain barrier"
          className="grid grid-cols-6 items-center justify-items-center gap-2 border-y border-white/15 py-5"
        >
          {bloodBrainBarrier.mechanismIcons.map((item) => (
            <li
              key={item.id}
              title={item.label}
              className="flex flex-col items-center justify-center"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/18 bg-white/[0.05] shadow-[0_0_16px_rgba(167,139,250,0.14)] sm:h-12 sm:w-12">
                <MechanismIcon icon={item.icon} />
              </span>
              <span className="sr-only">{item.label}</span>
            </li>
          ))}
        </ul>
      </RevealSection>

      <RevealSection delay={0.14} className="mx-auto mt-7 max-w-[430px] sm:max-w-[480px]">
        <p className="font-sans text-[13.5px] leading-[1.7] text-[#d7d0ee] sm:text-[15px] lg:text-[15.5px]">
          {bloodBrainBarrier.summary}
        </p>

        <p className="mt-4 font-serif text-[18px] italic leading-relaxed text-[#e6deff] sm:text-[20px]">
          {bloodBrainBarrier.ritual}
        </p>

        <div className="mt-7 flex justify-center sm:mt-8">
          <CtaButton label={bloodBrainBarrier.ctaLabel} />
        </div>
      </RevealSection>
    </section>
  );
}
