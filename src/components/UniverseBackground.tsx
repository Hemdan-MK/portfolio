import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  r: number;
  baseAlpha: number;
  speed: number;
  phase: number;
  tint: 'white' | 'red' | 'cyan';
}

export function UniverseBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const createStars = (count: number): Star[] =>
      Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.4 + 0.35,
        baseAlpha: Math.random() * 0.55 + 0.2,
        speed: Math.random() * 0.015 + 0.005,
        phase: Math.random() * Math.PI * 2,
        tint: i % 11 === 0 ? 'red' : i % 13 === 0 ? 'cyan' : 'white',
      }));

    let stars = createStars(Math.min(130, Math.floor((width * height) / 14000)));
    let rafId = 0;
    let time = 0;

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      stars = createStars(Math.min(130, Math.floor((width * height) / 14000)));
    };

    window.addEventListener('resize', handleResize);

    const render = () => {
      time += 1;
      ctx.clearRect(0, 0, width, height);

      const scrollOffset = window.scrollY * 0.08;

      for (const s of stars) {
        const twinkle =
          s.baseAlpha + Math.sin(time * s.speed + s.phase) * 0.25;
        const alpha = Math.max(0.08, Math.min(0.95, twinkle));
        const yPos = ((s.y - scrollOffset * (s.r * 0.5)) % height + height) % height;

        if (s.tint === 'red') {
          ctx.fillStyle = `rgba(229, 72, 44, ${alpha})`;
        } else if (s.tint === 'cyan') {
          ctx.fillStyle = `rgba(56, 189, 248, ${alpha})`;
        } else {
          ctx.fillStyle = `rgba(240, 237, 232, ${alpha})`;
        }

        ctx.beginPath();
        ctx.arc(s.x, yPos, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Twinkling starfield */}
      <canvas ref={canvasRef} className="h-full w-full opacity-75" />

      {/* Subtle deep-space nebula glows */}
      <div
        className="absolute -left-40 top-[10%] h-[520px] w-[520px] rounded-full blur-[140px]"
        style={{ background: 'radial-gradient(circle, rgba(229,72,44,0.11), transparent 70%)' }}
      />
      <div
        className="absolute -right-40 top-[42%] h-[560px] w-[560px] rounded-full blur-[150px]"
        style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.08), transparent 70%)' }}
      />
      <div
        className="absolute left-1/3 bottom-[12%] h-[460px] w-[460px] rounded-full blur-[140px]"
        style={{ background: 'radial-gradient(circle, rgba(229,72,44,0.08), transparent 70%)' }}
      />

      {/* Faint orbital ring graphic */}
      <svg
        viewBox="0 0 800 800"
        className="absolute -right-64 -top-64 h-[760px] w-[760px] opacity-[0.07]"
      >
        <circle
          cx="400"
          cy="400"
          r="340"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="6 10"
        />
        <circle
          cx="400"
          cy="400"
          r="240"
          fill="none"
          stroke="hsl(10, 74%, 52%)"
          strokeWidth="1"
          strokeDasharray="3 8"
        />
      </svg>
    </div>
  );
}
