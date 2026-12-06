import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { CASE_STUDIES, CaseStudy } from '../data/e26Data';

gsap.registerPlugin(ScrollTrigger);

interface VisibilitySpreadSectionProps {
  onDarkActiveChange?: (isDark: boolean) => void;
  onSelectCaseStudy?: (study: CaseStudy) => void;
}

interface SpreadCardData {
  id: string;
  brand: string;
  prefix: string;
  metric: string;
  suffix: string;
  bgClass: string;
  textClass: string;
  studyId: string;
  startRotate: number;
  startY: number;
  offsetMultiplier: number;
}

const SPREAD_CARDS: SpreadCardData[] = [
  {
    id: 'cleanpro',
    brand: 'CleanPro',
    prefix: 'Delivered',
    metric: '+140%',
    suffix: 'Lead Conversion Lift',
    bgClass: 'bg-[#7c3aed]',
    textClass: 'text-white',
    studyId: 'cleanpro-platform',
    startRotate: -9,
    startY: 8,
    offsetMultiplier: 1.5,
  },
  {
    id: 'abrar',
    brand: 'Abrar Caterers',
    prefix: 'Engineered',
    metric: '180ms',
    suffix: 'Edge Page Speed',
    bgClass: 'bg-[#0284c7]',
    textClass: 'text-white',
    studyId: 'abrar-caterers',
    startRotate: 7,
    startY: -6,
    offsetMultiplier: 0.5,
  },
  {
    id: 'mmart',
    brand: 'MMART POS',
    prefix: 'Accelerated',
    metric: '3.2x',
    suffix: 'Checkout & Stock Sync',
    bgClass: 'bg-[#10b981]',
    textClass: 'text-white',
    studyId: 'mmart-pos',
    startRotate: -6,
    startY: 6,
    offsetMultiplier: -0.5,
  },
  {
    id: 'almirath',
    brand: 'AL MIRATH',
    prefix: 'Captured',
    metric: '320%',
    suffix: 'ROI-Focused Growth',
    bgClass: 'bg-[#eab308]',
    textClass: 'text-white',
    studyId: 'almirath-brightleaf',
    startRotate: 8,
    startY: -4,
    offsetMultiplier: -1.5,
  },
];

export const VisibilitySpreadSection: React.FC<VisibilitySpreadSectionProps> = ({
  onDarkActiveChange,
  onSelectCaseStudy,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const grid = gridRef.current;
    if (!section || !grid) return;

    const ctx = gsap.context(() => {
      // Keep dark Navbar & black backdrop active across the entire pinned scroll range
      ScrollTrigger.create({
        trigger: section,
        start: 'top 65%',
        end: '+=220%',
        onEnter: () => onDarkActiveChange?.(true),
        onLeaveBack: () => onDarkActiveChange?.(false),
        onEnterBack: () => onDarkActiveChange?.(true),
        onLeave: () => onDarkActiveChange?.(false),
      });

      const mm = gsap.matchMedia();

      // Desktop pinned 3-stage deck spread: Stacked Pile -> Fanned -> Clean 4-Card Row
      mm.add('(min-width: 1024px)', () => {
        const cardEls = gsap.utils.toArray<HTMLElement>('.e26-spread-card');
        if (!cardEls.length) return;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            pin: true,
            scrub: 0.85,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            start: 'top top',
            end: '+=150%',
          },
        });

        cardEls.forEach((cardEl, idx) => {
          const cfg = SPREAD_CARDS[idx];
          const getSpreadOffset = () => {
            const width = cardEl.offsetWidth || 320;
            return (width + 28) * cfg.offsetMultiplier;
          };

          tl.fromTo(
            cardEl,
            {
              x: getSpreadOffset,
              y: cfg.startY,
              rotation: cfg.startRotate,
              scale: idx === 3 ? 1 : 0.96,
            },
            {
              x: 0,
              y: 0,
              rotation: 0,
              scale: 1,
              ease: 'power2.out',
              duration: 1,
            },
            0
          );
        });
      });

      // Mobile / Tablet clean staggered reveal
      mm.add('(max-width: 1023px)', () => {
        const cardEls = gsap.utils.toArray<HTMLElement>('.e26-spread-card');
        gsap.fromTo(
          cardEls,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: grid,
              start: 'top 82%',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [onDarkActiveChange]);

  const handleCardClick = (studyId: string) => {
    const found = CASE_STUDIES.find((c) => c.id === studyId);
    if (found && onSelectCaseStudy) {
      onSelectCaseStudy(found);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="visibility-spread"
      className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden bg-black px-6 py-24 text-white sm:px-10 lg:px-12"
    >
      {/* Centered Heading & Subtitle */}
      <div className="mx-auto mb-12 max-w-4xl text-center sm:mb-14">
        <h2 className="font-heading text-4xl font-medium tracking-tight text-white sm:text-5xl lg:text-6xl">
          Visibility Beyond Search
        </h2>
        <p className="mt-4 text-sm tracking-wide text-zinc-400 sm:text-base">
          Google, Gemini, ChatGPT, Claude, Local SEO &amp; High-Speed Web.
        </p>
      </div>

      {/* 4 Large Colorful Cards (Start Stacked in Center -> Fan Out -> Align into Row) */}
      <div
        ref={gridRef}
        className="mx-auto grid w-full max-w-[88rem] grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4"
      >
        {SPREAD_CARDS.map((card, idx) => (
          <button
            key={card.id}
            type="button"
            onClick={() => handleCardClick(card.studyId)}
            style={{ zIndex: 10 + idx }}
            className={`e26-spread-card group relative flex aspect-square w-full flex-col justify-between rounded-2xl p-8 text-left shadow-[0_20px_60px_rgba(0,0,0,0.55)] transition-shadow duration-300 hover:shadow-[0_25px_75px_rgba(0,0,0,0.8)] focus:outline-none sm:p-9 ${card.bgClass} ${card.textClass}`}
          >
            {/* Top Right Client Name */}
            <div className="flex items-start justify-end">
              <span className="font-heading text-xl font-extrabold tracking-tight opacity-95 sm:text-2xl">
                {card.brand}
              </span>
            </div>

            {/* Middle Big Stat */}
            <div className="my-auto">
              <p className="text-xl font-medium opacity-95 sm:text-2xl">{card.prefix}</p>
              <p className="mt-1.5 font-heading text-5xl font-bold leading-none tracking-tight sm:text-6xl lg:text-[4.25rem]">
                {card.metric}
              </p>
              <p className="mt-3 text-base font-medium leading-snug opacity-95 sm:text-xl">
                {card.suffix}
              </p>
            </div>

            {/* Bottom Action */}
            <div className="inline-flex items-center gap-1.5 text-sm font-semibold tracking-wide opacity-95 transition-transform duration-300 group-hover:translate-x-1 sm:text-base">
              <span>Learn More</span>
              <ArrowRight className="h-4 w-4" />
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};
