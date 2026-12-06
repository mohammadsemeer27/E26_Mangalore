import React from 'react';
import { motion } from 'framer-motion';
import { Target, Award, TrendingUp, ShieldCheck, Activity, Sparkles } from 'lucide-react';
import { IMPACT_METRICS } from '../data/e26Data';

export const StoryAndResults: React.FC = () => {
  return (
    <section id="results" className="relative overflow-hidden bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* 3-Beat Scroll Narrative: Bottleneck -> Precision Architecture -> Results */}
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Beat 1: Bottleneck */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-50 p-7"
          >
            <span className="font-mono text-xs font-semibold text-rose-600">01 // THE BOTTLENECK</span>
            <h3 className="mt-3 font-heading text-2xl font-bold tracking-tight text-zinc-950">
              Spreadsheets &amp; slow sites leak leads.
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">
              Disconnected billing sheets, missed WhatsApp enquiries, and template websites cost businesses real revenue every day.
            </p>
            <div className="mt-6 space-y-2 rounded-2xl border border-rose-200/70 bg-white p-4 font-mono text-xs">
              <div className="flex items-center justify-between text-rose-600">
                <span>Manual_Inventory.xlsx</span>
                <span>⚠ Sync Error</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-rose-100">
                <div className="h-full w-1/3 rounded-full bg-rose-500" />
              </div>
              <p className="text-[11px] text-zinc-400">Page Load: 4.8s · Leads Dropped</p>
            </div>
          </motion.div>

          {/* Beat 2: Precision Architecture */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="relative overflow-hidden rounded-3xl border border-sky-200 bg-gradient-to-br from-sky-50 via-white to-emerald-50 p-7"
          >
            <span className="font-mono text-xs font-semibold text-sky-600">02 // THE ARCHITECTURE</span>
            <h3 className="mt-3 font-heading text-2xl font-bold tracking-tight text-zinc-950">
              That&apos;s where E26 stepped in with{' '}
              <span className="text-green-600 italic">clear systems.</span>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">
              Fixed quotes, clean TypeScript &amp; Python codebases, automated AI touchpoints, and local SEO engineered from sprint one.
            </p>

            {/* Animated Target Lock-On */}
            <div className="mt-6 flex items-center justify-center rounded-2xl border border-sky-100 bg-white p-5">
              <div className="relative flex h-24 w-24 items-center justify-center">
                <span className="absolute inset-0 animate-ping rounded-full bg-green-400/20" />
                <span className="absolute inset-2 rounded-full border-2 border-dashed border-sky-300 animate-spin [animation-duration:10s]" />
                <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-zinc-950 text-green-400 shadow-lg">
                  <Target className="h-7 w-7" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Beat 3: Results */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="relative overflow-hidden rounded-3xl border border-emerald-200 bg-zinc-950 p-7 text-white shadow-xl"
          >
            <span className="font-mono text-xs font-semibold text-green-400">03 // PRODUCTION IMPACT</span>
            <h3 className="mt-3 font-heading text-4xl font-bold tracking-tight text-white">
              Results.
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              Production launches that turn digital investments into measurable speed, leads, and ROI.
            </p>

            <div className="mt-6 flex items-center justify-between rounded-2xl border border-zinc-800 bg-zinc-900/90 p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 text-zinc-950 shadow-lg shadow-amber-500/20">
                  <Award className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-heading text-lg font-bold text-white">99.9% Uptime</p>
                  <p className="font-mono text-[11px] text-green-400">3+ Years Shipping Production</p>
                </div>
              </div>
              <Sparkles className="h-5 w-5 text-amber-400" />
            </div>
          </motion.div>
        </div>

        {/* Split Impact Telemetry Board (inspired by crisp split metrics view) */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mt-16 overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-xl lg:grid lg:grid-cols-12"
        >
          {/* Left Dark Visual Card Stack */}
          <div className="relative flex flex-col justify-between bg-zinc-950 p-8 text-white lg:col-span-5 sm:p-10">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs text-green-400">
                <Activity className="h-4 w-4" />
                E26 ENGINEERING TELEMETRY
              </div>
              <h3 className="mt-3 font-heading text-2xl font-bold tracking-tight sm:text-3xl">
                Built for speed, reliability &amp; ROI.
              </h3>
            </div>

            {/* Overlapping Highlight Metric Cards */}
            <div className="my-10 flex items-center justify-center gap-3">
              <div className="-rotate-6 rounded-2xl bg-white p-4 text-zinc-950 shadow-lg">
                <p className="font-mono text-[10px] uppercase text-zinc-500">Response</p>
                <p className="font-heading text-2xl font-bold">180ms</p>
              </div>
              <div className="z-10 scale-110 rounded-2xl bg-green-600 p-5 text-white shadow-2xl shadow-green-600/30">
                <p className="font-mono text-[10px] uppercase text-green-100">Client ROI</p>
                <p className="font-heading text-3xl font-bold">320%</p>
              </div>
              <div className="rotate-6 rounded-2xl bg-amber-400 p-4 text-zinc-950 shadow-lg">
                <p className="font-mono text-[10px] uppercase text-amber-900">Conversion</p>
                <p className="font-heading text-2xl font-bold">+140%</p>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-zinc-400">
              Our engineering and growth teams ship together — pairing sub-second React/Next.js builds with conversion tracking and SEO foundations.
            </p>
          </div>

          {/* Right Clean Metrics Table */}
          <div className="flex flex-col justify-between p-8 lg:col-span-7 sm:p-10">
            <div>
              <div className="mb-4 flex items-center justify-between border-b border-zinc-200 pb-3">
                <span className="font-heading text-sm font-bold uppercase tracking-wider text-zinc-500">
                  Performance Metric
                </span>
                <span className="font-heading text-sm font-bold uppercase tracking-wider text-zinc-500">
                  E26 Benchmark
                </span>
              </div>

              <div className="divide-y divide-zinc-100">
                {IMPACT_METRICS.map((row) => (
                  <div
                    key={row.metric}
                    className="flex items-center justify-between py-4 transition-colors hover:bg-zinc-50/80"
                  >
                    <div>
                      <p className="font-medium text-zinc-900">{row.metric}</p>
                      <p className="font-mono text-xs text-zinc-400">{row.delta}</p>
                    </div>
                    <span className="font-heading text-2xl font-bold text-zinc-950">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-green-200 bg-green-50/70 px-5 py-4">
              <div className="flex items-center gap-2.5 text-sm font-medium text-green-900">
                <ShieldCheck className="h-5 w-5 text-green-600" />
                Fixed quotes before Sprint 01 — zero surprise invoices.
              </div>
              <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-green-700">
                <TrendingUp className="h-3.5 w-3.5" /> 100% Custom Builds
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
