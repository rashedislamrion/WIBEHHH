import { Bell, Clock, Eye, Moon, Sparkles } from 'lucide-react';
import { PAGE_CONTENT, type SystemCardItem } from '@/lib/content';
import BotanicalLeaves from './BotanicalLeaves';
import CtaButton from './CtaButton';
import RevealSection from './RevealSection';

function SystemCardIcon({
  icon,
  tone,
}: {
  icon: SystemCardItem['icon'];
  tone: SystemCardItem['tone'];
}) {
  const isLavender = tone === 'lavender';

  const circleClasses = isLavender
    ? 'bg-[#221042] text-white shadow-[0_6px_18px_rgba(14,5,34,0.45)]'
    : 'bg-[#b398d4] text-[#1c0c39] shadow-[0_0_22px_rgba(196,181,253,0.3)]';

  return (
    <div
      aria-hidden="true"
      className={`mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full sm:h-[68px] sm:w-[68px] ${circleClasses}`}
    >
      {icon === 'sleep' && (
        <div className="relative flex items-center justify-center">
          <Bell className="h-6 w-6 stroke-[2]" />
          <span className="absolute -top-2 -right-3 font-sans text-[9px] font-bold leading-none tracking-tight text-[#e9d5ff]">
            z<span className="text-[7px]">z</span>
          </span>
        </div>
      )}
      {icon === 'dreams' && (
        <div className="relative flex items-center justify-center">
          <Moon className="h-6 w-6 stroke-[2]" />
          <Sparkles className="absolute -top-2 -right-2.5 h-3.5 w-3.5 stroke-[2]" />
        </div>
      )}
      {icon === 'circadian' && <Clock className="h-7 w-7 stroke-[2]" />}
      {icon === 'knowing' && <Eye className="h-7 w-7 stroke-[2]" />}
    </div>
  );
}

export default function SystemsSection() {
  const { systems } = PAGE_CONTENT;

  return (
    <section
      aria-labelledby="systems-heading"
      className="relative px-5 pt-14 pb-8 sm:px-8 sm:pt-18 sm:pb-12"
    >
      <RevealSection className="text-center">
        <h2
          id="systems-heading"
          className="font-serif text-white [text-wrap:balance]"
        >
          <span className="block text-[42px] font-normal italic leading-[1.06] text-[#efe9ff] sm:text-[52px] lg:text-[58px]">
            {systems.headingPrimary}
          </span>
          <span className="mt-1.5 block text-[21px] font-normal leading-snug text-[#ded6f7] sm:text-[25px] lg:text-[28px]">
            {systems.headingSecondary}
          </span>
        </h2>
      </RevealSection>

      {/* Four Stacked Glass Cards */}
      <div className="mt-8 space-y-5 sm:mt-10 sm:space-y-6">
        {systems.cards.map((card, index) => {
          const isLavender = card.tone === 'lavender';

          return (
            <RevealSection key={card.id} delay={index * 0.06}>
              <article
                className={`rounded-2xl px-6 py-7 text-center backdrop-blur-md sm:px-9 sm:py-9 ${
                  isLavender
                    ? 'border border-white/25 bg-gradient-to-b from-[#7b5ca6]/92 via-[#6e4f98]/90 to-[#63448c]/92 shadow-[0_14px_38px_rgba(11,6,32,0.48),0_0_24px_rgba(167,139,250,0.16)]'
                    : 'border border-white/14 bg-gradient-to-b from-[#2b1452]/82 via-[#220f43]/86 to-[#1b0b37]/90 shadow-[0_14px_38px_rgba(8,4,22,0.52),0_0_24px_rgba(124,58,237,0.14)]'
                }`}
              >
                <SystemCardIcon icon={card.icon} tone={card.tone} />

                <h3 className="font-serif text-[26px] font-medium leading-tight text-white sm:text-[30px]">
                  {card.title}
                </h3>

                <p
                  className={`mx-auto mt-3.5 max-w-[440px] font-sans text-[13.5px] leading-[1.7] sm:text-[15px] lg:text-[15.5px] ${
                    isLavender ? 'text-[#f6f2ff]' : 'text-[#d9d2f2]'
                  }`}
                >
                  {card.body}
                </p>
              </article>
            </RevealSection>
          );
        })}
      </div>

      {/* Second CTA flanked by peeking botanical foliage */}
      <RevealSection className="relative -mx-5 mt-9 flex items-center justify-center px-5 py-4 sm:-mx-8 sm:mt-11 sm:px-8">
        <BotanicalLeaves className="-bottom-10 z-0 sm:-bottom-12" />
        <div className="relative z-10 flex w-full justify-center">
          <CtaButton label={systems.ctaLabel} />
        </div>
      </RevealSection>
    </section>
  );
}
