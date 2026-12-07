import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { SELECTED_WORK, type ProjectItem } from '../data/portfolio';
import { ScrollRevealText } from './ScrollRevealText';

function ProjectVisual({ id, alt }: { id: ProjectItem['id']; alt: string }) {
  if (id === 'codebattle') {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full w-full flex-col justify-between bg-[hsl(0,0%,8%)] p-6 font-mono text-xs text-[var(--foreground)]"
      >
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-3 text-[11px] text-[var(--muted-foreground)]">
          <span>arena://room-409 · live</span>
          <span className="text-[var(--primary)]">2 players synced</span>
        </div>

        <div className="my-auto grid grid-cols-2 gap-4 py-4">
          <div className="relative rounded border border-[var(--border)] bg-[hsl(0,0%,6%)] p-3">
            <div className="text-[10px] text-[var(--muted-foreground)]">player_1.ts</div>
            <div className="mt-2 space-y-1 text-[11px]">
              <p className="text-[var(--foreground)]">function solve(nums) {'{'}</p>
              <p className="pl-3 text-[var(--muted-foreground)]">const map = new Map();</p>
              <p className="pl-3 text-[var(--primary)]">return twoSum(map);</p>
              <p className="text-[var(--foreground)]">{'}'}</p>
            </div>
            {/* Glowing red cursor */}
            <span
              aria-hidden="true"
              className="absolute right-4 top-8 h-4 w-0.5 bg-[var(--primary)] shadow-[0_0_12px_2px_hsl(10,74%,52%)]"
            />
          </div>

          <div className="relative rounded border border-[var(--border)] bg-[hsl(0,0%,6%)] p-3">
            <div className="text-[10px] text-[var(--muted-foreground)]">player_2.ts</div>
            <div className="mt-2 space-y-1 text-[11px]">
              <p className="text-[var(--foreground)]">export const run = () =&gt; {'{'}</p>
              <p className="pl-3 text-[var(--muted-foreground)]">sandbox.exec(ast);</p>
              <p className="pl-3 text-[var(--foreground)]">emit(&apos;pass&apos;);</p>
              <p className="text-[var(--foreground)]">{'}'}</p>
            </div>
            {/* Glowing warm-white cursor */}
            <span
              aria-hidden="true"
              className="absolute bottom-5 left-10 h-4 w-0.5 bg-[var(--foreground)] shadow-[0_0_12px_2px_hsl(35,14%,93%)]"
            />
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border)] pt-3 text-[11px] text-[var(--muted-foreground)]">
          <span>Docker sandbox · --network=none</span>
          <span>14ms RTT</span>
        </div>
      </div>
    );
  }

  if (id === 'helden') {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full w-full items-center justify-center bg-[hsl(0,0%,8%)] p-6 font-mono text-xs"
      >
        <div className="w-full max-w-md rounded-lg border border-[var(--border)] bg-[hsl(0,0%,6%)] p-4 shadow-2xl">
          <div className="flex items-center justify-between border-b border-[var(--border)] pb-2.5 text-[11px] text-[var(--muted-foreground)]">
            <span>HELDEN · Admin Orders</span>
            <span className="text-[var(--primary)]">Razorpay · COD</span>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2.5">
            <div className="rounded border border-[var(--border)] bg-[var(--card)] p-2.5">
              <div className="text-[10px] text-[var(--muted-foreground)]">Orders</div>
              <div className="mt-1 text-sm font-medium text-[var(--foreground)]">1,284</div>
            </div>
            <div className="rounded border border-[var(--border)] bg-[var(--card)] p-2.5">
              <div className="text-[10px] text-[var(--muted-foreground)]">Coupons</div>
              <div className="mt-1 text-sm font-medium text-[var(--primary)]">Active</div>
            </div>
            <div className="rounded border border-[var(--border)] bg-[var(--card)] p-2.5">
              <div className="text-[10px] text-[var(--muted-foreground)]">Auth</div>
              <div className="mt-1 text-sm font-medium text-[var(--foreground)]">OAuth/OTP</div>
            </div>
          </div>

          <div className="mt-4 space-y-2 border-t border-[var(--border)] pt-3 text-[11px]">
            <div className="flex justify-between text-[var(--foreground)]">
              <span>#ORD-8821 · Paid (Razorpay)</span>
              <span className="text-[var(--primary)]">Completed</span>
            </div>
            <div className="flex justify-between text-[var(--muted-foreground)]">
              <span>#ORD-8820 · Wallet + COD</span>
              <span>Shipped</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className="flex h-full w-full flex-col justify-between bg-[hsl(0,0%,8%)] p-6 font-mono text-xs text-[var(--foreground)]"
    >
      <div className="flex items-center justify-between border-b border-[var(--border)] pb-3 text-[11px] text-[var(--muted-foreground)]">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[var(--primary)]" />
          <span>src/routes/users.ts</span>
        </div>
        <span>PostgreSQL · Sequelize</span>
      </div>

      <div className="my-auto space-y-1.5 py-4 text-[11px] leading-relaxed">
        <p className="text-[var(--muted-foreground)]">
          <span className="text-[var(--primary)]">router</span>.post(
          &apos;/users/avatar&apos;,
        </p>
        <p className="pl-4 text-[var(--foreground)]">verifyJwtMiddleware,</p>
        <p className="pl-4 text-[var(--foreground)]">uploadCloudinary,</p>
        <p className="pl-4 text-[var(--foreground)]">userController.updateProfile</p>
        <p className="text-[var(--muted-foreground)]">);</p>
      </div>

      <div className="border-t border-[var(--border)] pt-3 text-[11px] text-[var(--muted-foreground)]">
        <span className="text-[var(--primary)]">✓</span> bcrypt · JWT · Redux protected routes
      </div>
    </div>
  );
}

export function SelectedWork() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Parallax offsets for staggered 2-column grid
  const leftColY = useTransform(scrollYProgress, [0, 1], [28, -28]);
  const rightColY = useTransform(scrollYProgress, [0, 1], [-18, 24]);

  return (
    <section
      ref={sectionRef}
      id="work"
      style={{ perspective: '1200px' }}
      className="mx-auto max-w-[1280px] border-t border-[var(--border)] px-6 py-24 md:px-10 md:py-32"
    >
      <p className="section-label">Selected work</p>
      <ScrollRevealText
        as="h2"
        text="Things I've built."
        className="section-h2 mt-4 text-[var(--foreground)]"
      />

      <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2">
        {SELECTED_WORK.map((project, idx) => (
          <motion.a
            key={project.id}
            href={project.href}
            data-cursor="project"
            style={{ y: idx === 1 ? rightColY : leftColY }}
            initial={{ scale: 0.96 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            className={`group block ${idx === 2 ? 'md:col-span-2 md:max-w-[calc(50%-20px)]' : ''}`}
          >
            <div className="aspect-[16/10] w-full overflow-hidden border border-[var(--border)] bg-[var(--card)]">
              <div className="h-full w-full transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105">
                <ProjectVisual id={project.id} alt={project.alt} />
              </div>
            </div>

            <div className="mt-5">
              <h3 className="font-display text-2xl font-semibold tracking-tight text-[var(--foreground)] transition-colors group-hover:text-[var(--primary)]">
                {project.title}
              </h3>
              <p className="mt-2 font-mono-code text-[var(--primary)]">
                {project.stack}
              </p>
              <p className="mt-3 text-[16px] font-light leading-[1.65] text-[var(--muted-foreground)]">
                {project.result}
              </p>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
