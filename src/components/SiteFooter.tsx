import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  Rocket,
  CheckCircle2,
  Send,
} from 'lucide-react';

interface SiteFooterProps {
  onDarkActiveChange?: (isDark: boolean) => void;
}

const EXPLORE_LINKS = [
  { label: 'Hero & Showreel', href: '#hero' },
  { label: 'Milestones', href: '#milestones' },
  { label: 'Our Story', href: '#our-story' },
  { label: 'Brands & Systems', href: '#brands-work' },
  { label: 'Featured Builds', href: '#featured-work' },
  { label: 'What We Deliver', href: '#what-we-deliver' },
  { label: 'Global Hubs', href: '#locations' },
];

const CAPABILITY_LINKS = [
  'Website Development',
  'Software & ERP Systems',
  'Mobile App Development',
  'AI & Automation',
  'Cloud & DevOps',
  'UI/UX & Brand Systems',
  'SEO & Digital Growth',
];

const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://www.instagram.com/e26media' },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/e26-media-production-private-limited/',
  },
  { label: 'GitHub', href: 'https://github.com/e26media' },
  { label: 'X', href: 'https://x.com/e26media' },
  { label: 'Facebook', href: 'https://www.facebook.com/share/1GhoNgokFj/' },
];

export const SiteFooter: React.FC<SiteFooterProps> = ({ onDarkActiveChange }) => {
  const footerRef = useRef<HTMLElement>(null);
  const [quickEmail, setQuickEmail] = useState('');
  const [quickNote, setQuickNote] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const el = footerRef.current;
    if (!el || !onDarkActiveChange) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        onDarkActiveChange(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [onDarkActiveChange]);

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickEmail.trim()) return;
    setSent(true);
  };

  const whatsappHref = `https://wa.me/918495901407?text=${encodeURIComponent(
    `Hi E26 Media! (${quickEmail || 'Website Visitor'}) — ${
      quickNote || 'I would like to start a build with your team.'
    }`
  )}`;

  return (
    <footer
      ref={footerRef}
      id="footer"
      className="relative overflow-hidden border-t border-zinc-900 bg-black text-white"
    >
      {/* Top Callout Strip */}
      <div className="mx-auto max-w-7xl px-6 pt-20 sm:px-10 lg:px-12">
        <div className="flex flex-col justify-between gap-8 border-b border-zinc-900 pb-14 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950 px-3.5 py-1 font-mono text-[11px] uppercase tracking-widest text-green-400">
              <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              MANGALURU · BANGALORE · DUBAI
            </div>
            <h2 className="mt-5 font-heading text-3xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
              Have a software, web, or AI idea? Let&apos;s ship it.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-green-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-green-500"
            >
              <Rocket className="h-4 w-4" />
              Start a Build
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Scroll back to top"
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-950 px-4 py-3.5 text-xs font-semibold text-zinc-300 transition hover:border-zinc-600 hover:text-white"
            >
              Top <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Main 4-Column Footer Directory */}
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand + Quick Ping Form */}
          <div className="space-y-6 lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white font-heading text-sm font-bold text-zinc-950">
                E26
              </div>
              <div>
                <p className="font-heading text-xl font-bold tracking-tight text-white">
                  E26 Media<span className="text-green-500">.</span>
                </p>
                <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                  Private Limited
                </p>
              </div>
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
              E26 Media builds custom websites, business ERP/POS software, mobile apps, AI automation, and digital growth engines across India, UAE &amp; worldwide.
            </p>

            {/* Quick Project Ping */}
            <div className="rounded-2xl border border-zinc-900 bg-zinc-950/90 p-4">
              {sent ? (
                <div className="flex items-center justify-between gap-3 py-2 text-xs text-green-400">
                  <span className="inline-flex items-center gap-2 font-medium">
                    <CheckCircle2 className="h-4 w-4" />
                    Ready! Continue on WhatsApp or email hr@e26media.com.
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setQuickEmail('');
                      setQuickNote('');
                    }}
                    className="text-zinc-400 underline hover:text-white"
                  >
                    Reset
                  </button>
                </div>
              ) : (
                <form onSubmit={handleQuickSubmit} className="space-y-2.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    Quick Callback / Quote Ping
                  </p>
                  <input
                    type="email"
                    required
                    value={quickEmail}
                    onChange={(e) => setQuickEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full rounded-xl border border-zinc-800 bg-black px-3.5 py-2 text-xs text-white placeholder-zinc-600 focus:border-green-500 focus:outline-none"
                  />
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={quickNote}
                      onChange={(e) => setQuickNote(e.target.value)}
                      placeholder="Website, ERP, App, or AI..."
                      className="w-full rounded-xl border border-zinc-800 bg-black px-3.5 py-2 text-xs text-white placeholder-zinc-600 focus:border-green-500 focus:outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="Send quick ping"
                      className="inline-flex shrink-0 items-center justify-center rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-green-400"
                    >
                      <Send className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Column 2: Explore */}
          <div className="lg:col-span-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500">
              Explore
            </p>
            <ul className="mt-5 space-y-3 text-sm">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-zinc-300 transition-colors hover:text-green-400"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Capabilities */}
          <div className="lg:col-span-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500">
              Capabilities
            </p>
            <ul className="mt-5 space-y-3 text-sm">
              {CAPABILITY_LINKS.map((cap) => (
                <li key={cap}>
                  <a
                    href="#what-we-deliver"
                    className="text-zinc-300 transition-colors hover:text-green-400"
                  >
                    {cap}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Direct Contact & Offices */}
          <div className="space-y-5 lg:col-span-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500">
              Direct Desk
            </p>

            <div className="space-y-3.5 text-sm text-zinc-300">
              <a
                href="mailto:hr@e26media.com"
                className="flex items-center gap-2.5 transition-colors hover:text-green-400"
              >
                <Mail className="h-4 w-4 shrink-0 text-green-500" />
                <span>hr@e26media.com</span>
              </a>

              <a
                href="tel:+918495901407"
                className="flex items-center gap-2.5 transition-colors hover:text-green-400"
              >
                <Phone className="h-4 w-4 shrink-0 text-green-500" />
                <span>+91 84959 01407 · +91 73377 53124</span>
              </a>

              <div className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />
                <span>
                  5th Floor, Shalimar Complex, Kanakanady, Mangaluru, Karnataka 575002
                  <br />
                  Mon – Sat: 9:30 AM – 6:30 PM
                </span>
              </div>
            </div>

            <div className="pt-2">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                Connect
              </p>
              <div className="flex flex-wrap gap-2">
                {SOCIAL_LINKS.map((soc) => (
                  <a
                    key={soc.label}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-zinc-800 bg-zinc-950 px-3 py-1.5 text-xs text-zinc-300 transition hover:border-green-500/60 hover:text-white"
                  >
                    {soc.label}
                    <ArrowUpRight className="h-3 w-3 text-zinc-500" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Oversized Subtle Brand Wordmark */}
        <div className="select-none overflow-hidden border-t border-zinc-900/90 pt-8 text-center">
          <p className="font-heading text-[clamp(3.2rem,13vw,11rem)] font-bold leading-[0.88] tracking-tighter text-zinc-900">
            E26 MEDIA<span className="text-green-950">.</span>
          </p>
        </div>

        {/* Copyright Row */}
        <div className="flex flex-col items-center justify-between gap-3 py-6 text-xs text-zinc-500 sm:flex-row">
          <p>© {new Date().getFullYear()} E26 Media Private Limited. All rights reserved.</p>
          <p className="font-mono text-[11px] text-zinc-600">
            Engineered in Mangaluru &amp; Bangalore · Shipping Worldwide
          </p>
        </div>
      </div>

      {/* Bottom 4-Color Spectrum Strip matching Hero */}
      <div className="grid h-1.5 w-full grid-cols-4">
        <div className="bg-amber-400" />
        <div className="bg-green-500" />
        <div className="bg-sky-500" />
        <div className="bg-violet-500" />
      </div>
    </footer>
  );
};
