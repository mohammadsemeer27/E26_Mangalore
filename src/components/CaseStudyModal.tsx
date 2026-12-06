import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, CheckCircle2, Layers } from 'lucide-react';
import { CaseStudy } from '../data/e26Data';

interface CaseStudyModalProps {
  study: CaseStudy | null;
  onClose: () => void;
  onConsult: (defaultService?: string) => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ study, onClose, onConsult }) => {
  return (
    <AnimatePresence>
      {study && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/75 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-zinc-800 bg-zinc-950 p-6 text-white shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-5 top-5 rounded-full border border-zinc-800 bg-zinc-900 p-2 text-zinc-400 transition hover:border-zinc-700 hover:text-white"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-green-500/15 px-3 py-1 font-mono text-xs font-medium text-green-400">
                {study.category}
              </span>
              <span className="font-mono text-xs text-zinc-400">{study.location}</span>
            </div>

            <h3 className="mt-4 font-heading text-2xl font-bold tracking-tight sm:text-3xl">
              {study.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-zinc-400">
              Client: <span className="text-white">{study.client}</span>
            </p>

            {/* Metric Highlight */}
            <div className="mt-6 flex items-center justify-between rounded-2xl border border-zinc-800 bg-zinc-900/70 p-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                  Verified Outcome
                </p>
                <p className="mt-1 text-sm text-zinc-200">{study.outcome}</p>
              </div>
              <div className="ml-4 shrink-0 text-right">
                <p className="font-heading text-3xl font-bold text-green-400">
                  {study.metricValue}
                </p>
                <p className="font-mono text-[10px] uppercase text-zinc-400">
                  {study.metricLabel}
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-4">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-rose-400">
                  The Challenge
                </p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">{study.challenge}</p>
              </div>
              <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-4">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-green-400">
                  E26 Solution
                </p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">{study.solution}</p>
              </div>
            </div>

            {/* Tech Stack */}
            <div className="mt-6">
              <p className="mb-2.5 flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-zinc-400">
                <Layers className="h-3.5 w-3.5 text-green-400" />
                Architecture Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {study.stack.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1 font-mono text-xs text-zinc-300"
                  >
                    <CheckCircle2 className="h-3 w-3 text-green-500" />
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800 pt-5">
              {study.liveUrl ? (
                <a
                  href={study.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 px-4 py-2.5 text-xs font-semibold text-white transition hover:border-green-500 hover:text-green-400"
                >
                  Visit Live Project
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <span className="font-mono text-xs text-zinc-500">
                  Private Enterprise Deployment
                </span>
              )}

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onConsult(study.category);
                }}
                className="rounded-xl bg-green-600 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-green-500"
              >
                Build Similar Solution →
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
