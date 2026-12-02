import BloodBrainBarrierSection from '@/components/BloodBrainBarrierSection';
import CalcificationSection from '@/components/CalcificationSection';
import HeroSection from '@/components/HeroSection';
import ProductClosingSection from '@/components/ProductClosingSection';
import RevealSection from '@/components/RevealSection';
import StarfieldBackdrop from '@/components/StarfieldBackdrop';
import SystemsSection from '@/components/SystemsSection';
import { PAGE_CONTENT } from '@/lib/content';

export default function HomePage() {
  const { brand, productClosing } = PAGE_CONTENT;

  return (
    <div className="relative min-h-screen w-full overflow-x-clip">
      <StarfieldBackdrop />

      <div className="relative mx-auto w-full max-w-[480px] lg:max-w-[600px]">
        <header className="pt-8 pb-6 text-center sm:pt-12 sm:pb-8">
          <RevealSection immediate delay={0}>
            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.34em] text-[#c9c3e6]/85 sm:text-[11px]">
              {brand.house}
            </p>
            <p className="mt-1 font-serif text-[19px] font-semibold uppercase tracking-[0.26em] text-white sm:text-[21px]">
              {brand.product}
            </p>
          </RevealSection>
        </header>

        <main>
          <HeroSection />
          <SystemsSection />
          <CalcificationSection />
          <BloodBrainBarrierSection />
          <ProductClosingSection />
        </main>

        <footer className="px-6 pt-2 pb-14 text-center sm:px-10 sm:pb-16">
          <p className="mx-auto max-w-[460px] font-serif text-[14.5px] italic leading-[1.7] text-[#c9c3e6]/90 sm:max-w-[520px] sm:text-[16px]">
            {productClosing.psNote}
          </p>
        </footer>
      </div>
    </div>
  );
}
