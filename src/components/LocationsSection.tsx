import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface LocationsSectionProps {
  onWhiteActiveChange?: (isWhite: boolean) => void;
  darkBelow?: boolean;
}

interface BranchEntry {
  cityLabel: string;
  address: string;
  whatsapp: string;
  hours: string;
}

interface CountryGroup {
  country: string;
  branches: BranchEntry[];
}

// Easily update branch addresses, cities, or phone numbers here
const OFFICE_GROUPS: CountryGroup[] = [
  {
    country: 'INDIA',
    branches: [
      {
        cityLabel: 'Mangaluru (Head Office)',
        address:
          '5th Floor, Shalimar Complex, Near Old Ganesh Medical, Kanakanady, Mangaluru, Karnataka 575002',
        whatsapp: '+91 84959 01407',
        hours: '09:30 AM – 06:30 PM',
      },
      {
        cityLabel: 'Bangalore',
        address:
          '2nd Floor, 27th Main Road, HSR Layout Sector 1, Bengaluru, Karnataka 560102',
        whatsapp: '+91 73377 53124',
        hours: '09:30 AM – 06:30 PM',
      },
    ],
  },
  {
    country: 'UAE',
    branches: [
      {
        cityLabel: 'Dubai',
        address:
          'Office 408, Business Avenue Building, Port Saeed, Deira, Dubai, United Arab Emirates',
        whatsapp: '+971 50 482 9104',
        hours: '09:30 AM – 06:30 PM',
      },
    ],
  },
];

