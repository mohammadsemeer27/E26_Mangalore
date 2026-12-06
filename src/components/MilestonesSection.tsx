import React, { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  AnimatePresence,
} from 'framer-motion';
import { MILESTONES } from '../data/e26Data';

const STEP_HEIGHT = 270;

export const MilestonesSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const count = MILESTONES.length;
    const rawIdx = Math.round(latest * (count - 1));
    const clamped = Math.min(count - 1, Math.max(0, rawIdx));
    setActiveIndex(clamped);
  });

  const trackY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, -(MILESTONES.length - 1) * STEP_HEIGHT]
  );

  const current = MILESTONES[activeIndex];

  return (
    <section
      id="milestones"
      ref={containerRef}
      className="relative h-[360vh] bg-white text-zinc-950"
    >
      <div className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden bg-white px-6 pb-8 pt-20 sm:px-10 lg:px-16">
        {/* Top Centered Eyebrow */}
        <div className="relative z-20 text-center">
          <p className="font-heading text-2xl font-medium tracking-tight text-zinc-400 sm:text-3xl lg:text-4xl">
            What We&apos;ve Engineered So Far
          </p>
        </div>

        {/* Main 3-Column Stage */}
        <div className="relative mx-auto grid w-full max-w-[90rem] flex-1 grid-cols-1 items-center gap-6 md:grid-cols-12">
          {/* LEFT: Milestone Category Title */}
          <div className="relative z-20 flex items-center justify-center md:col-span-3 md:justify-start">
            <AnimatePresence mode="wait">
              <motion.h2
                key={current.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.3 }}
                className="whitespace-pre-line text-center font-heading text-4xl font-medium leading-[1.06] tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl md:text-left"
              >
                {current.label}
              </motion.h2>
            </AnimatePresence>
          </div>

          {/* CENTER: Dual-Layer Vertical Number Ticker + Tilted Photo Card */}
          <div className="relative flex h-[600px] items-center justify-center sm:h-[680px] md:col-span-6">
            {/* Layer A: Faint Gray Numbers Visible Above & Below the Card */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
              <motion.div
                style={{ y: trackY }}
                className="relative w-full"
              >
                {MILESTONES.map((item, idx) => (
                  <div
                    key={`bg-${item.id}`}
                    style={{
                      top: `${idx * STEP_HEIGHT - STEP_HEIGHT / 2}px`,
                      height: `${STEP_HEIGHT}px`,
                    }}
                    className="absolute inset-x-0 flex items-center justify-center"
                  >
                    <span className="font-heading text-7xl font-medium tracking-tight text-zinc-200 sm:text-8xl lg:text-[6.75rem]">
                      {item.number}
                    </span>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Layer B: Slightly Tilted Center Photo Frame + Crisp White Number Overlay */}
            <div
              className="relative z-10 h-[250px] w-[340px] overflow-hidden rounded-3xl bg-zinc-900 shadow-2xl shadow-zinc-900/25 sm:h-[320px] sm:w-[500px] lg:h-[365px] lg:w-[580px]"
              style={{
                transform: 'perspective(1000px) rotateY(-5deg) rotateX(2deg) skewX(-2deg)',
              }}
            >
              {/* Crossfading Custom Software-Studio Photography */}
              <AnimatePresence mode="sync">
                <motion.img
                  key={current.image}
                  src={current.image}
                  alt={current.label.replace('\n', ' ')}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: 'easeOut' }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>

              {/* Subtle Dark Gradient Scrim for Crisp White Number Legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/35 to-black/45" />

              {/* Synchronized White Number Track Clipped Inside the Card */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <motion.div
                  style={{ y: trackY }}
                  className="relative w-full"
                >
                  {MILESTONES.map((item, idx) => (
                    <div
                      key={`fg-${item.id}`}
                      style={{
                        top: `${idx * STEP_HEIGHT - STEP_HEIGHT / 2}px`,
                        height: `${STEP_HEIGHT}px`,
                      }}
                      className="absolute inset-x-0 flex items-center justify-center"
                    >
                      <span className="font-heading text-7xl font-medium tracking-tight text-white drop-shadow-lg sm:text-8xl lg:text-[6.75rem]">
                        {item.number}
                      </span>
                    </div>
                  ))}
                </motion.div>
              </div>
            </div>
          </div>

          {/* RIGHT: Short Editorial Caption */}
          <div className="relative z-20 flex items-center justify-center md:col-span-3 md:justify-end">
            <AnimatePresence mode="wait">
              <motion.p
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="max-w-[260px] text-center text-base leading-relaxed text-zinc-700 sm:text-lg md:text-left"
              >
                {current.caption}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        {/* Subtle Bottom Step Indicators (clickable to jump between milestones) */}
        <div className="relative z-20 mx-auto flex items-center justify-center gap-2">
          {MILESTONES.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                if (!containerRef.current) return;
                const rect = containerRef.current.getBoundingClientRect();
                const absTop = window.scrollY + rect.top;
                const scrollable = containerRef.current.offsetHeight - window.innerHeight;
                const target = absTop + (scrollable * idx) / (MILESTONES.length - 1);
                window.scrollTo({ top: target, behavior: 'smooth' });
              }}
              aria-label={`Jump to ${item.label.replace('\n', ' ')}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                activeIndex === idx ? 'w-8 bg-zinc-950' : 'w-2 bg-zinc-300 hover:bg-zinc-400'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
