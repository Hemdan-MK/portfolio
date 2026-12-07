import { STACK_MARQUEE } from '../data/portfolio';

export function StackMarquee() {
  const items = [...STACK_MARQUEE, ...STACK_MARQUEE];

  return (
    <section
      id="stack"
      aria-label="Technology stack"
      className="overflow-hidden border-y border-[var(--border)] bg-[var(--background)] py-6"
    >
      <div className="animate-marquee group">
        {items.map((tech, index) => (
          <div
            key={`${tech}-${index}`}
            className="flex shrink-0 items-center opacity-55 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
          >
            <span className="px-6 font-mono-code text-sm tracking-wide text-[var(--foreground)] md:px-10 md:text-base">
              {tech}
            </span>
            <span
              aria-hidden="true"
              className="h-1 w-1 rounded-full bg-[var(--primary)]"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
