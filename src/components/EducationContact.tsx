import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Copy,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { EDUCATION, PROFILE } from '../data/portfolio';

const CURRENT_YEAR = new Date().getFullYear();

interface EducationContactProps {
  onCopyEmail: () => void;
  onPlaceholderClick: (label: string) => void;
  onFormSubmitSuccess: () => void;
}

export function EducationContact({
  onCopyEmail,
  onPlaceholderClick,
  onFormSubmitSuccess,
}: EducationContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name || 'Recruiter'}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    onFormSubmitSuccess();
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section
      id="contact"
      className="border-t border-[var(--border)] bg-[var(--bg)] py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column: Education & Training */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-500">
              05 / Education &amp; Training
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)]">
              Academic &amp; engineering foundation
            </h2>

            <div className="mt-6 space-y-4">
              {EDUCATION.map((edu) => (
                <article
                  key={edu.degree}
                  className="surface-card rounded-xl p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] text-emerald-500">
                      <GraduationCap className="h-4 w-4" />
                    </div>
                    <span className="rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
                      {edu.period}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-semibold text-[var(--text-primary)]">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-emerald-500">
                    {edu.institution}
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-[var(--text-muted)]">
                    {edu.location}
                  </p>
                  {edu.note && (
                    <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {edu.note}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Contact Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-500">
              06 / Contact
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)]">
              Let&apos;s connect
            </h2>

            <div className="surface-card mt-6 rounded-xl p-6 sm:p-8">
              <div className="grid grid-cols-1 gap-4 border-b border-[var(--border)] pb-6 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={onCopyEmail}
                  className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] px-4 py-3 text-left transition-colors hover:border-emerald-500/40"
                >
                  <div className="min-w-0">
                    <div className="font-mono text-[11px] text-[var(--text-muted)]">
                      Email (click to copy)
                    </div>
                    <div className="truncate font-mono text-xs font-medium text-[var(--text-primary)]">
                      {PROFILE.email}
                    </div>
                  </div>
                  <Copy className="ml-2 h-4 w-4 shrink-0 text-emerald-500" />
                </button>

                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] px-4 py-3 text-left transition-colors hover:border-emerald-500/40"
                >
                  <div>
                    <div className="font-mono text-[11px] text-[var(--text-muted)]">
                      Phone
                    </div>
                    <div className="font-mono text-xs font-medium text-[var(--text-primary)]">
                      {PROFILE.phone}
                    </div>
                  </div>
                  <Phone className="h-4 w-4 shrink-0 text-emerald-500" />
                </a>
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs text-[var(--text-secondary)]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Engineering Manager / Recruiter"
                      className="mt-1.5 w-full rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-emerald-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs text-[var(--text-secondary)]"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="mt-1.5 w-full rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-emerald-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs text-[var(--text-secondary)]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share role details, team context, or technical questions..."
                    className="mt-1.5 w-full rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onPlaceholderClick(PROFILE.githubPlaceholder)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] px-3 py-2 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-emerald-500/40 hover:text-[var(--text-primary)]"
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                      <span>{PROFILE.githubPlaceholder}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onPlaceholderClick(PROFILE.linkedinPlaceholder)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] px-3 py-2 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-emerald-500/40 hover:text-[var(--text-primary)]"
                    >
                      <LinkedinIcon className="h-3.5 w-3.5" />
                      <span>{PROFILE.linkedinPlaceholder}</span>
                    </button>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-400"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mx-auto mt-20 flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-[var(--border)] px-4 pt-8 text-xs text-[var(--text-muted)] sm:flex-row sm:px-6">
        <p className="font-mono">
          © {CURRENT_YEAR} {PROFILE.name}. Built with React, TypeScript &amp; Tailwind CSS.
        </p>
        <div className="flex items-center gap-4 font-mono">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-emerald-500" />
            {PROFILE.location}
          </span>
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1 hover:text-[var(--text-primary)]"
          >
            <Mail className="h-3.5 w-3.5 text-emerald-500" />
            {PROFILE.email}
          </a>
        </div>
      </footer>
    </section>
  );
}
