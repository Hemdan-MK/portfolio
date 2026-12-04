import { motion } from 'framer-motion';
import { Briefcase, MapPin } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolio';

export function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-[var(--border)] bg-[var(--bg)] py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-emerald-500">
            03 / Experience
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            Where I&apos;ve shipped production systems
          </h2>
        </div>

        <div className="relative mt-12 space-y-10 pl-6 before:absolute before:bottom-2 before:left-[11px] before:top-2 before:w-px before:bg-[var(--border)] sm:pl-8">
          {EXPERIENCE.map((item) => (
            <motion.article
              key={`${item.company}-${item.period}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4 }}
              className="relative"
            >
              {/* Timeline Node */}
              <span
                aria-hidden="true"
                className="absolute -left-6 top-1.5 flex h-6 w-6 items-center justify-center rounded-full border border-emerald-500/50 bg-[var(--surface)] text-emerald-500 sm:-left-8"
              >
                <Briefcase className="h-3 w-3" />
              </span>

              <div className="surface-card rounded-xl p-6 sm:p-8">
                <div className="flex flex-col gap-3 border-b border-[var(--border)] pb-5 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-[var(--text-primary)]">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-base font-medium text-emerald-500">
                      {item.company}
                    </p>
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">
                      {item.subtitle}
                    </p>
                  </div>

                  <div className="flex flex-col items-start gap-1.5 sm:items-end">
                    <span className="rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] px-3 py-1 font-mono text-xs font-medium text-[var(--text-primary)]">
                      {item.period}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--text-muted)]">
                      <MapPin className="h-3 w-3" />
                      {item.location}
                    </span>
                  </div>
                </div>

                <ul className="mt-6 space-y-4">
                  {item.highlights.map((bullet) => (
                    <li
                      key={bullet.label}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                      <div>
                        <span className="font-semibold text-[var(--text-primary)]">
                          {bullet.label}:{' '}
                        </span>
                        <span>{bullet.detail}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
