import { motion } from 'framer-motion';
import {
  ArrowRight,
  Copy,
  Download,
  Mail,
  MapPin,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { PROFILE } from '../data/portfolio';
import { downloadResumeText } from '../utils/downloadCv';

interface HeroProps {
  onCopyEmail: () => void;
  onPlaceholderClick: (label: string) => void;
}

export function Hero({ onCopyEmail, onPlaceholderClick }: HeroProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[var(--border)] bg-dot-grid"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hero-spotlight" />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 md:py-28 lg:grid-cols-12 lg:items-center lg:gap-10">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 font-mono text-xs text-[var(--text-secondary)]">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>{PROFILE.headlineStack}</span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
            {PROFILE.name}
          </h1>

          <p className="mt-3 font-mono text-base font-medium text-emerald-500 sm:text-lg">
            {PROFILE.role}
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {PROFILE.valueProposition}
          </p>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-all hover:bg-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={downloadResumeText}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-emerald-500/50 hover:bg-[var(--surface-elevated)]"
            >
              <Download className="h-4 w-4 text-emerald-500" />
              <span>Download CV</span>
            </button>
          </div>

          {/* Social & Quick Copy Bar */}
          <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-[var(--text-secondary)]">
            <button
              type="button"
              onClick={() => onPlaceholderClick(PROFILE.githubPlaceholder)}
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-mono text-xs transition-colors hover:border-emerald-500/40 hover:text-[var(--text-primary)]"
              aria-label="GitHub profile placeholder"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              <span>{PROFILE.githubPlaceholder}</span>
            </button>

            <button
              type="button"
              onClick={() => onPlaceholderClick(PROFILE.linkedinPlaceholder)}
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-mono text-xs transition-colors hover:border-emerald-500/40 hover:text-[var(--text-primary)]"
              aria-label="LinkedIn profile placeholder"
            >
              <LinkedinIcon className="h-3.5 w-3.5" />
              <span>{PROFILE.linkedinPlaceholder}</span>
            </button>

            <button
              type="button"
              onClick={onCopyEmail}
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-mono text-xs transition-colors hover:border-emerald-500/40 hover:text-[var(--text-primary)]"
              aria-label="Copy email address"
            >
              <Mail className="h-3.5 w-3.5 text-emerald-500" />
              <span>{PROFILE.email}</span>
              <Copy className="ml-1 h-3 w-3 opacity-70" />
            </button>
          </div>
        </motion.div>

        {/* Right Column: Code-Editor / Terminal Window Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
          className="lg:col-span-5"
        >
          <div
            className="overflow-hidden rounded-xl border shadow-2xl shadow-black/25"
            style={{
              backgroundColor: 'var(--code-bg)',
              borderColor: 'var(--code-border)',
            }}
          >
            {/* Terminal Title Bar */}
            <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
              </div>
              <span className="font-mono text-xs text-zinc-400">developer.config.ts</span>
              <span className="font-mono text-[11px] text-emerald-400">TS</span>
            </div>

            {/* Code Content */}
            <div className="p-5 font-mono text-xs leading-6 text-zinc-300 sm:text-[13px]">
              <div>
                <span className="text-emerald-400">export const</span>{' '}
                <span className="text-zinc-100">engineer</span> = {'{'}
              </div>
              <div className="pl-4">
                <span className="text-zinc-400">name:</span>{' '}
                <span className="text-emerald-300">"{PROFILE.name}"</span>,
              </div>
              <div className="pl-4">
                <span className="text-zinc-400">location:</span>{' '}
                <span className="text-emerald-300">"{PROFILE.location}"</span>,
              </div>
              <div className="pl-4">
                <span className="text-zinc-400">coreStack:</span> [
              </div>
              <div className="pl-8 text-zinc-200">
                <span className="text-emerald-300">"TypeScript"</span>,{' '}
                <span className="text-emerald-300">"Node.js"</span>,{' '}
                <span className="text-emerald-300">"Express.js"</span>,
              </div>
              <div className="pl-8 text-zinc-200">
                <span className="text-emerald-300">"React.js"</span>,{' '}
                <span className="text-emerald-300">"PostgreSQL"</span>,{' '}
                <span className="text-emerald-300">"AWS"</span>
              </div>
              <div className="pl-4">],</div>
              <div className="pl-4">
                <span className="text-zinc-400">focus:</span> [
              </div>
              <div className="pl-8 text-emerald-300">"Rails → Node.js API Migration",</div>
              <div className="pl-8 text-emerald-300">"Playwright E2E (9 AWS Regions)",</div>
              <div className="pl-8 text-emerald-300">"MCP CloudWatch & 5xx Monitoring"</div>
              <div className="pl-4">],</div>
              <div>{'}'};</div>

              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-[11px] text-zinc-400">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                  {PROFILE.location}
                </span>
                <span className="text-emerald-400">● Multi-region AWS</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
