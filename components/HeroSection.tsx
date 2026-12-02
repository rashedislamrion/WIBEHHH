import Image from 'next/image';
import { PAGE_CONTENT } from '@/lib/content';
import BotanicalLeaves from './BotanicalLeaves';
import CtaButton from './CtaButton';
import FloatingVisual from './FloatingVisual';
import RevealSection from './RevealSection';

export default function HeroSection() {
  const { hero } = PAGE_CONTENT;

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative pt-2 pb-6 sm:pt-4 sm:pb-10"
    >
      {/* Main Hero Copy */}
      <RevealSection immediate delay={0.06} className="px-5 text-center sm:px-8">
        <h1
          id="hero-heading"
          className="mx-auto max-w-[520px] font-serif text-white [text-wrap:balance]"
        >
          <span className="block text-[32px] font-normal leading-[1.08] tracking-[-0.01em] sm:text-[42px] lg:text-[48px]">
            {hero.headlineTop}
          </span>
          <span className="mt-1 inline-block border-b border-[#c4b5fd]/55 pb-1 text-[44px] font-medium leading-[1.04] tracking-[-0.01em] text-[#f3eeff] sm:text-[56px] lg:text-[64px]">
            {hero.headlineHighlight}
          </span>
        </h1>

        <p className="mt-4 font-serif text-[21px] italic leading-snug text-[#ddd6fe] sm:mt-5 sm:text-[24px] lg:text-[27px]">
          {hero.subheadline}
        </p>

        <div className="mx-auto mt-6 max-w-[400px] space-y-4 font-sans text-[13.5px] leading-[1.68] text-[#c9c3e6] sm:mt-7 sm:max-w-[470px] sm:text-[15px] lg:text-[15.5px]">
          <p>{hero.paragraphs[0]}</p>
          <p>
            {hero.paragraphTwoLead}{' '}
            <span className="font-medium text-white">
              {hero.paragraphTwoQuote}
            </span>
          </p>
          <p className="text-[#ded8f5]">{hero.paragraphs[2]}</p>
        </div>
      </RevealSection>

      {/* Glowing Pineal Brain Illustration + Callout */}
      <RevealSection immediate delay={0.16} className="relative mt-6 px-3 sm:mt-8 sm:px-6">
        <FloatingVisual
          glowClassName="bg-[#5b21b6]/35"
          className="mx-auto max-w-[430px] sm:max-w-[500px]"
        >
          <div className="relative aspect-[4/3] w-full">
            <div className="relative h-full w-full overflow-hidden [mask-image:radial-gradient(ellipse_74%_72%_at_50%_50%,black_52%,transparent_98%)]">
              <Image
                src={hero.brainImage.src}
                alt={hero.brainImage.alt}
                fill
                priority
                sizes="(max-width: 640px) 92vw, 500px"
                referrerPolicy="no-referrer"
                className="object-contain"
              />
            </div>

            {/* Clean anatomical callout anchored directly below the magnified pineal lens */}
            <div className="pointer-events-none absolute right-2 bottom-4 flex flex-col items-center text-center sm:right-4 sm:bottom-6">
              <div
                aria-hidden="true"
                className="mb-1 flex flex-col items-center"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#fbbf24] shadow-[0_0_10px_#fbbf24]" />
                <span className="h-11 w-px bg-gradient-to-b from-[#fbbf24]/85 via-[#c4b5fd]/60 to-white/40 sm:h-14" />
              </div>
              <p className="font-sans text-[9.5px] font-semibold tracking-[0.16em] text-white drop-shadow-[0_2px_8px_rgba(11,6,32,0.95)] sm:text-[10.5px]">
                {hero.callout.title}
              </p>
              <p className="font-sans text-[9px] text-[#d7d0ee] drop-shadow-[0_2px_8px_rgba(11,6,32,0.95)] sm:text-[10px]">
                {hero.callout.subtitle}
              </p>
            </div>
          </div>
        </FloatingVisual>
      </RevealSection>

      {/* First CTA flanked by peeking botanical foliage */}
      <RevealSection immediate delay={0.24} className="relative mt-5 flex items-center justify-center px-5 py-4 sm:mt-7">
        <BotanicalLeaves className="-bottom-10 z-0 sm:-bottom-12" />
        <div className="relative z-10 flex w-full justify-center">
          <CtaButton label={hero.ctaLabel} />
        </div>
      </RevealSection>
    </section>
  );
}
