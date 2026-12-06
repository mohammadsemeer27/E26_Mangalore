import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { CASE_STUDIES, CaseStudy } from '../data/e26Data';

interface DiagonalShowcaseProps {
  onSelectCaseStudy: (study: CaseStudy) => void;
}

export const DiagonalShowcase: React.FC<DiagonalShowcaseProps> = ({ onSelectCaseStudy }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const col1Y = useTransform(scrollYProgress, [0, 1], [60, -80]);
  const col2Y = useTransform(scrollYProgress, [0, 1], [-80, 60]);
  const col3Y = useTransform(scrollYProgress, [0, 1], [40, -60]);

  const col1 = CASE_STUDIES.slice(0, 3);
  const col2 = CASE_STUDIES.slice(3, 6);
  const col3 = [...CASE_STUDIES.slice(6, 8), CASE_STUDIES[0]];

  const renderCard = (study: CaseStudy, idx: number) => (
    <button
      key={`${study.id}-${idx}`}
      type="button"
      onClick={() => onSelectCaseStudy(study)}
      className={`group relative w-full overflow-hidden rounded-3xl border border-zinc-200/80 bg-gradient-to-br ${study.bgGradient} p-6 text-left text-white shadow-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-green-400/70 hover:shadow-2xl`}
    >
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-200 backdrop-blur">
          {study.category}
        </span>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition-colors group-hover:bg-green-500 group-hover:text-zinc-950">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>

      <div className="mt-8">
        <p className="font-mono text-xs text-zinc-400">{study.client}</p>
        <h3 className="mt-1 font-heading text-xl font-bold leading-snug tracking-tight sm:text-2xl">
          {study.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-300">
          {study.tagline}
        </p>
      </div>

      <div className="mt-6 flex items-end justify-between border-t border-white/10 pt-4">
        <div>
          <p className="font-heading text-2xl font-bold text-green-400">{study.metricValue}</p>
          <p className="font-mono text-[10px] uppercase text-zinc-400">{study.metricLabel}</p>
        </div>
        <div className="flex flex-wrap justify-end gap-1">
          {study.stack.slice(0, 2).map((tech) => (
            <span
              key={tech}
              className="rounded bg-white/10 px-2 py-0.5 font-mono text-[10px] text-zinc-200"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </button>
  );

  return (
    <section
      ref={containerRef}
      id="showcase"
      className="relative overflow-hidden bg-zinc-50 py-24 sm:py-32"
    >
      <div className="mx-auto mb-12 max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-3 py-1 font-mono text-xs font-medium text-green-700">
              <Sparkles className="h-3.5 w-3.5" />
              PRODUCTION PORTFOLIO WALL
            </div>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-zinc-950 sm:text-5xl">
              Live Systems Shipped by E26.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-600">
            Every card below is a real deployment across India, UAE, and Australia — click any build to inspect the challenge, architecture, and outcome.
          </p>
        </div>
      </div>

      {/* Tilted Parallax Wall */}
      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="grid gap-6 md:grid-cols-3 md:-rotate-3 md:scale-[1.03]">
          <motion.div style={{ y: col1Y }} className="flex flex-col gap-6">
            {col1.map((s, i) => renderCard(s, i))}
          </motion.div>

          <motion.div style={{ y: col2Y }} className="flex flex-col gap-6 md:mt-12">
            {col2.map((s, i) => renderCard(s, i))}
          </motion.div>

          <motion.div style={{ y: col3Y }} className="hidden flex-col gap-6 md:flex">
            {col3.map((s, i) => renderCard(s, i))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
