import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Cpu,
  LayoutGrid,
  Rocket,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import {
  SERVICE_CATEGORIES,
  ServiceCategory,
  ServiceSubcategory,
} from '../data/servicesData';
import { CASE_STUDIES, CaseStudy } from '../data/e26Data';
import { ServiceCardVisual } from './ServiceCardVisual';

gsap.registerPlugin(ScrollTrigger);

interface ServicesPageProps {
  selectedSlug: string | null;
  onSelectService: (slug: string | null) => void;
  onBackHome: () => void;
  onSelectCaseStudy: (study: CaseStudy) => void;
}

const totalSubcategories = SERVICE_CATEGORIES.reduce(
  (acc, item) => acc + item.subcategories.length,
  0
);

export const ServicesPage: React.FC<ServicesPageProps> = ({
  selectedSlug,
  onSelectService,
  onBackHome,
  onSelectCaseStudy,
}) => {
  const [selectedSubcategory, setSelectedSubcategory] = useState<{
    category: ServiceCategory;
    subcategory: ServiceSubcategory;
  } | null>(null);
  const [heroDomainIdx, setHeroDomainIdx] = useState(0);
  const [heroHovered, setHeroHovered] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const showcaseGridRef = useRef<HTMLDivElement>(null);

  const activeService: ServiceCategory | null = selectedSlug
    ? SERVICE_CATEGORIES.find((item) => item.slug === selectedSlug) ?? null
    : null;

  const visibleCategories: ServiceCategory[] = activeService
    ? [activeService]
    : SERVICE_CATEGORIES;

  const relatedStudy = activeService?.relatedStudyId
    ? CASE_STUDIES.find((c) => c.id === activeService.relatedStudyId)
    : undefined;

  // Auto-cycle highlighted domain card in the floating hero constellation
  useEffect(() => {
    if (heroHovered) return;
    const id = window.setInterval(() => {
      setHeroDomainIdx((prev) => (prev + 1) % SERVICE_CATEGORIES.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, [heroHovered]);

  const spotlightCategory = activeService ?? SERVICE_CATEGORIES[heroDomainIdx];

  // GSAP Hero staggered entrance + multi-layer floating orbs, orbital rings & badges
  useLayoutEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.e26-srv-hero-item',
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );

      if (prefersReduced) return;

      // Primary Obsidian Stack Card organic float
      gsap.to('.e26-srv-hero-card', {
        y: -11,
        rotation: 0.7,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Counter-phase floating telemetry pills & capability chips
      gsap.to('.e26-hero-float-pill', {
        y: 9,
        x: -4,
        rotation: -1.1,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.4,
      });

      gsap.to('.e26-hero-chip', {
        y: -8,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: { each: 0.35 },
      });

      // Continuous slow orbital ring rotation
      gsap.to('.e26-hero-orbit-cw', {
        rotation: 360,
        duration: 28,
        repeat: -1,
        ease: 'none',
      });

      gsap.to('.e26-hero-orbit-ccw', {
        rotation: -360,
        duration: 38,
        repeat: -1,
        ease: 'none',
      });

      // Ambient multi-tone gradient auras
      gsap.to('.e26-hero-orb-a', {
        x: 38,
        y: -26,
        scale: 1.14,
        duration: 6.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.e26-hero-orb-b', {
        x: -30,
        y: 24,
        scale: 0.92,
        duration: 7.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.e26-hero-orb-c', {
        x: 22,
        y: 28,
        scale: 1.08,
        duration: 8.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, heroEl);

    return () => ctx.revert();
  }, []);

  // GSAP ScrollTrigger distinct per-category entrances, expanding section dividers & organic float physics
  useLayoutEffect(() => {
    const gridEl = showcaseGridRef.current;
    if (!gridEl) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      const banners = gridEl.querySelectorAll('.e26-srv-banner');
      if (banners.length) {
        gsap.fromTo(
          banners,
          { opacity: 0, y: 24, scale: 0.985 },
          { opacity: 1, y: 0, scale: 1, duration: 0.55, ease: 'power3.out' }
        );
      }

      // Animated accent divider lines under each category heading
      const dividers = gsap.utils.toArray<HTMLElement>('.e26-cat-divider', gridEl);
      dividers.forEach((line) => {
        gsap.fromTo(
          line,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: line,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });

      // Category section headings slide-up + subtle letter focus
      const headings = gsap.utils.toArray<HTMLElement>('.e26-cat-head', gridEl);
      headings.forEach((head) => {
        gsap.fromTo(
          head,
          { opacity: 0, x: -24 },
          {
            opacity: 1,
            x: 0,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: head,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });

      // Distinct entrance motions per category section
      const sections = gsap.utils.toArray<HTMLElement>('.e26-cat-section', gridEl);
      sections.forEach((sec, catIdx) => {
        const cards = gsap.utils.toArray<HTMLElement>('.e26-srv-card', sec);
        if (!cards.length) return;

        const mode = catIdx % 4;
        if (prefersReduced) {
          gsap.set(cards, { opacity: 1 });
          return;
        }

        if (mode === 0) {
          // Mode 0: Crisp 3D tilt-up reveal with gentle bounce
          gsap.set(cards, { opacity: 0, y: 52, rotationX: 10, scale: 0.94, transformPerspective: 1000 });
          ScrollTrigger.batch(cards, {
            start: 'top 90%',
            onEnter: (batch) =>
              gsap.to(batch, {
                opacity: 1,
                y: 0,
                rotationX: 0,
                scale: 1,
                duration: 0.72,
                stagger: 0.08,
                ease: 'back.out(1.25)',
                overwrite: true,
              }),
            once: true,
          });
        } else if (mode === 1) {
          // Mode 1: Diagonal kinetic glide wave
          gsap.set(cards, { opacity: 0, x: -28, y: 34, scale: 0.96 });
          ScrollTrigger.batch(cards, {
            start: 'top 90%',
            onEnter: (batch) =>
              gsap.to(batch, {
                opacity: 1,
                x: 0,
                y: 0,
                scale: 1,
                duration: 0.68,
                stagger: 0.09,
                ease: 'power4.out',
                overwrite: true,
              }),
            once: true,
          });
        } else if (mode === 2) {
          // Mode 2: Alternating fanned angle cards snapping into alignment
          cards.forEach((c, ci) =>
            gsap.set(c, { opacity: 0, y: 44, rotation: ci % 2 === 0 ? -1.8 : 1.8, scale: 0.92 })
          );
          ScrollTrigger.batch(cards, {
            start: 'top 90%',
            onEnter: (batch) =>
              gsap.to(batch, {
                opacity: 1,
                y: 0,
                rotation: 0,
                scale: 1,
                duration: 0.7,
                stagger: 0.08,
                ease: 'back.out(1.15)',
                overwrite: true,
              }),
            once: true,
          });
        } else {
          // Mode 3: Aperture scale-unveil from depth
          gsap.set(cards, { opacity: 0, scale: 0.87, y: 28 });
          ScrollTrigger.batch(cards, {
            start: 'top 90%',
            onEnter: (batch) =>
              gsap.to(batch, {
                opacity: 1,
                scale: 1,
                y: 0,
                duration: 0.65,
                stagger: 0.08,
                ease: 'power3.out',
                overwrite: true,
              }),
            once: true,
          });
        }
      });

      if (!prefersReduced) {
        // Organic staggered floating wave with smooth hover pause
        const floaters = gsap.utils.toArray<HTMLElement>('.e26-srv-float', gridEl);
        floaters.forEach((el, i) => {
          const pattern = i % 3;
          const floatY = pattern === 0 ? -8 : pattern === 1 ? -12 : -6;
          const floatRot = pattern === 0 ? -0.45 : pattern === 1 ? 0.5 : -0.3;
          const duration = 3.0 + (i % 4) * 0.45;

          const tween = gsap.to(el, {
            y: floatY,
            rotation: floatRot,
            duration,
            delay: (i % 6) * 0.22,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          });

          const onEnter = () => tween.pause();
          const onLeave = () => tween.resume();
          el.addEventListener('mouseenter', onEnter);
          el.addEventListener('mouseleave', onLeave);
        });
      }

      ScrollTrigger.refresh();
    }, gridEl);

    return () => ctx.revert();
  }, [selectedSlug]);

  const handleCardTiltMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(card, {
      rotateY: px * 7,
      rotateX: -py * 7,
      y: -7,
      transformPerspective: 1000,
      duration: 0.35,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  const handleCardTiltLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    gsap.to(e.currentTarget, {
      rotateY: 0,
      rotateX: 0,
      y: 0,
      duration: 0.55,
      ease: 'elastic.out(1, 0.55)',
      overwrite: 'auto',
    });
  };

  const renderSubcategoryBox = (
    sub: ServiceSubcategory,
    idx: number,
    parent: ServiceCategory
  ) => (
    <div key={`${parent.id}-${sub.id}`} className="e26-srv-card">
      <div className="e26-srv-float will-change-transform">
        <button
          type="button"
          onClick={() => setSelectedSubcategory({ category: parent, subcategory: sub })}
          onMouseMove={handleCardTiltMove}
          onMouseLeave={handleCardTiltLeave}
          className="group flex w-full flex-col text-left will-change-transform focus:outline-none"
        >
          {/* Large Visual Preview Frame */}
          <div className="relative h-[290px] w-full overflow-hidden rounded-2xl border border-zinc-200/80 bg-zinc-900 shadow-lg shadow-zinc-900/10 transition-shadow duration-300 group-hover:border-zinc-300 group-hover:shadow-2xl group-hover:shadow-zinc-900/25 sm:h-[330px] lg:h-[360px]">
            <ServiceCardVisual category={parent} subcategory={sub} index={idx} />
          </div>

          {/* Black Bottom Bar Matching Reference Layout */}
          <div className="mt-3 flex w-full items-center justify-between gap-3 rounded-xl bg-zinc-950 px-5 py-3.5 text-white shadow-sm transition-all duration-300 group-hover:bg-black group-hover:shadow-md">
            <span className="font-heading text-base font-medium leading-snug tracking-wide sm:text-[17px]">
              {sub.title}
            </span>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-white text-zinc-950 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-rotate-12 group-hover:scale-110 group-hover:bg-green-400">
              <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white pt-24 text-zinc-950">
      {/* TOP BAND: Dynamic Floating Services Overview */}
      <section
        ref={heroRef}
        className="bg-arch-grid relative overflow-hidden border-b border-zinc-200 bg-zinc-50/70 pt-10 sm:pt-14"
      >
        {/* Ambient Floating Background Orbs */}
        <div className="e26-hero-orb-a pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-green-400/20 blur-3xl" />
        <div className="e26-hero-orb-b pointer-events-none absolute -bottom-28 left-1/4 h-80 w-80 rounded-full bg-sky-400/15 blur-3xl" />
        <div className="e26-hero-orb-c pointer-events-none absolute right-1/3 top-1/4 h-64 w-64 rounded-full bg-violet-400/12 blur-3xl" />

        <div className="relative mx-auto max-w-[1440px] px-5 pb-12 sm:px-8 lg:px-14 lg:pb-16">
          <div className="e26-srv-hero-item flex flex-wrap items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/90 px-3.5 py-1.5 font-mono text-xs uppercase tracking-widest text-green-700 shadow-sm backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              Services Overview · Mangaluru · Bangalore · Dubai
            </span>

            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-zinc-600 shadow-sm transition hover:border-zinc-400 hover:text-zinc-950"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Home
            </button>
          </div>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* LEFT: Editorial Headline + CTAs + Floating Domain Quick-Chips */}
            <div className="lg:col-span-7">
              <h1 className="e26-srv-hero-item font-heading text-4xl font-semibold leading-[1.06] tracking-tight text-zinc-950 sm:text-5xl lg:text-[3.75rem]">
                Complete IT, Software, Cybersecurity &amp;{' '}
                <span className="relative inline-block text-zinc-950">
                  Digital Growth Directory.
                  <svg
                    viewBox="0 0 420 18"
                    className="pointer-events-none absolute -bottom-2 left-0 h-3.5 w-full"
                    fill="none"
                  >
                    <motion.path
                      d="M4 12 C95 3, 215 15, 416 6"
                      stroke="#22c55e"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                      strokeDasharray={440}
                      initial={{ strokeDashoffset: 440 }}
                      animate={{ strokeDashoffset: 0 }}
                      transition={{ duration: 1.0, delay: 0.25, ease: 'easeOut' }}
                    />
                  </svg>
                </span>
              </h1>

              <p className="e26-srv-hero-item mt-6 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg">
                At E26 Media, we deliver end-to-end websites, custom software &amp; ERP systems, AI
                automation, digital marketing, enterprise cybersecurity, IT infrastructure, and smart
                office integration across Mangaluru, Bangalore &amp; Dubai.
              </p>

              {/* Hero CTAs */}
              <div className="e26-srv-hero-item mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() =>
                    document
                      .getElementById('valued-services')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-6 py-3.5 text-xs font-semibold text-white shadow-lg shadow-zinc-950/15 transition hover:-translate-y-0.5 hover:bg-green-600 sm:text-sm"
                >
                  <Sparkles className="h-4 w-4 text-green-400" />
                  Explore All {totalSubcategories} Services
                  <ArrowRight className="h-4 w-4" />
                </button>

                <a
                  href={`https://wa.me/918495901407?text=${encodeURIComponent(
                    'Hi E26 Media! I would like to discuss a project.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-6 py-3.5 text-xs font-semibold text-zinc-900 shadow-sm transition hover:-translate-y-0.5 hover:border-zinc-950 sm:text-sm"
                >
                  <Rocket className="h-4 w-4 text-green-600" />
                  Start a Build
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              {/* Floating Quick-Jump Capability Chips */}
              <div className="e26-srv-hero-item mt-8 flex flex-wrap gap-2">
                {SERVICE_CATEGORIES.slice(0, 4).map((cat, idx) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      onSelectService(cat.slug);
                      window.setTimeout(() => {
                        document
                          .getElementById('valued-services')
                          ?.scrollIntoView({ behavior: 'smooth' });
                      }, 80);
                    }}
                    className="e26-hero-chip inline-flex items-center gap-2 rounded-full border border-zinc-200/90 bg-white/90 px-3.5 py-1.5 text-xs font-medium text-zinc-700 shadow-sm backdrop-blur-sm transition hover:border-zinc-900 hover:bg-zinc-950 hover:text-white"
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: cat.accentColor }}
                    />
                    <span className="font-mono text-[10px] opacity-60">0{idx + 1}</span>
                    <span>{cat.shortTitle}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* RIGHT: Animated Floating Orbital Constellation + Live Auto-Cycling Domain Deck */}
            <div
              onMouseEnter={() => setHeroHovered(true)}
              onMouseLeave={() => setHeroHovered(false)}
              className="e26-srv-hero-item relative flex min-h-[370px] items-center justify-center lg:col-span-5"
            >
              {/* Rotating Outer Orbital Ring */}
              <div className="e26-hero-orbit-cw pointer-events-none absolute h-[340px] w-[340px] rounded-full border border-dashed border-zinc-300/80 sm:h-[390px] sm:w-[390px]">
                <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-green-500 shadow-[0_0_12px_rgba(34,197,94,0.8)]" />
                <span className="absolute bottom-8 right-6 h-2.5 w-2.5 rounded-full bg-sky-500 shadow-[0_0_10px_rgba(14,165,233,0.75)]" />
              </div>

              {/* Rotating Counter-Clockwise Inner Ring */}
              <div className="e26-hero-orbit-ccw pointer-events-none absolute h-[265px] w-[265px] rounded-full border border-zinc-200/90 sm:h-[300px] sm:w-[300px]">
                <span className="absolute -bottom-1 left-1/3 h-2.5 w-2.5 rounded-full bg-violet-500 shadow-[0_0_10px_rgba(139,92,246,0.75)]" />
              </div>

              {/* Floating Top-Right Telemetry Pill */}
              <div className="e26-hero-float-pill pointer-events-none absolute -top-1 right-0 z-20 hidden items-center gap-2 rounded-2xl border border-zinc-200 bg-white/95 px-3.5 py-2 shadow-lg shadow-zinc-900/10 backdrop-blur-md sm:inline-flex">
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-green-100 text-green-700">
                  <Cpu className="h-3.5 w-3.5" />
                </span>
                <div className="text-left">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-900">
                    {totalSubcategories} Services · 7 Domains
                  </p>
                  <p className="text-[10px] text-zinc-500">Full-Stack &amp; Infrastructure</p>
                </div>
              </div>

              {/* Floating Bottom-Left Speed / Uptime Pill */}
              <div className="e26-hero-float-pill pointer-events-none absolute -bottom-2 left-0 z-20 hidden items-center gap-2 rounded-2xl border border-zinc-200 bg-white/95 px-3.5 py-2 shadow-lg shadow-zinc-900/10 backdrop-blur-md sm:inline-flex">
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-sky-100 text-sky-700">
                  <ShieldCheck className="h-3.5 w-3.5" />
                </span>
                <div className="text-left">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-900">
                    180ms Edge · 99.9% SLA
                  </p>
                  <p className="text-[10px] text-zinc-500">India · UAE · Global</p>
                </div>
              </div>

              {/* Primary Obsidian Floating Spotlight Card (Cycles through 7 Domains) */}
              <div className="e26-srv-hero-card relative z-10 w-full max-w-md overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950 p-6 text-white shadow-[0_28px_70px_rgba(9,9,11,0.28)] sm:p-7">
                {/* Dynamic top accent bar */}
                <div
                  className="absolute inset-x-0 top-0 h-1 transition-colors duration-500"
                  style={{ backgroundColor: spotlightCategory.accentColor }}
                />

                {/* Subtle radial corner glow */}
                <div
                  className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-25 blur-2xl transition-colors duration-500"
                  style={{ backgroundColor: spotlightCategory.accentColor }}
                />

                <div className="relative z-10 flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-zinc-400">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="h-2 w-2 rounded-full animate-pulse"
                      style={{ backgroundColor: spotlightCategory.accentColor }}
                    />
                    Domain {spotlightCategory.number} / 07
                  </span>
                  <span className="rounded-full border border-zinc-800 bg-zinc-900 px-2.5 py-0.5 text-[10px] text-zinc-300">
                    {spotlightCategory.subcategories.length} Modules
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={spotlightCategory.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28 }}
                    className="relative z-10 mt-4"
                  >
                    <h2 className="font-heading text-xl font-bold leading-snug text-white sm:text-2xl">
                      {spotlightCategory.title}
                    </h2>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                      {spotlightCategory.headline}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {spotlightCategory.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-zinc-800 bg-zinc-900/90 px-2.5 py-1 font-mono text-[10px] text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        onSelectService(spotlightCategory.slug);
                        window.setTimeout(() => {
                          document
                            .getElementById('valued-services')
                            ?.scrollIntoView({ behavior: 'smooth' });
                        }, 80);
                      }}
                      className="mt-5 inline-flex w-full items-center justify-between rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-zinc-950 transition hover:bg-green-400"
                    >
                      <span>Filter {spotlightCategory.shortTitle} Modules</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </motion.div>
                </AnimatePresence>

                {/* Interactive Domain Switcher Dots */}
                <div className="relative z-10 mt-4 flex items-center justify-center gap-1.5 pt-1">
                  {SERVICE_CATEGORIES.map((cat, idx) => {
                    const isActiveDot = cat.id === spotlightCategory.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => {
                          if (activeService) onSelectService(null);
                          setHeroDomainIdx(idx);
                        }}
                        aria-label={`Preview ${cat.shortTitle}`}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          isActiveDot ? 'w-6 bg-green-400' : 'w-1.5 bg-zinc-700 hover:bg-zinc-500'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Continuous Floating Domain Ticker Ribbon along bottom of Hero */}
        <div className="border-t border-zinc-200/80 bg-white/85 py-3 backdrop-blur-md">
          <div className="animate-marquee flex items-center gap-6 px-4">
            {[...SERVICE_CATEGORIES, ...SERVICE_CATEGORIES].map((cat, idx) => (
              <button
                key={`${cat.id}-${idx}`}
                type="button"
                onClick={() => {
                  onSelectService(cat.slug);
                  window.setTimeout(() => {
                    document
                      .getElementById('valued-services')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }, 80);
                }}
                className="group inline-flex shrink-0 items-center gap-2.5 text-xs font-semibold text-zinc-600 transition hover:text-zinc-950"
              >
                <span
                  className="h-2 w-2 rounded-full transition-transform group-hover:scale-125"
                  style={{ backgroundColor: cat.accentColor }}
                />
                <span className="font-mono text-[11px] text-zinc-400">{cat.number}</span>
                <span>{cat.title}</span>
                <span className="rounded-full bg-zinc-100 px-2 py-0.5 font-mono text-[10px] text-zinc-500">
                  {cat.subcategories.length}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* MAIN DIRECTORY: Our Valued Services + Single-Row Horizontal Bar (All + 7 CEO Domains) + Showcase Boxes */}
      <section
        id="valued-services"
        className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20 lg:px-14"
      >
        {/* Heading */}
        <div className="mb-8 border-b border-zinc-200 pb-7">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-green-600">
            IT &amp; Digital Services Directory
          </p>
          <h2 className="mt-2 font-heading text-3xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
            Our Valued Services
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-zinc-600 sm:text-base">
            Filter horizontally across all 7 service categories or click any showcase box to explore deliverables and get started.
          </p>
        </div>

        {/* ENLARGED HORIZONTAL FILTER BAR: "All" + 7 Full Official Service Category Names */}
        <div
          aria-label="Service Categories"
          className="mb-12 rounded-3xl border border-zinc-200 bg-zinc-50/95 p-3 shadow-sm"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            {/* All Button */}
            <button
              type="button"
              onClick={() => onSelectService(null)}
              className={`relative inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold transition-colors ${
                activeService === null
                  ? 'text-white'
                  : 'bg-white text-zinc-800 hover:bg-zinc-100'
              }`}
            >
              {activeService === null && (
                <motion.span
                  layoutId="e26-active-filter-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-2xl bg-zinc-950 shadow-md shadow-zinc-900/15"
                />
              )}
              <LayoutGrid
                className={`relative z-10 h-4 w-4 ${
                  activeService === null ? 'text-green-400' : 'text-zinc-500'
                }`}
              />
              <span className="relative z-10">All</span>
              <span
                className={`relative z-10 rounded-full px-2.5 py-0.5 font-mono text-xs ${
                  activeService === null
                    ? 'bg-zinc-800 text-green-400'
                    : 'bg-zinc-100 text-zinc-500'
                }`}
              >
                {totalSubcategories}
              </span>
            </button>

            <div className="mx-0.5 hidden h-6 w-px bg-zinc-200 sm:block" />

            {/* 7 Official Categories with Full Names */}
            {SERVICE_CATEGORIES.map((service) => {
              const isSelected = activeService?.slug === service.slug;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => onSelectService(service.slug)}
                  className={`relative inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold transition-colors ${
                    isSelected
                      ? 'text-white'
                      : 'bg-white/80 text-zinc-700 hover:bg-white hover:text-zinc-950 hover:shadow-sm'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="e26-active-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-2xl bg-zinc-950 shadow-md shadow-zinc-900/15"
                    />
                  )}
                  <span
                    className="relative z-10 h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: service.accentColor }}
                  />
                  <span className="relative z-10">{service.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* FULL-WIDTH SHOWCASE BOXES AREA */}
        <div
          ref={showcaseGridRef}
          key={activeService ? activeService.slug : 'all-services'}
          className="space-y-14"
        >
          {/* Selected Service Overview Banner */}
          {activeService && (
            <div className="e26-srv-banner rounded-3xl border border-zinc-200 bg-zinc-50/80 p-7 sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-zinc-700">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: activeService.accentColor }}
                  />
                  {activeService.number} · {activeService.title}
                </span>
                <span className="rounded-full border border-zinc-200 bg-white px-3.5 py-1 font-mono text-xs text-zinc-600">
                  Timeline: {activeService.timelineEstimate}
                </span>
              </div>

              <h3 className="mt-4 font-heading text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
                {activeService.headline}
              </h3>

              <p className="mt-3 max-w-4xl text-sm leading-relaxed text-zinc-600 sm:text-base">
                {activeService.visionOverview}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200/80 pt-5">
                <div className="flex flex-wrap gap-2">
                  {activeService.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-zinc-200 bg-white px-3.5 py-1 font-mono text-xs text-zinc-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {relatedStudy && (
                  <button
                    type="button"
                    onClick={() => onSelectCaseStudy(relatedStudy)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-green-700 underline-offset-4 hover:underline sm:text-sm"
                  >
                    Proof: {relatedStudy.client} ({relatedStudy.metricValue}{' '}
                    {relatedStudy.metricLabel})
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Showcase Cards Grid */}
          {visibleCategories.map((category) => (
            <div key={category.id} className="e26-cat-section">
              {!activeService && (
                <div className="mb-6">
                  <div className="e26-cat-head flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: category.accentColor }}
                      />
                      <h3 className="font-heading text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
                        {category.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectService(category.slug)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2 text-xs font-semibold text-zinc-800 transition hover:border-zinc-950 hover:bg-zinc-950 hover:text-white"
                    >
                      Focus {category.shortTitle}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div
                    className="e26-cat-divider mt-3 h-[2px] w-full rounded-full opacity-35"
                    style={{
                      background: `linear-gradient(90deg, ${category.accentColor}, transparent 75%)`,
                    }}
                  />
                </div>
              )}

              <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                {category.subcategories.map((sub, idx) =>
                  renderSubcategoryBox(sub, idx, category)
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightweight Subcategory Detail Modal when clicking any showcase card */}
      <AnimatePresence>
        {selectedSubcategory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            onClick={() => setSelectedSubcategory(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-zinc-200 bg-white p-7 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedSubcategory(null)}
                aria-label="Close service details"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-zinc-100 text-zinc-700 transition hover:bg-zinc-950 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-zinc-500">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: selectedSubcategory.category.accentColor }}
                />
                {selectedSubcategory.category.title}
              </span>

              <h3 className="mt-3 pr-8 font-heading text-2xl font-semibold text-zinc-950">
                {selectedSubcategory.subcategory.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
                {selectedSubcategory.subcategory.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {selectedSubcategory.subcategory.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 font-mono text-xs text-zinc-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-zinc-100 pt-5">
                <a
                  href={`https://wa.me/918495901407?text=${encodeURIComponent(
                    `Hi E26 Media! I'd like to discuss ${selectedSubcategory.category.title} — ${selectedSubcategory.subcategory.title}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-zinc-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-600"
                >
                  <Rocket className="h-4 w-4 text-green-400" />
                  Enquire on WhatsApp
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    const slug = selectedSubcategory.category.slug;
                    setSelectedSubcategory(null);
                    onSelectService(slug);
                  }}
                  className="rounded-xl border border-zinc-200 px-4 py-3 text-sm font-semibold text-zinc-700 transition hover:border-zinc-950 hover:text-zinc-950"
                >
                  View Category
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
