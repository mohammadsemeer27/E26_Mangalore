import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const KineticStatement: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const leftSlide = useTransform(scrollYProgress, [0, 1], ['-10%', '8%']);
  const rightSlide = useTransform(scrollYProgress, [0, 1], ['10%', '-8%']);

  // Lightweight architectural node particle canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const nodes = Array.from({ length: 28 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > canvas.width) a.vx *= -1;
        if (a.y < 0 || a.y > canvas.height) a.vy *= -1;

        ctx.beginPath();
        ctx.arc(a.x, a.y, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(34, 197, 94, 0.45)';
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(34, 197, 94, ${0.15 * (1 - dist / 140)})`;
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[65vh] items-center justify-center overflow-hidden border-y border-zinc-800 bg-zinc-950 py-24 text-white"
    >
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" />

      <div className="relative z-10 flex w-full flex-col items-center justify-center gap-3 overflow-hidden px-4 text-center">
        <p className="mb-2 font-mono text-xs uppercase tracking-[0.25em] text-green-400">
          Not Just Pretty Templates
        </p>

        <motion.div style={{ x: leftSlide }} className="whitespace-nowrap">
          <span className="font-heading text-[clamp(2.8rem,8.5vw,7rem)] font-bold tracking-tighter text-white">
            Software-Engineered
          </span>
        </motion.div>

        <motion.div style={{ x: rightSlide }} className="whitespace-nowrap">
          <span className="font-heading text-[clamp(2.8rem,8.5vw,7rem)] font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-emerald-300 to-sky-400">
            Revenue-Focused.
          </span>
        </motion.div>
      </div>
    </section>
  );
};
