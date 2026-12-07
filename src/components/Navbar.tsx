import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/portfolio';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 h-[72px] bg-transparent">
        <div className="mx-auto flex h-full max-w-[1280px] items-center justify-end px-6 md:px-10">
          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[11px] font-medium uppercase tracking-[0.24em] text-[var(--foreground)]/80 transition-colors hover:text-[var(--primary)]"
              >
                {link.label}
              </a>
            ))}

            <a
              href="#booking"
              className="rounded-full bg-[var(--primary)] px-5 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--primary-foreground)] transition-opacity hover:opacity-90"
            >
              Hire me
            </a>
          </nav>

          {/* Mobile Navigation Controls */}
          <div className="flex items-center gap-3 md:hidden">
            <a
              href="#booking"
              className="rounded-full bg-[var(--primary)] px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--primary-foreground)]"
            >
              Hire me
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-10 w-10 items-center justify-center text-[var(--foreground)]"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen black mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[var(--background)] px-6 py-6 md:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="section-label">Menu</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center text-[var(--foreground)]"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="flex flex-col gap-6">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="font-display text-4xl font-semibold tracking-tight text-[var(--foreground)] transition-colors hover:text-[var(--primary)]"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <div className="border-t border-[var(--border)] pt-6">
              <a
                href="#booking"
                onClick={() => setMobileOpen(false)}
                className="inline-flex w-full items-center justify-center rounded-full bg-[var(--primary)] py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-[var(--primary-foreground)]"
              >
                Hire me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
