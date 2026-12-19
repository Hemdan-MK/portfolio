import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { BRAND, SELECTED_WORK, type ProjectItem } from '../data/portfolio';
import { ScrollRevealText } from './ScrollRevealText';

function CarouselVisual({ project }: { project: ProjectItem }) {
  const images = project.gallery && project.gallery.length > 0 ? project.gallery : [project.mediaSrc];
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || images.length <= 1) return;
    const id = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % images.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, [paused, images.length]);

  const handlePrev = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setSlideIdx((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setSlideIdx((prev) => (prev + 1) % images.length);
  };

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative h-full w-full overflow-hidden bg-[hsl(0,0%,6%)]"
    >
      {/* Overlapping smooth crossfade (no black flash between slides) */}
      <AnimatePresence initial={false}>
        <motion.img
          key={images[slideIdx]}
          src={images[slideIdx]}
          alt={`${project.alt} (${slideIdx + 1}/${images.length})`}
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        />
      </AnimatePresence>

      {/* Interactive Prev / Next Arrows */}
      <div
        data-cursor-ignore="true"
        className="absolute inset-x-3 top-1/2 z-10 flex -translate-y-1/2 items-center justify-between opacity-100 transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100"
      >
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous screenshot"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/70 text-white backdrop-blur-md transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next screenshot"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/70 text-white backdrop-blur-md transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Clickable Slide Indicator Dots */}
      <div
        data-cursor-ignore="true"
        className="absolute bottom-3 right-3 z-10 flex items-center gap-1.5 rounded-full border border-white/10 bg-black/70 px-2.5 py-1.5 backdrop-blur-md"
      >
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            aria-label={`View screenshot ${i + 1}`}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setSlideIdx(i);
            }}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === slideIdx ? 'w-5 bg-[var(--primary)]' : 'w-2 bg-white/40 hover:bg-white/75'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

function ProjectVisual({
  project,
  scrollYProgress,
}: {
  project: ProjectItem;
  scrollYProgress: MotionValue<number>;
}) {
  // Smooth scroll-driven vertical pan for the long CodeBattle screenshot
  const longImageY = useTransform(scrollYProgress, [0.08, 0.88], ['0%', '-62%']);

  if (project.mediaType === 'carousel') {
    return <CarouselVisual project={project} />;
  }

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

      {/* 2x2 Project Grid (4 projects) */}
      <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2">
        {SELECTED_WORK.map((project, idx) => (
          <motion.article
            key={project.id}
            style={{ y: idx % 2 === 1 ? rightColY : leftColY }}
            initial={{ scale: 0.96 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: idx * 0.06 }}
            className="group block"
          >
            <a
              href={project.liveUrl ?? project.href}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="project"
              className="block aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--card)]"
            >
              <ProjectVisual project={project} scrollYProgress={scrollYProgress} />
            </a>

            <div className="mt-5">
              <div className="flex items-center justify-between gap-2">
                <a
                  href={project.liveUrl ?? project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display text-2xl font-semibold tracking-tight text-[var(--foreground)] transition-colors hover:text-[var(--primary)]"
                >
                  {project.title}
                </a>

                <div className="flex items-center gap-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-[var(--primary)]/50 bg-[var(--primary)]/15 px-3 py-1 font-mono text-[11px] font-medium text-[var(--primary)] transition-colors hover:bg-[var(--primary)] hover:text-[var(--primary-foreground)]"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} GitHub repository`}
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--card)] px-3 py-1 font-mono text-[11px] text-[var(--muted-foreground)] transition-colors hover:border-[var(--foreground)]/40 hover:text-[var(--foreground)]"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
              <p className="mt-2 font-mono-code text-[var(--primary)]">
                {project.stack}
              </p>
              <p className="mt-3 text-[16px] font-light leading-[1.65] text-[var(--muted-foreground)]">
                {project.result}
              </p>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Bottom CTAs: GitHub Profile & LinkedIn Projects */}
      <div className="mt-16 flex flex-col justify-between gap-6 rounded-xl border border-[var(--border)] bg-[var(--card)]/75 p-7 backdrop-blur-sm md:flex-row md:items-center md:p-8">
        <div>
          <p className="section-label">More work</p>
          <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[var(--foreground)]">
            Explore more builds &amp; code.
          </h3>
          <p className="mt-1.5 text-[15px] font-light text-[var(--muted-foreground)]">
            Browse additional repositories, backend experiments, and project breakdowns on GitHub and LinkedIn.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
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
      </div>
    </section>
  );
}
