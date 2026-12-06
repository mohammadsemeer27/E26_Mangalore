import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Globe, Database, Smartphone, Sparkles, ArrowRight } from 'lucide-react';
import { CORE_SERVICES, PROCESS_STEPS, TECH_STACK, CLIENT_NAMES } from '../data/e26Data';

interface ServicesAndProcessProps {
  onSelectService: (serviceTitle: string) => void;
}

const SERVICE_ICONS: Record<string, React.ElementType> = {
  web: Globe,
  software: Database,
  mobile: Smartphone,
  ai: Sparkles,
};

export const ServicesAndProcess: React.FC<ServicesAndProcessProps> = ({ onSelectService }) => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <>
      {/* Trusted Clients Marquee */}
      <section className="overflow-hidden border-y border-zinc-200 bg-white py-10">
        <p className="mb-6 text-center font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-zinc-400">
          Trusted by ambitious teams across India, UAE &amp; Australia
        </p>
        <div className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-white to-transparent" />
          <div className="animate-marquee flex items-center gap-12 whitespace-nowrap">
            {[...CLIENT_NAMES, ...CLIENT_NAMES].map((client, i) => (
              <span
                key={`${client}-${i}`}
                className="inline-flex items-center gap-3 font-heading text-lg font-semibold text-zinc-500 transition hover:text-green-600"
              >
                <span className="h-2 w-2 rounded-full bg-green-500" />
                {client}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Core Services Section */}
      <section id="services" className="bg-zinc-950 py-24 text-white sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-green-400">
              CAPABILITIES // MANGALORE &amp; BANGALORE
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight sm:text-5xl">
              Four engineering pillars. Built under one roof.
            </h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {CORE_SERVICES.map((service, idx) => {
              const Icon = SERVICE_ICONS[service.id] || Globe;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="group flex flex-col justify-between rounded-3xl border border-zinc-800 bg-zinc-900/60 p-7 transition-all hover:border-green-500/60 hover:bg-zinc-900"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-500/15 text-green-400">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="font-mono text-xs text-zinc-500">{service.number}</span>
                    </div>

                    <h3 className="mt-6 font-heading text-2xl font-bold text-white">
                      {service.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-green-400">{service.subtitle}</p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                      {service.description}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {service.bullets.map((b) => (
                        <li key={b} className="flex items-center gap-2 text-xs text-zinc-300">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-green-500" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-zinc-800 pt-5">
                    <div className="flex gap-2">
                      {service.cities.map((city) => (
                        <span
                          key={city}
                          className="rounded-full border border-zinc-700 px-2.5 py-0.5 font-mono text-[10px] text-zinc-300"
                        >
                          {city}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectService(service.title)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-white transition group-hover:text-green-400"
                    >
                      Get Quote <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Tech Stack Strip */}
          <div className="mt-16 rounded-3xl border border-zinc-800 bg-zinc-900/40 p-6 sm:p-8">
            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-zinc-400">
              Technologies We Ship In Production
            </p>
            <div className="flex flex-wrap gap-2.5">
              {TECH_STACK.map((tech) => (
                <span
                  key={tech}
                  className="rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-1.5 font-mono text-xs text-zinc-300 transition hover:border-green-500/50 hover:text-green-400"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7-Step Interactive Process Section */}
      <section id="process" className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-green-600">
                DELIVERY PIPELINE
              </span>
              <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-zinc-950 sm:text-5xl">
                From Idea to Launch — 7 Clear Steps
              </h2>
            </div>
            <p className="max-w-sm text-sm text-zinc-600">
              Click any milestone to inspect how our Mangalore &amp; Bangalore engineering team delivers on schedule.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-7">
            {PROCESS_STEPS.map((item, index) => {
              const isActive = activeStep === index;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(index)}
                  className={`flex flex-col justify-between rounded-2xl border p-5 text-left transition-all ${
                    isActive
                      ? 'border-green-500 bg-zinc-950 text-white shadow-xl -translate-y-1'
                      : 'border-zinc-200 bg-zinc-50 text-zinc-900 hover:border-zinc-400'
                  }`}
                >
                  <span
                    className={`font-mono text-xs font-bold ${
                      isActive ? 'text-green-400' : 'text-zinc-400'
                    }`}
                  >
                    {item.step}
                  </span>
                  <div className="mt-6">
                    <p className="font-heading text-base font-bold">{item.title}</p>
                    <p
                      className={`mt-2 text-xs leading-relaxed ${
                        isActive ? 'text-zinc-300' : 'text-zinc-600'
                      }`}
                    >
                      {item.detail}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
