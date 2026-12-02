import Image from 'next/image';
import { PAGE_CONTENT } from '@/lib/content';
import RevealSection from './RevealSection';

export default function CalcificationSection() {
  const { calcification } = PAGE_CONTENT;

  return (
    <section
      aria-labelledby="calcification-heading"
      className="relative pt-14 pb-6 sm:pt-20 sm:pb-10"
    >
      {/* Headline */}
      <RevealSection className="px-5 text-center sm:px-8">
        <h2
          id="calcification-heading"
          className="mx-auto max-w-[520px] font-serif text-white [text-wrap:balance]"
        >
          <span className="block text-[22px] font-normal leading-snug text-[#e4ddfa] sm:text-[27px] lg:text-[30px]">
            {calcification.headingLead}
          </span>
          <span className="mt-0.5 block text-[35px] font-medium leading-[1.1] text-white sm:text-[44px] lg:text-[50px]">
            {calcification.headingPrefix}{' '}
            <span className="inline-block border-b border-[#c4b5fd]/55 pb-0.5 text-[#f4efff]">
              {calcification.headingHighlight}
            </span>
          </span>
          <span className="mt-3 block text-[20px] font-normal italic leading-snug text-[#ddd6fe] sm:text-[24px] lg:text-[27px]">
            {calcification.headingItalic}
          </span>
        </h2>
      </RevealSection>

      {/* Rice Grain vs. Glowing Purple Brain Comparison */}
      <RevealSection className="mt-8 px-4 sm:mt-10 sm:px-6">
        <div className="relative mx-auto grid max-w-[520px] grid-cols-[96px_1fr_195px] items-center gap-0 sm:grid-cols-[120px_1fr_250px]">
          {/* Short-grain white rice illustration */}
          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="relative flex h-24 items-center justify-center sm:h-28">
              <div
                aria-hidden="true"
                className="h-14 w-6 rounded-[50%_50%_48%_48%/58%_58%_42%_42%] bg-gradient-to-br from-[#ffffff] via-[#f1ecff] to-[#c4badb] shadow-[0_0_22px_rgba(255,255,255,0.42),inset_-3px_-4px_6px_rgba(124,104,168,0.45)] sm:h-16 sm:w-7"
              />
            </div>
            <p className="mt-1 font-sans text-[11px] font-medium leading-tight text-white sm:text-[12px]">
              {calcification.riceLabel}
            </p>
            <p className="mt-0.5 font-sans text-[9.5px] leading-tight text-[#c9c3e6]/85 sm:text-[10.5px]">
              {calcification.riceSublabel}
            </p>
          </div>

          {/* Dashed connector line linking rice grain to the pineal center */}
          <div
            aria-hidden="true"
            className="relative -mx-3 -mt-6 z-20 flex items-center"
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-white/80" />
            <span className="h-px flex-1 border-t border-dashed border-[#c4b5fd]/65" />
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#e879f9] shadow-[0_0_10px_#e879f9]" />
          </div>

          {/* Glowing Violet Top-Down Brain */}
          <div className="relative aspect-square w-full overflow-hidden [mask-image:radial-gradient(circle_at_center,black_54%,transparent_96%)]">
            <Image
              src={calcification.brainImage.src}
              alt={calcification.brainImage.alt}
              fill
              loading="lazy"
              sizes="(max-width: 640px) 200px, 260px"
              referrerPolicy="no-referrer"
              className="scale-[1.06] object-cover"
            />
          </div>
        </div>
      </RevealSection>

      {/* Calcification Explanation & Highlighted Pull-Quote */}
      <RevealSection className="mt-6 px-5 sm:mt-8 sm:px-8">
        <div className="rounded-2xl border border-white/12 bg-gradient-to-b from-[#2a1352]/65 to-[#1b0b39]/70 px-5 py-7 backdrop-blur-md shadow-[0_14px_40px_rgba(9,4,24,0.45)] sm:px-8 sm:py-9">
          <div className="space-y-4 text-center font-sans text-[13.5px] leading-[1.7] text-[#d7d0ee] sm:text-[15px] lg:text-[15.5px]">
            <p>{calcification.paragraphs[0]}</p>
            <p>{calcification.paragraphs[1]}</p>
          </div>

          <blockquote className="my-7 border-l-[3px] border-[#c4b5fd] pl-4 text-left sm:my-8 sm:pl-5">
            <p className="font-serif text-[27px] font-medium leading-[1.15] text-white sm:text-[33px] lg:text-[36px]">
              {calcification.pullQuote}
            </p>
          </blockquote>

          <p className="text-center font-sans text-[13.5px] leading-[1.7] text-[#cfc8e8] sm:text-[15px] lg:text-[15.5px]">
            {calcification.closingParagraph}
          </p>
        </div>
      </RevealSection>

      {/* Full-Width Morning Lifestyle Photo fading smoothly into page background */}
      <RevealSection className="mt-8 sm:mt-10">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#160a34] sm:rounded-2xl">
          <Image
            src={calcification.lifestyleImage.src}
            alt={calcification.lifestyleImage.alt}
            fill
            loading="lazy"
            sizes="(max-width: 640px) 100vw, 620px"
            referrerPolicy="no-referrer"
            className="object-cover object-center"
          />
          {/* Top and bottom atmospheric violet-indigo fade scrims */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#160936] via-[#160936]/55 to-transparent sm:h-24"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#160936] via-[#160936]/65 to-transparent sm:h-28"
          />
        </div>
      </RevealSection>
    </section>
  );
}
