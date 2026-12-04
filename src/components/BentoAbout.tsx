import { motion } from 'framer-motion';
import { Activity, Cpu, Server, ShieldCheck } from 'lucide-react';
import { BENTO_HIGHLIGHTS, PROFILE } from '../data/portfolio';

const ICONS: Record<string, typeof Server> = {
  platform: Server,
  testing: Activity,
  'ai-monitoring': Cpu,
  'security-db': ShieldCheck,
};

export function BentoAbout() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-500">
              01 / About &amp; Highlights
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              Production engineering across APIs, UI, and cloud reliability
            </h2>
          </div>
        </div>

        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)]">
          {PROFILE.summary}
        </p>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {BENTO_HIGHLIGHTS.map((card, idx) => {
            const Icon = ICONS[card.id] ?? Server;
            return (
              <motion.article
                key={card.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className={`surface-card group flex flex-col justify-between rounded-xl p-6 ${card.span}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] text-emerald-500 transition-colors group-hover:border-emerald-500/40">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-emerald-500/25 bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-[11px] font-medium text-emerald-500">
                      {card.badge}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-semibold text-[var(--text-primary)]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {card.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
