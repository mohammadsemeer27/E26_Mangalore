import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Terminal,
  Bot,
  ShoppingCart,
  Search,
  Award,
  Code2,
  Cpu,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';

interface ShowreelVideoEngineProps {
  /** Normalized progress 0..1 across the 7 showreel scenes */
  progress: number;
  /** Whether the video is currently in the small hero box vs expanded fullscreen */
  isMini: boolean;
  /** Whether auto-play loop is paused by user click */
  isPaused: boolean;
}

const CONFETTI_COLORS = ['#16a34a', '#0ea5e9', '#f59e0b', '#8b5cf6', '#ec4899'];

export const ShowreelVideoEngine: React.FC<ShowreelVideoEngineProps> = ({
  progress,
  isMini,
  isPaused,
}) => {
  const confettiCanvasRef = useRef<HTMLCanvasElement>(null);

  // Determine active scene (0..6)
  const sceneIndex = Math.min(
    6,
    Math.max(
      0,
      progress < 0.13
        ? 0
        : progress < 0.25
        ? 1
        : progress < 0.37
        ? 2
        : progress < 0.53
        ? 3
        : progress < 0.69
        ? 4
        : progress < 0.84
        ? 5
        : 6
    )
  );

  // Sub-beat for Scene 1 kinetic flashes
  const flashWord =
    progress < 0.17 ? 'ENGINEERED' : progress < 0.21 ? 'FEARLESS CODE' : 'GOING GLOBAL';

  // Animated confetti canvas for Scene 6 (Results)
  useEffect(() => {
    if (sceneIndex !== 6) return;
    const canvas = confettiCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const resize = () => {
      canvas.width = canvas.offsetWidth || 640;
      canvas.height = canvas.offsetHeight || 360;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: isMini ? 22 : 55 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      w: (isMini ? 4 : 8) + Math.random() * 6,
      h: (isMini ? 2 : 4) + Math.random() * 5,
      vx: (Math.random() - 0.5) * 1.4,
      vy: 1 + Math.random() * 2.2,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.1,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (!isPaused) {
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;
          p.rot += p.vrot;
          if (p.y > canvas.height + 20) {
            p.y = -15;
            p.x = Math.random() * canvas.width;
          }
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
        }
      }
      animId = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [sceneIndex, isMini, isPaused]);

  return (
    <div className="relative h-full w-full select-none overflow-hidden bg-zinc-950">
      <AnimatePresence mode="wait">
        {/* SCENE 0: Dark Brand Intro (E26 Media.) */}
        {sceneIndex === 0 && (
          <motion.div
            key="scene-0"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.35 }}
            className="flex h-full w-full flex-col items-center justify-center bg-black px-6 text-center text-white"
          >
            <div className="flex items-center gap-2 sm:gap-3">
              <span
                className={`font-heading font-bold tracking-tight text-white ${
                  isMini ? 'text-2xl sm:text-3xl' : 'text-5xl sm:text-7xl md:text-8xl'
                }`}
              >
                E26 Media<span className="text-green-500">.</span>
              </span>
            </div>
            {!isMini && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="mt-4 font-mono text-xs uppercase tracking-[0.3em] text-zinc-400 sm:text-sm"
              >
                Software · Web · Mobile · AI Studio
              </motion.p>
            )}
          </motion.div>
        )}

        {/* SCENE 1: Kinetic Full-Screen Typography Flashes */}
        {sceneIndex === 1 && (
          <motion.div
            key={`scene-1-${flashWord}`}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.08 }}
            transition={{ duration: 0.25 }}
            className="flex h-full w-full items-center justify-center bg-black px-6 text-center text-white"
          >
            <h2
              className={`font-heading font-bold uppercase leading-[0.95] tracking-tight ${
                isMini ? 'text-xl sm:text-2xl' : 'text-5xl sm:text-7xl md:text-8xl'
              }`}
            >
              {flashWord === 'GOING GLOBAL' ? (
                <>
                  GOING
                  <br />
                  <span className="text-green-400">GLOBAL</span>
                </>
              ) : (
                flashWord
              )}
            </h2>
          </motion.div>
        )}

        {/* SCENE 2: White Editorial Statement (ROOTED IN KARNATAKA -> SHIPPING GLOBAL) */}
        {sceneIndex === 2 && (
          <motion.div
            key="scene-2"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.35 }}
            className="flex h-full w-full items-center justify-center bg-white px-6 text-center"
          >
            <h2
              className={`font-heading font-semibold uppercase leading-tight tracking-tight text-zinc-950 ${
                isMini ? 'text-lg sm:text-2xl' : 'text-4xl sm:text-6xl md:text-8xl'
              }`}
            >
              ROOTED IN <span className="text-green-600">KARNATAKA.</span>
            </h2>
          </motion.div>
        )}

        {/* SCENE 3: Software Studio Engineering Live Motion Clip */}
        {sceneIndex === 3 && (
          <motion.div
            key="scene-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-zinc-900 via-emerald-950/70 to-zinc-950 text-white"
          >
            {/* Animated studio code stream background */}
            <div className="pointer-events-none absolute inset-0 grid grid-cols-3 gap-3 p-4 opacity-35">
              {[0, 1, 2].map((col) => (
                <motion.div
                  key={col}
                  animate={isPaused ? {} : { y: col % 2 === 0 ? [-20, 20, -20] : [20, -20, 20] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  className="rounded-xl border border-emerald-500/20 bg-zinc-950/80 p-3 font-mono text-[10px] text-emerald-300"
                >
                  <div className="mb-2 flex items-center gap-1.5 text-zinc-400">
                    <Code2 className="h-3 w-3 text-green-400" />
                    <span>sprint_0{col + 1}.tsx</span>
                  </div>
                  <div className="space-y-1.5 opacity-80">
                    <div className="h-1.5 w-4/5 rounded bg-emerald-500/40" />
                    <div className="h-1.5 w-3/5 rounded bg-sky-500/40" />
                    <div className="h-1.5 w-full rounded bg-zinc-700" />
                    <div className="h-1.5 w-2/3 rounded bg-emerald-400/50" />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Foreground Bold Studio Overlay */}
            <div className="relative z-10 px-6 text-center">
              <div className="mx-auto mb-2 inline-flex items-center gap-1.5 rounded-full bg-green-500/20 px-3 py-1 font-mono text-[10px] text-green-300 backdrop-blur">
                <Terminal className="h-3 w-3" />
                MANGALORE · BANGALORE STUDIO
              </div>
              <h2
                className={`font-heading font-bold leading-none tracking-tight text-white drop-shadow-2xl ${
                  isMini ? 'text-2xl sm:text-3xl' : 'text-5xl sm:text-7xl md:text-8xl'
                }`}
              >
                Fearless
                <br />
                Engineers
              </h2>
            </div>
          </motion.div>
        )}

        {/* SCENE 4: Live Client Software & AI Clips (MMART POS + Floriva AI) */}
        {sceneIndex === 4 && (
          <motion.div
            key="scene-4"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-950 via-zinc-900 to-emerald-950 p-4 sm:p-10 text-white"
          >
            <div
              className={`grid w-full max-w-5xl items-center gap-4 ${
                isMini ? 'grid-cols-2 gap-2' : 'md:grid-cols-2 md:gap-8'
              }`}
            >
              {/* MMART POS Live Card */}
              <div className="relative overflow-hidden rounded-2xl border border-emerald-500/30 bg-zinc-950/90 p-3 sm:p-6 shadow-2xl">
                <motion.div
                  animate={isPaused ? {} : { top: ['5%', '90%', '5%'] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                  className="pointer-events-none absolute left-0 right-0 h-0.5 bg-emerald-400 shadow-[0_0_12px_#34d399]"
                />
                <div className="flex items-center gap-2 text-emerald-400">
                  <ShoppingCart className={isMini ? 'h-3.5 w-3.5' : 'h-5 w-5'} />
                  <span className={`font-mono font-semibold ${isMini ? 'text-[9px]' : 'text-xs'}`}>
                    MMART ERP &amp; POS
                  </span>
                </div>
                <p
                  className={`mt-2 font-heading font-bold ${
                    isMini ? 'text-sm' : 'text-2xl sm:text-3xl'
                  }`}
                >
                  ₹1,840 · Synced
                </p>
                {!isMini && (
                  <p className="mt-2 text-xs sm:text-sm text-zinc-400">
                    Real-time inventory DB &amp; instant GST billing replacing spreadsheets.
                  </p>
                )}
              </div>

              {/* Floriva AI Bot Live Card */}
              <div className="rounded-2xl border border-rose-500/30 bg-zinc-950/90 p-3 sm:p-6 shadow-2xl">
                <div className="flex items-center justify-between text-rose-400">
                  <div className="flex items-center gap-2">
                    <Bot className={isMini ? 'h-3.5 w-3.5' : 'h-5 w-5'} />
                    <span className={`font-mono font-semibold ${isMini ? 'text-[9px]' : 'text-xs'}`}>
                      FLORIVA AI (AU)
                    </span>
                  </div>
                  <Cpu className="h-3.5 w-3.5 animate-pulse" />
                </div>
                <p
                  className={`mt-2 font-heading font-bold ${
                    isMini ? 'text-sm' : 'text-2xl sm:text-3xl'
                  }`}
                >
                  24/7 WhatsApp Bot
                </p>
                {!isMini && (
                  <p className="mt-2 text-xs sm:text-sm text-zinc-400">
                    Python + OpenAI LLM resolving international floral orders in 0.9s.
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* SCENE 5: SEO & Live Search Visibility Motion Clip (Clean White SERP Zoom) */}
        {sceneIndex === 5 && (
          <motion.div
            key="scene-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="flex h-full w-full items-center justify-center bg-white px-4 sm:px-12 text-zinc-950"
          >
            <div className="w-full max-w-3xl space-y-3 sm:space-y-5">
              {/* Simulated Search Bar */}
              <div className="flex items-center gap-2.5 rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2 shadow-sm">
                <Search className="h-4 w-4 text-green-600" />
                <span className={`font-mono text-zinc-700 ${isMini ? 'text-[10px]' : 'text-sm'}`}>
                  best software &amp; digital growth partner karnataka
                </span>
              </div>

              {/* Highlighted #1 Result */}
              <motion.div
                initial={{ scale: 0.96 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.4 }}
                className="rounded-2xl border border-green-200 bg-green-50/40 p-3 sm:p-6 shadow-md"
              >
                <p className={`font-mono text-green-700 ${isMini ? 'text-[8px]' : 'text-xs'}`}>
                  e26media.com › case-studies › live-production
                </p>
                <h3
                  className={`mt-1 font-heading font-semibold text-indigo-700 ${
                    isMini ? 'text-xs sm:text-sm' : 'text-xl sm:text-3xl'
                  }`}
                >
                  CleanPro &amp; Abrar Caterers — #1 Local Search &amp; +140% Leads
                </h3>
                {!isMini && (
                  <p className="mt-2 text-sm text-zinc-600">
                    SEO-ready React &amp; Next.js builds engineered for 180ms load times, Google Ads, and Meta conversion tracking.
                  </p>
                )}
                <div className="mt-2 flex items-center gap-2 font-mono text-[10px] text-green-700">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Verified Production Rankings · 320% Target ROI</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}

        {/* SCENE 6: Results Climax (Confetti + Trophy + 90 Days / Power) */}
        {sceneIndex === 6 && (
          <motion.div
            key="scene-6"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-white via-sky-50 to-emerald-50 px-5 sm:px-12 text-zinc-950"
          >
            <canvas
              ref={confettiCanvasRef}
              className="pointer-events-none absolute inset-0 h-full w-full"
            />

            <div
              className={`relative z-10 flex w-full max-w-5xl items-center justify-between gap-4 ${
                isMini ? 'px-2' : 'flex-col text-center md:flex-row md:text-left'
              }`}
            >
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-3 py-1 font-mono text-[10px] font-semibold text-green-700">
                  <Sparkles className="h-3 w-3" /> E26 IMPACT DELIVERED
                </div>
                <h2
                  className={`mt-2 font-heading font-extrabold leading-[0.95] tracking-tight text-zinc-950 ${
                    isMini ? 'text-xl sm:text-2xl' : 'text-5xl sm:text-7xl md:text-8xl'
                  }`}
                >
                  Results
                  {!isMini && (
                    <>
                      <br />
                      <span className="text-green-600">That Scale.</span>
                    </>
                  )}
                </h2>
                {!isMini && (
                  <p className="mt-3 font-mono text-sm font-semibold text-zinc-600">
                    180ms Latency · +140% Conversions · 320% ROI Focus
                  </p>
                )}
              </div>

              <motion.div
                animate={isPaused ? {} : { y: [-5, 5, -5], rotate: [-2, 2, -2] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                className={`flex shrink-0 items-center justify-center rounded-3xl bg-gradient-to-br from-amber-300 via-amber-400 to-amber-600 text-zinc-950 shadow-2xl shadow-amber-500/30 ${
                  isMini ? 'h-14 w-14 rounded-2xl' : 'h-36 w-36 sm:h-48 sm:w-48'
                }`}
              >
                <Award className={isMini ? 'h-8 w-8' : 'h-20 w-20 sm:h-24 sm:w-24'} />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
