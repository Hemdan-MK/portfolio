import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Layers, Lock, ShoppingBag, Terminal } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { PROJECT_CATEGORIES, PROJECTS, type Project } from '../data/portfolio';

interface ProjectsProps {
  onPlaceholderClick: (label: string) => void;
}

function ProjectPreviewHeader({ project }: { project: Project }) {
  if (project.previewType === 'codebattle') {
    return (
      <div className="relative flex h-36 flex-col justify-between overflow-hidden border-b border-[var(--border)] bg-[#0f1115] p-4 font-mono text-xs text-zinc-300">
        <div className="flex items-center justify-between text-[11px] text-zinc-400">
          <span className="inline-flex items-center gap-1.5 text-emerald-400">
            <Terminal className="h-3.5 w-3.5" />
            sandbox-runner
          </span>
          <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-emerald-400">
            Socket.IO · WebRTC
          </span>
        </div>
        <div className="space-y-1 text-[11px] leading-relaxed">
          <p className="text-zinc-400">$ docker run --rm --network=none runner</p>
          <p className="text-emerald-400">✓ Matchmaking room synced · 2 players connected</p>
        </div>
      </div>
    );
  }

  if (project.previewType === 'helden') {
    return (
      <div className="relative flex h-36 flex-col justify-between overflow-hidden border-b border-[var(--border)] bg-[#0f1115] p-4 font-mono text-xs text-zinc-300">
        <div className="flex items-center justify-between text-[11px] text-zinc-400">
          <span className="inline-flex items-center gap-1.5 text-emerald-400">
            <ShoppingBag className="h-3.5 w-3.5" />
            helden-commerce
          </span>
          <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-emerald-400">
            Razorpay · OAuth
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2 text-[11px]">
          <div className="rounded border border-white/10 bg-white/[0.03] px-2.5 py-2">
            <div className="text-zinc-500">Auth</div>
            <div className="mt-0.5 text-zinc-200">Google + OTP</div>
          </div>
          <div className="rounded border border-white/10 bg-white/[0.03] px-2.5 py-2">
            <div className="text-zinc-500">Checkout</div>
            <div className="mt-0.5 text-zinc-200">Razorpay / COD</div>
          </div>
          <div className="rounded border border-white/10 bg-white/[0.03] px-2.5 py-2">
            <div className="text-zinc-500">Admin</div>
            <div className="mt-0.5 text-zinc-200">Sales &amp; Coupons</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-36 flex-col justify-between overflow-hidden border-b border-[var(--border)] bg-[#0f1115] p-4 font-mono text-xs text-zinc-300">
      <div className="flex items-center justify-between text-[11px] text-zinc-400">
        <span className="inline-flex items-center gap-1.5 text-emerald-400">
          <Lock className="h-3.5 w-3.5" />
          ums-api
        </span>
        <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-emerald-400">
          PostgreSQL · Redux
        </span>
      </div>
      <div className="flex items-center gap-2 text-[11px]">
        <span className="inline-flex items-center gap-1 rounded border border-white/10 bg-white/[0.03] px-2 py-1 text-zinc-200">
          <Layers className="h-3 w-3 text-emerald-400" />
          Controllers → Services → Sequelize
        </span>
      </div>
    </div>
  );
}

export function Projects({ onPlaceholderClick }: ProjectsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) =>
          project.categories.includes(
            selectedCategory as (typeof project.categories)[number]
          )
        );

  return (
    <section
      id="projects"
      className="border-t border-[var(--border)] bg-[var(--bg)] py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-500">
              02 / Featured Projects
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              Selected engineering builds
            </h2>
          </div>

          {/* Interactive Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-all ${
                    active
                      ? 'border-emerald-500 bg-emerald-500 text-zinc-950 font-semibold'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-emerald-500/40 hover:text-[var(--text-primary)]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="surface-card flex flex-col overflow-hidden rounded-xl"
            >
              <ProjectPreviewHeader project={project} />

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                        {project.title}
                      </h3>
                      <p className="font-mono text-xs text-emerald-500">{project.subtitle}</p>
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.summary}
                  </p>

                  <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center gap-3 border-t border-[var(--border)] pt-4">
                    <button
                      type="button"
                      onClick={() => onPlaceholderClick(project.githubLabel)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] px-3 py-2 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-emerald-500/40"
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                      <span>{project.githubLabel}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onPlaceholderClick(project.demoLabel)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-emerald-500/30 bg-[var(--accent-soft)] px-3 py-2 font-mono text-xs font-medium text-emerald-500 transition-colors hover:bg-emerald-500/20"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>{project.demoLabel}</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
