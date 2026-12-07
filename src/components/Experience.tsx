import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'motion/react';
import { Briefcase, GraduationCap, Sparkles } from 'lucide-react';
import { EXPERIENCE_ROWS } from '../data/portfolio';
import { ScrollRevealText } from './ScrollRevealText';

// SVG curve coordinates for the 3 milestones along a smooth S-wave
const CURVE_PATH = 'M 100 72 C 260 18, 360 18, 500 58 C 640 98, 760 98, 900 52';
const NODE_POSITIONS = [
  { x: 100, y: 72 },
  { x: 500, y: 58 },
  { x: 900, y: 52 },
];

export function Experience() {
  const containerRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Animate the curvy SVG path from 0 -> 1 as the user scrolls
  const pathLength = useTransform(scrollYProgress, [0, 0.9], [0.05, 1]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (window.innerWidth < 1024) return;
    if (latest < 0.34) {
      setActiveIndex(0);
    } else if (latest < 0.68) {
      setActiveIndex(1);
    } else {
      setActiveIndex(2);
    }
  });

  const handleSelectStep = (idx: number) => {
    setActiveIndex(idx);
    if (!containerRef.current || window.innerWidth < 1024) return;
    const rect = containerRef.current.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollable = containerRef.current.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return;
    const targetProgress = idx === 0 ? 0.05 : idx === 1 ? 0.5 : 0.92;
    window.scrollTo({
      top: sectionTop + scrollable * targetProgress,
      behavior: 'smooth',
    });
  };

  const activeItem = EXPERIENCE_ROWS[activeIndex];
  const isExp = activeItem.type === 'experience';
  const ActiveIcon = isExp ? Briefcase : GraduationCap;

  return (
    <section
      ref={containerRef}
      id="experience"
      className="relative z-10 border-t border-[var(--border)] lg:min-h-[250vh]"
    >
      <div className="mx-auto flex max-w-[1280px] flex-col justify-center px-6 py-12 md:px-10 lg:sticky lg:top-0 lg:min-h-screen lg:py-6">
        {/* Header + Legend */}
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="section-label inline-flex items-center gap-2">
              <Sparkles className="h-3 w-3" />
              Experience &amp; Education
            </p>
            <ScrollRevealText
              as="h2"
              text="Where I've worked & studied."
              className="section-h2 mt-1.5 text-[var(--foreground)]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-4 font-mono-code">
            <span className="inline-flex items-center gap-2 text-[var(--foreground)]">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-full bg-[var(--primary)] shadow-[0_0_10px_hsl(10,74%,52%)]"
              />
              Experience
            </span>
            <span className="inline-flex items-center gap-2 text-[var(--foreground)]">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-full bg-[#38BDF8] shadow-[0_0_10px_#38BDF8]"
              />
              Education
            </span>
            <span className="rounded-full border border-[var(--border)] bg-[var(--card)] px-3 py-0.5 text-xs text-[var(--muted-foreground)]">
              0{activeIndex + 1} / 0{EXPERIENCE_ROWS.length}
            </span>
          </div>
        </div>

        {/* TOP PART: Animated Curvy Timeline with all 3 points */}
        <div className="mt-3.5 rounded-2xl border border-[var(--border)] bg-[var(--card)]/70 px-4 py-3 backdrop-blur-sm md:px-8 md:py-3.5">
          {/* Curvy SVG Track (Desktop / Tablet) */}
          <div className="relative hidden sm:block">
            <svg
              viewBox="0 0 1000 115"
              className="h-16 w-full overflow-visible md:h-20"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="timelineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="hsl(10, 74%, 52%)" />
                  <stop offset="50%" stopColor="#38BDF8" />
                  <stop offset="100%" stopColor="#38BDF8" />
                </linearGradient>
              </defs>

              {/* Base dashed orbit */}
              <path
                d={CURVE_PATH}
                fill="none"
                stroke="hsl(0, 0%, 22%)"
                strokeWidth="2"
                strokeDasharray="6 6"
              />

              {/* Animated scroll-driven curvy line */}
              <motion.path
                d={CURVE_PATH}
                fill="none"
                stroke="url(#timelineGrad)"
                strokeWidth="3"
                strokeLinecap="round"
                style={{ pathLength }}
              />

              {/* 3 Milestone Nodes on the curve */}
              {NODE_POSITIONS.map((pos, idx) => {
                const row = EXPERIENCE_ROWS[idx];
                const rowIsExp = row.type === 'experience';
                const selected = idx === activeIndex;
                const color = rowIsExp ? 'hsl(10, 74%, 52%)' : '#38BDF8';
                return (
                  <g
                    key={row.company}
                    onClick={() => handleSelectStep(idx)}
                    className="cursor-pointer"
                  >
                    {selected && (
                      <circle
                        cx={pos.x}
                        cy={pos.y}
                        r={16}
                        fill={color}
                        fillOpacity={0.18}
                      />
                    )}
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={selected ? 8 : 6}
                      fill="hsl(0, 0%, 6%)"
                      stroke={color}
                      strokeWidth={selected ? 3 : 2}
                    />
                  </g>
                );
              })}
            </svg>
          </div>

          {/* 3 Clickable Milestone Labels aligned underneath the curve */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-4">
            {EXPERIENCE_ROWS.map((row, idx) => {
              const selected = idx === activeIndex;
              const rowIsExp = row.type === 'experience';
              return (
                <button
                  key={row.company}
                  type="button"
                  onClick={() => handleSelectStep(idx)}
                  className={`rounded-xl border px-3.5 py-2 text-left transition-all duration-300 ${
                    selected
                      ? rowIsExp
                        ? 'border-[var(--primary)] bg-[var(--background)] shadow-[0_0_20px_rgba(229,72,44,0.14)]'
                        : 'border-[#38BDF8] bg-[var(--background)] shadow-[0_0_20px_rgba(56,189,248,0.14)]'
                      : 'border-transparent bg-transparent opacity-60 hover:border-[var(--border)] hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[10px] uppercase tracking-widest ${
                        rowIsExp ? 'text-[var(--primary)]' : 'text-[#38BDF8]'
                      }`}
                    >
                      {rowIsExp ? 'Experience' : 'Education'}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--muted-foreground)]">
                      {row.period}
                    </span>
                  </div>
                  <div className="mt-0.5 truncate font-display text-sm font-semibold text-[var(--foreground)]">
                    {row.company}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* BOTTOM PART: Full-Width 3D Slice Slider Details Card */}
        <div className="mt-3.5" style={{ perspective: '1200px' }}>
          <AnimatePresence mode="wait">
            <motion.article
              key={activeItem.company}
              initial={{
                opacity: 0,
                y: 22,
                scale: 0.97,
                rotateX: 5,
                clipPath: 'inset(0 0 14% 0 round 16px)',
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
                rotateX: 0,
                clipPath: 'inset(0 0 0% 0 round 16px)',
              }}
              exit={{
                opacity: 0,
                y: -18,
                scale: 0.98,
                rotateX: -4,
                clipPath: 'inset(14% 0 0 0 round 16px)',
              }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className={`relative overflow-hidden rounded-2xl border bg-[var(--card)]/90 p-5 backdrop-blur-sm md:p-6 ${
                isExp
                  ? 'border-[var(--primary)]/50 shadow-[0_0_40px_rgba(229,72,44,0.08)]'
                  : 'border-[#38BDF8]/50 shadow-[0_0_40px_rgba(56,189,248,0.08)]'
              }`}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 200 200"
                className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 opacity-15"
              >
                <circle
                  cx="100"
                  cy="100"
                  r="80"
                  fill="none"
                  stroke={isExp ? 'hsl(10, 74%, 52%)' : '#38BDF8'}
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />
                <circle
                  cx="100"
                  cy="100"
                  r="50"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </svg>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-lg border bg-[var(--background)] ${
                      isExp
                        ? 'border-[var(--primary)]/50 text-[var(--primary)]'
                        : 'border-[#38BDF8]/50 text-[#38BDF8]'
                    }`}
                  >
                    <ActiveIcon className="h-4 w-4" />
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                      isExp
                        ? 'bg-[var(--primary)]/15 text-[var(--primary)]'
                        : 'bg-[#38BDF8]/15 text-[#38BDF8]'
                    }`}
                  >
                    {isExp ? 'Experience' : 'Education'}
                  </span>
                </div>

                <span className="font-mono text-xs text-[var(--muted-foreground)]">
                  {activeItem.period}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--foreground)] md:text-2xl">
                  {activeItem.role}
                </h3>
                <span
                  className={`text-sm font-medium md:text-base ${
                    isExp ? 'text-[var(--primary)]' : 'text-[#38BDF8]'
                  }`}
                >
                  {activeItem.company}
                </span>
              </div>

              <p className="mt-0.5 font-mono text-xs text-[var(--muted-foreground)]">
                {activeItem.platform}
              </p>

              <p className="mt-2.5 text-[14px] font-light leading-[1.55] text-[var(--foreground)]/90">
                {activeItem.summary}
              </p>

              <ul className="mt-3.5 grid grid-cols-1 gap-2.5 border-t border-[var(--border)] pt-3.5 md:grid-cols-2 md:gap-4">
                {activeItem.highlights.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2 text-[13px] font-light leading-[1.45] text-[var(--muted-foreground)]"
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                        isExp ? 'bg-[var(--primary)]' : 'bg-[#38BDF8]'
                      }`}
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-3.5 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-3">
                {activeItem.stack.split(' · ').map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[var(--border)] bg-[var(--background)] px-2 py-0.5 font-mono text-[11px] text-[var(--foreground)]/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
