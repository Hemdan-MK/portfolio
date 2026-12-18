import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export function CursorDot() {
  const [enabled, setEnabled] = useState(false);
  const [isProjectHover, setIsProjectHover] = useState(false);
  const [visible, setVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 380, mass: 0.5 };
  const x = useSpring(cursorX, springConfig);
  const y = useSpring(cursorY, springConfig);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)');
    const desktopWidth = window.matchMedia('(min-width: 768px)');

    const updateEnabled = () => {
      setEnabled(finePointer.matches && desktopWidth.matches);
    };
    updateEnabled();

    finePointer.addEventListener('change', updateEnabled);
    desktopWidth.addEventListener('change', updateEnabled);

    return () => {
      finePointer.removeEventListener('change', updateEnabled);
      desktopWidth.removeEventListener('change', updateEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const ignoreCursor = target?.closest('[data-cursor-ignore]');
      const projectCard = target?.closest('[data-cursor="project"]');
      setIsProjectHover(Boolean(projectCard) && !ignoreCursor);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove);
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled, visible, cursorX, cursorY]);

  if (!enabled || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x,
        y,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        width: isProjectHover ? 64 : 10,
        height: isProjectHover ? 64 : 10,
      }}
      transition={{ type: 'spring', damping: 24, stiffness: 320 }}
      className="pointer-events-none fixed left-0 top-0 z-50 flex items-center justify-center rounded-full bg-[var(--primary)] text-[var(--primary-foreground)]"
    >
      {isProjectHover && (
        <motion.span
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          className="font-sans text-[11px] font-medium uppercase tracking-[0.12em]"
        >
          Open
        </motion.span>
      )}
    </motion.div>
  );
}
