import React, { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useMotionValueEvent,
  AnimatePresence,
} from 'framer-motion';
import { MILESTONES } from '../data/e26Data';

const numberVariants = {
  enter: (direction: number) => ({
    y: direction >= 0 ? 72 : -72,
    opacity: 0,
    scale: 0.92,
  }),
  center: {
    y: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    y: direction >= 0 ? -72 : 72,
    opacity: 0,
    scale: 0.92,
  }),
};

export const MilestonesSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const prevIdxRef = useRef(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const count = MILESTONES.length;
    const clampedProgress = Math.min(0.9999, Math.max(0, latest));
    const clamped = Math.min(count - 1, Math.floor(clampedProgress * count));
    if (clamped !== prevIdxRef.current) {
      setDirection(clamped > prevIdxRef.current ? 1 : -1);
      prevIdxRef.current = clamped;
      setActiveIndex(clamped);
    }
  });

  const current = MILESTONES[activeIndex];

  return (
    <section
      id="milestones"
      ref={containerRef}
      className="relative h-[300vh] bg-white text-zinc-950"
    >
      <div className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden bg-white px-6 pb-8 pt-20 sm:px-10 sm:pt-24 lg:px-16">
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
                transition={{ duration: 0.28 }}
                className="whitespace-pre-line text-center font-heading text-4xl font-medium leading-[1.06] tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl md:text-left"
              >
                {current.label}
              </motion.h2>
            </AnimatePresence>
          </div>

          {/* CENTER: Tilted Photo Card with Exact-Center Rolling Milestone Number */}
          <div className="relative flex items-center justify-center md:col-span-6">
            <div
              className="relative z-10 h-[240px] w-[320px] overflow-hidden rounded-3xl bg-zinc-900 shadow-2xl shadow-zinc-900/25 sm:h-[300px] sm:w-[480px] lg:h-[355px] lg:w-[565px]"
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
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/35 to-black/45" />

              {/* Exact Vertical & Horizontal Center Number Display */}
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <AnimatePresence mode="popLayout" custom={direction}>
                  <motion.div
                    key={current.id}
                    custom={direction}
                    variants={numberVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <span className="font-heading text-7xl font-medium leading-none tracking-tight text-white drop-shadow-lg sm:text-8xl lg:text-[6.75rem]">
                      {current.number}
                    </span>
                  </motion.div>
                </AnimatePresence>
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
                transition={{ duration: 0.28 }}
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
                const targetRatio =
                  idx === 0
                    ? 0.05
                    : idx === MILESTONES.length - 1
                      ? 0.95
                      : (idx + 0.5) / MILESTONES.length;
                const target = absTop + scrollable * targetRatio;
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
