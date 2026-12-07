import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { BRAND } from '../data/portfolio';

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Multi-layer 3D spatial parallax as you scroll past the hero
  const topNameY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 45]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const bottomNameY = useTransform(scrollYProgress, [0, 1], [0, 95]);

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden px-4 pb-12 pt-24 sm:px-6 md:px-10 md:pb-14 md:pt-24"
    >
      {/* Top label */}
      <div className="mx-auto w-full max-w-[1280px]">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="section-label text-center md:text-left"
        >
          {BRAND.heroLabel}
        </motion.p>
      </div>

      {/* Desktop / Tablet Overlap Composition with 3D Parallax */}
      <div className="hero-stage relative mx-auto my-auto hidden w-full max-w-[1440px] flex-col items-center justify-center md:flex">
        {/* Top half behind shoulders (z-0) */}
        <motion.div style={{ y: topNameY }} className="w-full overflow-hidden">
          <motion.h1
            initial={{ y: 120 }}
            animate={{ y: 0 }}
            transition={{ duration: 1, ease: EASE }}
            className="hero-name relative z-0 select-none text-center text-[var(--foreground)]"
          >
            {BRAND.firstLine}
          </motion.h1>
        </motion.div>

        {/* Portrait cutout at z-10 */}
        <motion.div
          style={{ y: portraitY, scale: portraitScale }}
          className="relative z-10 -mt-[9.5cqw] flex justify-center"
        >
          <motion.img
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.3, ease: EASE }}
            src="/images/portrait-cutout.png"
            alt="Hemdan M K"
            className="h-[min(56vh,38cqw)] w-auto object-contain"
            style={{
              maskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
            }}
          />
        </motion.div>

        {/* Bottom half in front of chest (z-20) */}
        <motion.div
          style={{ y: bottomNameY }}
          className="relative z-20 -mt-[12.5cqw] w-full overflow-hidden"
        >
          <motion.div
            initial={{ y: 120 }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.12, ease: EASE }}
            aria-hidden="true"
            style={{ wordSpacing: '0.16em' }}
            className="hero-name select-none text-center text-[var(--foreground)]"
          >
            {BRAND.secondLine}
          </motion.div>
        </motion.div>
      </div>

      {/* Mobile Composition (<768px): stacked 2-line name fitting cleanly with portrait below */}
      <div className="my-auto flex flex-col items-center py-6 md:hidden">
        <div className="w-full overflow-hidden">
          <motion.h1
            initial={{ y: 120 }}
            animate={{ y: 0 }}
            transition={{ duration: 1, ease: EASE }}
            className="font-display text-[clamp(38px,11.2vw,56px)] font-extrabold uppercase leading-[0.88] tracking-[-0.04em] text-center text-[var(--foreground)]"
          >
            <span className="block">{BRAND.firstLine}</span>
            <span className="mt-1 block" style={{ wordSpacing: '0.14em' }}>
              {BRAND.secondLine}
            </span>
          </motion.h1>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: EASE }}
          className="mt-6 flex justify-center"
        >
          <img
            src="/images/portrait.jpg"
            alt="Hemdan M K"
            className="h-[42vh] w-auto rounded-2xl object-cover"
            style={{
              maskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
            }}
          />
        </motion.div>
      </div>

      {/* Positioning Statement Beneath */}
      <div className="mx-auto w-full max-w-[1280px]">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45, ease: EASE }}
          className="mx-auto max-w-2xl text-center text-[16px] font-light leading-[1.65] text-[var(--muted-foreground)] md:text-[18px]"
        >
          {BRAND.heroStatement}
        </motion.p>
      </div>
    </section>
  );
}
