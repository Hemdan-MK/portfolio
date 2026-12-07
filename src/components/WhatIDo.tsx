import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Cloud, Code2, Server } from 'lucide-react';
import { WHAT_I_DO } from '../data/portfolio';
import { ScrollRevealText } from './ScrollRevealText';

const ICONS = [Server, Code2, Cloud];

export function WhatIDo() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center'],
  });

  // 3D spatial scroll zoom
  const stageScale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const stageRotateX = useTransform(scrollYProgress, [0, 1], [6, 0]);

  return (
    <section
      ref={sectionRef}
      style={{ perspective: '1200px' }}
      className="mx-auto max-w-[1280px] px-6 py-24 md:px-10 md:py-32"
    >
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="section-label">What I do</p>
          <ScrollRevealText
            as="h2"
            text="Systems, interfaces & reliability."
            className="section-h2 mt-4 text-[var(--foreground)]"
          />
        </div>
      </div>

      <motion.div
        style={{ scale: stageScale, rotateX: stageRotateX }}
        className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3"
      >
        {WHAT_I_DO.map((item, idx) => {
          const Icon = ICONS[idx] ?? Server;
          return (
            <motion.article
              key={item.index}
              initial={{ y: 22 }}
              whileInView={{ y: 0 }}
              whileHover={{ y: -6, scale: 1.01 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)]/90 p-7 backdrop-blur-sm transition-colors duration-300 hover:border-[var(--primary)]/60"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 120 120"
                className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 opacity-[0.08] transition-opacity duration-300 group-hover:opacity-20"
              >
                <circle
                  cx="60"
                  cy="60"
                  r="46"
                  fill="none"
                  stroke="hsl(10, 74%, 52%)"
                  strokeWidth="1"
                  strokeDasharray="3 5"
                />
                <circle cx="24" cy="30" r="2" fill="hsl(10, 74%, 52%)" />
                <circle cx="96" cy="48" r="1.5" fill="currentColor" />
              </svg>

              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-code text-[var(--primary)]">
                    {item.index}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background)] text-[var(--primary)] transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-4 w-4" />
                  </span>
                </div>

                <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight text-[var(--foreground)]">
                  {item.title}
                </h3>

                <p className="mt-3 text-[16px] font-light leading-[1.7] text-[var(--muted-foreground)]">
                  {item.description}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-2 border-t border-[var(--border)] pt-5">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-[var(--border)] bg-[var(--background)] px-2.5 py-1 font-mono text-[11px] text-[var(--foreground)]/80"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          );
        })}
      </motion.div>
    </section>
  );
}
