import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { Search, CheckCircle2, ArrowUpRight } from 'lucide-react';

interface StackCardData {
  id: string;
  brand: string;
  brandTag: string;
  topHook: string;
  headlineBefore: string;
  highlightText: string;
  highlightColor: string;
  headlineAfter: string;
  image?: string;
  bgClass: string;
  isSeoCard?: boolean;
  liveUrl?: string;
}

// Easily swap any image path or copy here later
const STACK_CARDS: StackCardData[] = [
  {
    id: 'mmart',
    brand: 'MMART',
    brandTag: 'POS & ERP',
    topHook: 'What Happens When You Replace Spreadsheets With Real-Time Billing & Stock Sync.',
    headlineBefore: 'Turning Manual Checkout Into a',
    highlightText: '3.2x Faster',
    highlightColor: 'bg-emerald-500 text-zinc-950',
    headlineAfter: 'Retail POS & Inventory Engine.',
    image: '/images/work_mmart.jpg',
    bgClass: 'bg-zinc-950',
  },
  {
    id: 'floriva',
    brand: 'Floriva Gifts',
    brandTag: 'Ecommerce + AI',
    topHook: 'One Australia Storefront. One WhatsApp AI Concierge. Zero Missed Orders.',
    headlineBefore: 'How Floriva Automated',
    highlightText: '24/7 AI Sales',
    highlightColor: 'bg-rose-500 text-white',
    headlineAfter: 'Across Australia & WhatsApp.',
    image: '/images/work_floriva.jpg',
    bgClass: 'bg-zinc-950',
    liveUrl: 'https://florivagifts.com/',
  },
  {
    id: 'cleanpro-seo',
    brand: 'CleanPro & Abrar',
    brandTag: 'Web + SEO',
    topHook: 'Clean React Architecture. Technical SEO Baked In. Verified Leads From Day One.',
    headlineBefore: 'How We Helped Clients Rank',
    highlightText: 'Rank #1',
    highlightColor: 'bg-amber-400 text-zinc-950',
    headlineAfter: 'With +140% Lead Conversion.',
    bgClass: 'bg-gradient-to-br from-[#230b59] via-[#2e1065] to-[#17093b]',
    isSeoCard: true,
    liveUrl: 'https://cleanpro-seven.vercel.app',
  },
  {
    id: 'tawakkal',
    brand: 'Tawakkal App',
    brandTag: 'Android · Google Play',
    topHook: 'Built for Daily Reliability. API-Synced. Live on Google Play Store.',
    headlineBefore: 'Engineering Mobile Apps With',
    highlightText: '99.9%',
    highlightColor: 'bg-sky-400 text-zinc-950',
    headlineAfter: 'Crash-Free Daily Performance.',
    image: '/images/work_tawakkal.jpg',
    bgClass: 'bg-zinc-950',
    liveUrl: 'https://play.google.com/store/apps/details?id=com.tawakkalmuslim',
  },
  {
    id: 'enterprise',
    brand: 'E26 Studio',
    brandTag: 'Custom Software',
    topHook: 'Lamiya Alkhaleej · Alfiya · Layan Products · Al Mirath UAE.',
    headlineBefore: 'From Leads to Revenue:',
    highlightText: '180ms Speed',
    highlightColor: 'bg-green-500 text-zinc-950',
    headlineAfter: '& 320% ROI-Focused Systems.',
    image: '/images/projects.jpg',
    bgClass: 'bg-zinc-950',
    liveUrl: 'https://www.e26media.com/portfolio',
  },
];

