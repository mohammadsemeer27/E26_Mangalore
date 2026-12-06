import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_PAGES = 3;

export const StoryHorizontalSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      const getScrollDistance = () =>
        Math.max(0, track.scrollWidth - window.innerWidth);

      const horizontalTween = gsap.to(track, {
        x: () => -getScrollDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 0.75,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          snap: {
            snapTo: 1 / (TOTAL_PAGES - 1),
            duration: { min: 0.28, max: 0.6 },
            delay: 0.04,
            ease: 'power2.inOut',
          },
          end: () => `+=${getScrollDistance()}`,
        },
      });

      // Gentle GSAP floating motion on each centered story diagram
      gsap.to('.e26-story-diagram', {
        y: -10,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.35,
      });

      // Smooth scale/fade reveal when sliding into each full-screen page
      gsap.utils.toArray<HTMLElement>('.e26-story-page').forEach((page, idx) => {
        if (idx === 0) return;
        const inner = page.querySelector('.e26-page-content');
        if (!inner) return;
        gsap.fromTo(
          inner,
          { opacity: 0.35, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: page,
              containerAnimation: horizontalTween,
              start: 'left 80%',
              end: 'left 25%',
              scrub: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="our-story"
      className="relative h-screen w-full overflow-hidden bg-white text-zinc-950"
    >
      {/* 3 Full-Viewport Horizontal Story Pages */}
      <div ref={trackRef} className="flex h-full w-max items-stretch">
        {/* PAGE 1: ORIGIN STORY + STUDIO WORKSTATION DIAGRAM */}
        <article className="e26-story-page flex h-full w-screen shrink-0 flex-col justify-between px-6 pb-6 pt-20 sm:px-10 sm:pt-24 lg:px-16">
          <div className="e26-page-content mx-auto flex h-full w-full max-w-7xl flex-col justify-between">
            {/* Top 3-Column Editorial Row */}
            <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12">
              <div className="md:col-span-5">
                <h2 className="font-heading text-2xl font-normal uppercase leading-[1.12] tracking-tight text-zinc-950 sm:text-3xl lg:text-[2.35rem]">
                  WHAT BEGAN AS JUST ONE TEAM WRITING CLEAN CODE IN A SMALL OFFICE HAS GROWN INTO A FULL-STACK SOFTWARE &amp; AI COMPANY.
                </h2>
              </div>

              <div className="md:col-span-4 md:pl-4">
                <div className="font-heading text-xl font-normal uppercase leading-snug tracking-tight text-zinc-950 sm:text-2xl lg:text-[1.75rem]">
                  <p>2023:</p>
                  <p>ONE STUDIO.</p>
                  <p>CLEAN ARCHITECTURE.</p>
                  <p>ONE BOLD VISION.</p>
                </div>
              </div>

              <div className="md:col-span-3 md:pt-8">
                <p className="text-sm leading-relaxed text-zinc-700 sm:text-base">
                  Built in Mangaluru, Karnataka.
                  <br />
                  Our mission was simple:
                  <br />
                  Fixed quotes. Reliable code.
                  <br />
                  No bloated templates. Just systems that scale.
                </p>
              </div>
            </div>

            {/* Perfect Middle Centered Diagram */}
            <div className="flex flex-1 items-center justify-center py-2">
              <img
                src="/images/story1.jpg"
                alt="E26 Media software developer workstation illustration"
                className="e26-story-diagram h-auto max-h-[46vh] w-auto max-w-[90vw] object-contain mix-blend-multiply sm:max-h-[52vh] sm:max-w-[740px]"
              />
            </div>
          </div>
        </article>

        {/* PAGE 2: GLOBAL REACH STORY + WORLD GLOBE DIAGRAM */}
        <article className="e26-story-page flex h-full w-screen shrink-0 flex-col justify-between px-6 pb-6 pt-20 sm:px-10 sm:pt-24 lg:px-16">
          <div className="e26-page-content mx-auto flex h-full w-full max-w-7xl flex-col justify-between">
            {/* Top 3-Column Editorial Row */}
            <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12">
              <div className="md:col-span-3">
                <p className="font-heading text-6xl font-bold tracking-tight text-zinc-950 sm:text-7xl lg:text-[5.5rem]">
                  6+
                </p>
                <p className="mt-2 font-heading text-2xl font-normal text-zinc-900 sm:text-3xl">
                  Countries
                </p>
                <p className="mt-1.5 text-sm text-zinc-600 sm:text-base">
                  From Mangaluru to the World.
                </p>
              </div>

              <div className="md:col-span-5">
                <h3 className="font-heading text-2xl font-normal uppercase leading-tight tracking-tight text-zinc-950 sm:text-3xl lg:text-4xl">
                  WHILE OTHERS PLAYED IT SAFE WITH TEMPLATES, WE ENGINEERED. WHY?
                </h3>
              </div>

              <div className="md:col-span-4 md:pt-8">
                <p className="max-w-xs text-sm leading-relaxed text-zinc-700 sm:text-base lg:text-lg">
                  Because speed, reliability, and measurable ROI are the only language every business understands.
                </p>
              </div>
            </div>

            {/* Perfect Middle Centered Diagram */}
            <div className="flex flex-1 items-center justify-center py-2">
              <img
                src="/images/story2.jpg"
                alt="E26 Media global delivery world globe illustration"
                className="e26-story-diagram h-auto max-h-[46vh] w-auto max-w-[90vw] object-contain mix-blend-multiply sm:max-h-[52vh] sm:max-w-[740px]"
              />
            </div>
          </div>
        </article>

        {/* PAGE 3: IMPACT & BUILDERS STORY + CONNECTED SQUAD DIAGRAM */}
        <article className="e26-story-page flex h-full w-screen shrink-0 flex-col justify-between px-6 pb-6 pt-20 sm:px-10 sm:pt-24 lg:px-16">
          <div className="e26-page-content mx-auto flex h-full w-full max-w-7xl flex-col justify-between">
            {/* Top 3-Column Editorial Row */}
            <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12">
              <div className="md:col-span-4">
                <p className="font-heading text-base font-medium text-zinc-700 sm:text-lg">
                  100% Client-Centric
                </p>
                <p className="mt-1 font-heading text-6xl font-bold tracking-tight text-zinc-950 sm:text-7xl lg:text-[5.5rem]">
                  250+
                </p>
                <p className="mt-2 font-heading text-xl font-normal text-zinc-800 sm:text-2xl">
                  Projects Completed
                </p>
              </div>

              <div className="md:col-span-3 md:pt-8">
                <p className="max-w-[260px] text-sm leading-relaxed text-zinc-700 sm:text-base lg:text-lg">
                  We proved that great software works best when backed by speed and real data.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-end md:col-span-5 md:justify-end">
                <div>
                  <p className="font-heading text-6xl font-bold tracking-tight text-zinc-950 sm:text-7xl lg:text-[5.5rem]">
                    25+
                  </p>
                  <p className="mt-1 font-heading text-2xl font-normal uppercase tracking-wide text-zinc-900">
                    BUILDERS.
                  </p>
                </div>
                <p className="max-w-[230px] text-sm leading-relaxed text-zinc-600 sm:pb-1 sm:text-base">
                  Engineers, Designers &amp; AI Strategists Ready To Scale Your Brand.
                </p>
              </div>
            </div>

            {/* Perfect Middle Centered Diagram */}
            <div className="flex flex-1 items-center justify-center py-2">
              <img
                src="/images/story3.jpg"
                alt="E26 Media connected engineering and creative squad illustration"
                className="e26-story-diagram h-auto max-h-[46vh] w-auto max-w-[90vw] object-contain mix-blend-multiply sm:max-h-[54vh] sm:max-w-[780px]"
              />
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};
