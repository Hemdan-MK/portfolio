import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDownToLine } from 'lucide-react';
import { BIO } from '../data/portfolio';
import { ScrollRevealText } from './ScrollRevealText';

export function Bio() {
  const bioRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: bioRef,
    offset: ['start end', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [32, -32]);

  return (
    <section
      ref={bioRef}
      id="about"
      className="mx-auto max-w-[1280px] border-t border-[var(--border)] px-6 py-24 md:px-10 md:py-32"
    >
      <p className="section-label">Bio</p>
      <ScrollRevealText
        as="h2"
        text={BIO.heading}
        className="section-h2 mt-4 text-[var(--foreground)]"
      />

      <div className="mt-14 grid grid-cols-1 items-start gap-12 md:grid-cols-12 md:gap-14">
        {/* Left: Portrait in soft frame with scroll parallax */}
        <motion.div
          style={{ y: portraitY }}
          className="md:col-span-5"
        >
          <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] p-2">
            <img
              src="/images/portrait.jpg"
              alt="Hemdan M K portrait"
              className="aspect-[4/5] w-full rounded-xl object-cover object-top"
            />
          </div>
        </motion.div>

        {/* Right: Three paragraphs + one-line PDF Resume link */}
        <motion.div
          initial={{ y: 16 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="space-y-6 md:col-span-7"
        >
          {BIO.paragraphs.map((paragraph, idx) => (
            <p
              key={idx}
              className="text-[18px] font-light leading-[1.7] text-[var(--foreground)]/90"
            >
              {paragraph}
            </p>
          ))}

          <div className="pt-4">
            <a
              href={BIO.resumeHref}
              download="Hemdan_MK_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-b border-[var(--primary)] pb-1 font-mono-code text-[var(--foreground)] transition-colors hover:text-[var(--primary)]"
            >
              <ArrowDownToLine className="h-4 w-4 text-[var(--primary)]" />
              <span>{BIO.resumeLabel}</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
