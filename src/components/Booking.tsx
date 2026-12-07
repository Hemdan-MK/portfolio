import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { BOOKING } from '../data/portfolio';
import { ScrollRevealText } from './ScrollRevealText';

export function Booking() {
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    BOOKING.ctaEmail
  )}&su=${encodeURIComponent(BOOKING.gmailSubject)}&body=${encodeURIComponent(
    BOOKING.gmailBody
  )}`;

  return (
    <section
      id="booking"
      className="bg-[var(--primary)] px-6 py-24 text-[var(--primary-foreground)] md:px-10 md:py-32"
    >
      <motion.div
        initial={{ y: 18 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-[1280px]"
      >
        <p className="font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-[var(--primary-foreground)]/75">
          Contact
        </p>

        <ScrollRevealText
          as="h2"
          text={BOOKING.heading}
          className="section-h2 mt-4 text-[var(--primary-foreground)]"
        />

        <div className="mt-8 max-w-2xl space-y-4 text-[18px] font-light leading-[1.7] text-[var(--primary-foreground)]/90">
          <p>{BOOKING.body1}</p>
          <p className="font-normal">{BOOKING.body2}</p>
        </div>

        <div className="mt-10">
          <a
            href={gmailUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-full bg-[var(--primary-foreground)] px-7 py-4 font-mono-code text-sm text-[var(--foreground)] transition-transform duration-200 hover:scale-[1.02]"
          >
            <span>{BOOKING.ctaEmail}</span>
            <ArrowUpRight className="h-4 w-4 text-[var(--primary)]" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
