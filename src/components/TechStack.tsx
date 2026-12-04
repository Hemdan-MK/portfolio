import { useState } from 'react';
import { motion } from 'framer-motion';
import { TECH_STACK } from '../data/portfolio';

export function TechStack() {
  const [activeGroup, setActiveGroup] = useState<string>('All');

  const groups = ['All', ...TECH_STACK.map((g) => g.title)];
  const visibleGroups =
    activeGroup === 'All'
      ? TECH_STACK
      : TECH_STACK.filter((g) => g.title === activeGroup);

  return (
    <section
      id="stack"
      className="border-t border-[var(--border)] bg-[var(--bg)] py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-500">
              04 / Tech Stack Matrix
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              Tools, languages, and infrastructure
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter tech stack category"
            className="flex flex-wrap gap-1.5"
          >
            {groups.map((group) => {
              const isSelected = activeGroup === group;
              return (
                <button
                  key={group}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setActiveGroup(group)}
                  className={`rounded-full border px-3 py-1 font-mono text-[11px] transition-colors ${
                    isSelected
                      ? 'border-emerald-500 bg-emerald-500 font-semibold text-zinc-950'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-emerald-500/40 hover:text-[var(--text-primary)]'
                  }`}
                >
                  {group}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visibleGroups.map((category, idx) => (
            <motion.div
              key={category.title}
              layout
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              className="surface-card rounded-xl p-5"
            >
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-500">
                {category.title}
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-emerald-500/50 hover:text-[var(--text-primary)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
