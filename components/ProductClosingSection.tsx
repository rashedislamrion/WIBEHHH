import Image from 'next/image';
import { PAGE_CONTENT } from '@/lib/content';
import BotanicalLeaves from './BotanicalLeaves';
import CtaButton from './CtaButton';
import FloatingVisual from './FloatingVisual';
import RevealSection from './RevealSection';

export default function ProductClosingSection() {
  const { productClosing } = PAGE_CONTENT;

  return (
    <section
      aria-labelledby="closing-heading"
      className="relative pt-4 pb-12 sm:pt-8 sm:pb-16"
    >
      {/* Floating Haritaki Product Pouch Showcase with Peeking Leaves */}
      <RevealSection className="relative px-4 pb-8 sm:px-6 sm:pb-10">
        <FloatingVisual
          glowClassName="bg-[#9333ea]/35"
          className="mx-auto max-w-[360px] sm:max-w-[430px]"
        >
          <div className="relative aspect-square w-full overflow-hidden [mask-image:radial-gradient(circle_at_50%_48%,black_52%,transparent_95%)]">
            <Image
              src={productClosing.productImage.src}
              alt={productClosing.productImage.alt}
              fill
              loading="lazy"
              sizes="(max-width: 640px) 88vw, 430px"
              referrerPolicy="no-referrer"
              className="object-cover"
            />
          </div>
        </FloatingVisual>

        <BotanicalLeaves className="-bottom-6 z-20 sm:-bottom-8" />
      </RevealSection>

      {/* Closing Headline & Story */}
      <RevealSection className="relative z-10 mt-4 px-5 text-center sm:mt-6 sm:px-8">
        <h2
          id="closing-heading"
          className="mx-auto max-w-[520px] font-serif text-white [text-wrap:balance]"
        >
          <span className="block text-[31px] font-normal leading-[1.12] sm:text-[39px] lg:text-[44px]">
            {productClosing.headingLine1}
          </span>
          <span className="mt-1 block text-[31px] font-normal italic leading-[1.12] text-[#eae3ff] sm:text-[39px] lg:text-[44px]">
            {productClosing.headingItalic}
          </span>
        </h2>

        <div className="mx-auto mt-6 max-w-[430px] space-y-4 font-sans text-[13.5px] leading-[1.7] text-[#d2cbe9] sm:mt-7 sm:max-w-[480px] sm:text-[15px] lg:text-[15.5px]">
          <p>{productClosing.paragraphs[0]}</p>
          <p>{productClosing.paragraphs[1]}</p>
        </div>

        {/* Closing Pull-Quote */}
        <blockquote className="mx-auto my-8 max-w-[460px] border-l-[3px] border-[#c4b5fd] pl-4 text-left sm:my-9 sm:max-w-[500px] sm:pl-5">
          <p className="font-serif text-[25px] font-medium leading-[1.2] text-white sm:text-[30px] lg:text-[33px]">
            {productClosing.pullQuote}
          </p>
        </blockquote>

        {/* Final Wide CTA */}
        <div className="mt-7 flex justify-center sm:mt-8">
          <CtaButton label={productClosing.ctaLabel} variant="wide" />
        </div>
      </RevealSection>

      {/* Full-Width Peaceful Sleeping Man Photograph fading into Footer */}
      <RevealSection className="mt-10 sm:mt-12">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0e0726] sm:rounded-2xl">
          <Image
            src={productClosing.sleepingImage.src}
            alt={productClosing.sleepingImage.alt}
            fill
            loading="lazy"
            sizes="(max-width: 640px) 100vw, 620px"
            referrerPolicy="no-referrer"
            className="scale-[1.28] object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#13082e] via-[#13082e]/60 to-transparent sm:h-24"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0b0620] via-[#0b0620]/75 to-transparent sm:h-28"
          />
        </div>
      </RevealSection>
    </section>
  );
}