export const LocationsSection: React.FC<LocationsSectionProps> = ({
  onWhiteActiveChange,
  darkBelow = false,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isWhite, setIsWhite] = useState(false);
  const showWhite = isWhite && !darkBelow;

  // Trigger sudden Black -> White flip once section scrolls into full view
  useLayoutEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 55%',
        end: 'bottom 20%',
        onEnter: () => {
          setIsWhite(true);
          onWhiteActiveChange?.(true);
        },
        onLeaveBack: () => {
          setIsWhite(false);
          onWhiteActiveChange?.(false);
        },
        onEnterBack: () => {
          setIsWhite(true);
          onWhiteActiveChange?.(true);
        },
        onLeave: () => {
          setIsWhite(false);
          onWhiteActiveChange?.(false);
        },
      });
    }, el);

    return () => ctx.revert();
  }, [onWhiteActiveChange]);

  // Dotted 3D-style rotating globe canvas with enlarged India & UAE markers
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = 440;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    // Precompute spherical Fibonacci dot distribution
    const numDots = 720;
    const dots: { lat: number; lon: number; land: boolean }[] = [];
    const goldenRatio = (1 + Math.sqrt(5)) / 2;

    for (let i = 0; i < numDots; i++) {
      const y = 1 - (i / (numDots - 1)) * 2;
      const lat = Math.asin(y);
      const lon = ((2 * Math.PI * i) / goldenRatio) % (2 * Math.PI);
      const mask =
        Math.sin(lon * 2.2 + 0.5) * Math.cos(lat * 1.8) +
        0.45 * Math.cos(lon * 3.5 - lat * 2.1);
      dots.push({ lat, lon, land: mask > -0.08 });
    }

    let angle = 0.6;
    let animId = 0;

    const render = () => {
      ctx.clearRect(0, 0, size, size);
      const cx = size / 2;
      const cy = size / 2;
      const r = 180;

      angle += 0.0032;

      for (const dot of dots) {
        if (!dot.land) continue;
        const rotLon = dot.lon + angle;
        const x3d = Math.cos(dot.lat) * Math.sin(rotLon);
        const y3d = Math.sin(dot.lat);
        const z3d = Math.cos(dot.lat) * Math.cos(rotLon);

        if (z3d > -0.15) {
          const px = cx + x3d * r;
          const py = cy - y3d * r;
          const alpha = Math.max(0.14, (z3d + 0.15) * 0.75);
          ctx.beginPath();
          ctx.arc(px, py, z3d > 0.4 ? 2.6 : 1.8, 0, Math.PI * 2);
          ctx.fillStyle = showWhite
            ? `rgba(82, 82, 91, ${alpha})`
            : `rgba(212, 212, 216, ${alpha})`;
          ctx.fill();
        }
      }

      // Outer globe perimeter ring
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = showWhite ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.1)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Highlighted larger location pins & labels for India & UAE
      const pins = [
        { label: 'India', lat: 0.24, lon: 1.35 + angle },
        { label: 'UAE', lat: 0.43, lon: 0.96 + angle },
      ];

      for (const pin of pins) {
        const x3d = Math.cos(pin.lat) * Math.sin(pin.lon);
        const y3d = Math.sin(pin.lat);
        const z3d = Math.cos(pin.lat) * Math.cos(pin.lon);

        if (z3d > 0.05) {
          const px = cx + x3d * r;
          const py = cy - y3d * r;

          ctx.beginPath();
          ctx.arc(px, py, 13, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(22, 163, 74, 0.22)';
          ctx.fill();

          ctx.beginPath();
          ctx.arc(px, py, 6.5, 0, Math.PI * 2);
          ctx.fillStyle = '#16a34a';
          ctx.fill();

          ctx.font = '700 17px Manrope, sans-serif';
          ctx.fillStyle = showWhite ? '#09090b' : '#ffffff';
          ctx.fillText(pin.label, px + 14, py + 6);
        }
      }

      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [showWhite]);

  return (
    <section
      ref={sectionRef}
      id="locations"
      className={`relative flex min-h-screen w-full items-center overflow-hidden px-6 py-24 transition-colors duration-200 sm:px-10 lg:px-16 ${
        showWhite ? 'bg-white text-zinc-950' : 'bg-black text-white'
      }`}
    >
      <div className="mx-auto grid w-full max-w-7xl items-start gap-12 lg:grid-cols-12">
        {/* LEFT COLUMN: Larger Title, Intro & Enlarged Dotted Globe */}
        <div className="flex flex-col justify-between space-y-6 lg:col-span-5">
          <div>
            <h2 className="font-heading text-5xl font-medium leading-[1.04] tracking-tight sm:text-6xl lg:text-[4.25rem]">
              One Studio,
              <br />
              Two Nations.
            </h2>
            <p
              className={`mt-5 max-w-md text-base leading-relaxed transition-colors duration-200 sm:text-lg lg:text-xl ${
                showWhite ? 'text-zinc-600' : 'text-zinc-400'
              }`}
            >
              Engineering hubs open, ideas moving, and a growing map ahead. Drop by, say hello, and see what we&apos;re building.
            </p>
          </div>

          <div className="pt-2">
            <canvas
              ref={canvasRef}
              className="h-[340px] w-[340px] sm:h-[420px] sm:w-[420px]"
              aria-label="Global offices dotted globe showing India and UAE"
            />
          </div>
        </div>

        {/* RIGHT COLUMN: Single INDIA heading (Mangaluru + Bangalore below it) & UAE heading */}
        <div className="space-y-12 lg:col-span-7 lg:pl-10">
          {OFFICE_GROUPS.map((group) => (
            <div
              key={group.country}
              className={`border-b pb-10 last:border-b-0 transition-colors duration-200 ${
                showWhite ? 'border-zinc-200' : 'border-zinc-800'
              }`}
            >
              <h3 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
                {group.country}
              </h3>

              <div className="mt-6 space-y-8">
                {group.branches.map((branch) => (
                  <div key={branch.cityLabel} className="space-y-2.5 text-sm sm:text-base lg:text-lg">
                    <p className="font-mono text-xs font-semibold uppercase tracking-widest text-green-600 sm:text-sm">
                      {branch.cityLabel}
                    </p>

                    <div className="grid grid-cols-1 gap-1 sm:grid-cols-12">
                      <span
                        className={`font-semibold sm:col-span-3 ${
                          showWhite ? 'text-zinc-900' : 'text-zinc-200'
                        }`}
                      >
                        Address :
                      </span>
                      <span
                        className={`leading-relaxed sm:col-span-9 ${
                          showWhite ? 'text-zinc-600' : 'text-zinc-400'
                        }`}
                      >
                        {branch.address}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-1 sm:grid-cols-12">
                      <span
                        className={`font-semibold sm:col-span-3 ${
                          showWhite ? 'text-zinc-900' : 'text-zinc-200'
                        }`}
                      >
                        WhatsApp :
                      </span>
                      <a
                        href={`https://wa.me/${branch.whatsapp.replace(/[^0-9]/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`sm:col-span-9 transition-colors hover:text-green-600 ${
                          showWhite ? 'text-zinc-700' : 'text-zinc-300'
                        }`}
                      >
                        {branch.whatsapp}
                      </a>
                    </div>

                    <div className="grid grid-cols-1 gap-1 sm:grid-cols-12">
                      <span
                        className={`font-semibold sm:col-span-3 ${
                          showWhite ? 'text-zinc-900' : 'text-zinc-200'
                        }`}
                      >
                        Hours :
                      </span>
                      <span
                        className={`sm:col-span-9 ${
                          showWhite ? 'text-zinc-600' : 'text-zinc-400'
                        }`}
                      >
                        {branch.hours}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