interface StackedCardProps {
  card: StackCardData;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

const StackedCard: React.FC<StackedCardProps> = ({ card, index, total, progress }) => {
  const start = index / total;
  const end = Math.min(1, (index + 1.2) / total);
  const scale = useTransform(progress, [start, end], [1, 0.93]);
  const dimOpacity = useTransform(progress, [start, end], [0, 0.25]);

  return (
    <div
      className="sticky top-[5.5vh] flex w-full items-center justify-center py-2"
      style={{ zIndex: 10 + index }}
    >
      <motion.div
        style={{ scale }}
        className={`relative h-[82vh] min-h-[540px] max-h-[820px] w-full max-w-[96vw] overflow-hidden rounded-[26px] ${card.bgClass} text-white shadow-[0_24px_70px_rgba(0,0,0,0.28)] sm:max-w-[94vw]`}
      >
        {/* Background Image (if provided) */}
        {card.image && (
          <>
            <img
              src={card.image}
              alt={`${card.brand} case study`}
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-black/15" />
          </>
        )}

        {/* Top Frosted Header Strip inside Card */}
        <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-black/30 px-6 py-4 backdrop-blur-md sm:px-10">
          <div className="flex items-center gap-3">
            <span className="font-heading text-lg font-bold tracking-tight text-white sm:text-xl">
              {card.brand}
            </span>
            <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-200">
              {card.brandTag}
            </span>
          </div>

          <p className="max-w-xl text-xs font-medium text-zinc-200 sm:text-sm">
            {card.topHook}
          </p>
        </div>

        {/* Main Card Body */}
        <div className="relative z-20 flex h-[calc(100%-64px)] flex-col justify-between p-6 sm:p-12">
          {card.isSeoCard ? (
            /* Special Vibrant SEO Rank #1 Card Layout */
            <div className="my-auto grid w-full items-center gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-5">
                <h3 className="font-heading text-3xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl">
                  {card.headlineBefore}{' '}
                  <span className={`inline-block rounded-lg px-3 py-0.5 font-bold ${card.highlightColor}`}>
                    {card.highlightText}
                  </span>{' '}
                  {card.headlineAfter}
                </h3>
              </div>

              {/* Clean Mock Google Search #1 Card */}
              <div className="lg:col-span-7">
                <div className="overflow-hidden rounded-2xl bg-white p-5 text-zinc-900 shadow-2xl sm:p-7">
                  <div className="flex items-center gap-2.5 rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2.5">
                    <Search className="h-4 w-4 text-violet-600" />
                    <span className="text-xs font-medium text-zinc-700 sm:text-sm">
                      best home &amp; commercial services platform karnataka
                    </span>
                  </div>

                  <div className="mt-5 rounded-xl border border-violet-100 bg-violet-50/50 p-4 sm:p-5">
                    <p className="font-mono text-[11px] text-zinc-500">
                      cleanpro-seven.vercel.app › services
                    </p>
                    <p className="mt-1 font-heading text-lg font-semibold text-indigo-700 underline decoration-indigo-300 underline-offset-4 sm:text-2xl">
                      1. CleanPro &amp; Abrar Caterers — Instant Booking &amp; #1 Local Search
                    </p>
                    <div className="mt-3 flex flex-wrap gap-3 font-mono text-[11px] text-emerald-700">
                      <span className="inline-flex items-center gap-1">
                        <CheckCircle2 className="h-3.5 w-3.5" /> 180ms Edge Load
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <CheckCircle2 className="h-3.5 w-3.5" /> +140% Inbound Leads
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <CheckCircle2 className="h-3.5 w-3.5" /> 320% ROI Focus
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Standard Photographic Case Study Banner Layout */
            <div className="my-auto max-w-2xl space-y-5">
              <h3 className="font-heading text-3xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
                {card.headlineBefore}{' '}
                <span className={`my-1 inline-block rounded-lg px-3 py-0.5 font-bold ${card.highlightColor}`}>
                  {card.highlightText}
                </span>{' '}
                {card.headlineAfter}
              </h3>
            </div>
          )}

          {/* Bottom Bar inside Card */}
          <div className="flex items-center justify-between pt-2">
            <span className="font-mono text-xs text-zinc-400">
              0{index + 1} / 0{total} · E26 MEDIA CASE STUDY
            </span>

            {card.liveUrl && (
              <a
                href={card.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/40 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur transition hover:border-green-400 hover:bg-green-500 hover:text-zinc-950"
              >
                View Live <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>

        {/* Subtle Darkening Overlay When Subsequent Card Stacks Over This Card */}
        <motion.div
          style={{ opacity: dimOpacity }}
          className="pointer-events-none absolute inset-0 z-30 bg-black"
        />
      </motion.div>
    </div>
  );
};

interface FeaturedWorkStackSectionProps {
  darkBg?: boolean;
}

export const FeaturedWorkStackSection: React.FC<FeaturedWorkStackSectionProps> = ({
  darkBg = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="featured-work"
      ref={containerRef}
      className={`relative pb-12 pt-6 transition-colors duration-200 sm:pt-8 ${
        darkBg ? 'bg-black' : 'bg-white'
      }`}
    >
      {/* Clean Centered Section Header */}
      <div className="mx-auto mb-8 max-w-4xl px-6 text-center sm:mb-10">
        <h2 className="font-heading text-4xl font-medium tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl">
          Software You&apos;ll Notice
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg lg:text-xl">
          Interfaces that convert. Code that stays fast.
          <br />
          Systems that move your business forward.
        </p>
      </div>

      {/* Stacking Cards Scroll Track */}
      <div className="mx-auto flex flex-col gap-12 px-2 sm:gap-16 sm:px-4">
        {STACK_CARDS.map((card, idx) => (
          <StackedCard
            key={card.id}
            card={card}
            index={idx}
            total={STACK_CARDS.length}
            progress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  );
};
