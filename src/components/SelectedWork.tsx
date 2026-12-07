import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { BRAND, SELECTED_WORK, type ProjectItem } from '../data/portfolio';
import { ScrollRevealText } from './ScrollRevealText';

function ProjectVisual({
  project,
  scrollYProgress,
}: {
  project: ProjectItem;
  scrollYProgress: MotionValue<number>;
}) {
  // Smooth scroll-driven vertical pan for the long CodeBattle screenshot
  const longImageY = useTransform(scrollYProgress, [0.08, 0.88], ['0%', '-62%']);

  if (project.mediaType === 'video') {
    return (
      <video
        src={project.mediaSrc}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-label={project.alt}
        className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
      />
    );
  }

  if (project.mediaType === 'long-image') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[hsl(0,0%,6%)]">
        <motion.img
          src={project.mediaSrc}
          alt={project.alt}
          style={{ y: longImageY }}
          className="w-full object-cover object-top transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <img
      src={project.mediaSrc}
      alt={project.alt}
      className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
    />
  );
}

export function SelectedWork() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Parallax offsets for staggered 2-column grid
  const leftColY = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const rightColY = useTransform(scrollYProgress, [0, 1], [-16, 20]);

  return (
    <section
      ref={sectionRef}
      id="work"
      style={{ perspective: '1200px' }}
      className="mx-auto max-w-[1280px] border-t border-[var(--border)] px-6 py-24 md:px-10 md:py-32"
    >
      <p className="section-label">Selected work</p>
      <ScrollRevealText
        as="h2"
        text="Things I've built."
        className="section-h2 mt-4 text-[var(--foreground)]"
      />

      <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2">
        {SELECTED_WORK.map((project, idx) => (
          <motion.a
            key={project.id}
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="project"
            style={{ y: idx === 1 ? rightColY : leftColY }}
            initial={{ scale: 0.96 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            className="group block"
          >
            <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--card)]">
              <ProjectVisual project={project} scrollYProgress={scrollYProgress} />
            </div>

            <div className="mt-5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-2xl font-semibold tracking-tight text-[var(--foreground)] transition-colors group-hover:text-[var(--primary)]">
                  {project.title}
                </h3>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--muted-foreground)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--primary)]" />
              </div>
              <p className="mt-2 font-mono-code text-[var(--primary)]">
                {project.stack}
              </p>
              <p className="mt-3 text-[16px] font-light leading-[1.65] text-[var(--muted-foreground)]">
                {project.result}
              </p>
            </div>
          </motion.a>
        ))}
        {/* Cell 4 (bottom-right on 2x2, 4th on mobile 1x4): GitHub & LinkedIn project links */}
        <motion.div
          style={{ y: rightColY }}
          initial={{ scale: 0.96 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, delay: 0.24 }}
          className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--card)]/75 p-7 backdrop-blur-sm md:p-8"
        >
          <div>
            <p className="section-label">More work</p>
            <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[var(--foreground)] md:text-3xl">
              Explore more builds &amp; code.
            </h3>
            <p className="mt-3 text-[16px] font-light leading-[1.65] text-[var(--muted-foreground)]">
              Browse additional repositories, backend experiments, and full project breakdowns on GitHub and LinkedIn.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={BRAND.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--background)] px-6 py-3 font-mono-code text-[var(--foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
            >
              <span>More on GitHub</span>
              <ArrowUpRight className="h-4 w-4 text-[var(--primary)]" />
            </a>

            <a
              href={BRAND.linkedinProjectsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--background)] px-6 py-3 font-mono-code text-[var(--foreground)] transition-colors hover:border-[#38BDF8] hover:text-[#38BDF8]"
            >
              <span>All Projects on LinkedIn</span>
              <ArrowUpRight className="h-4 w-4 text-[#38BDF8]" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
