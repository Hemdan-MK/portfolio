import { motion } from 'motion/react';

interface ScrollRevealTextProps {
  text: string;
  className?: string;
  as?: 'h2' | 'p';
}

export function ScrollRevealText({
  text,
  className = '',
  as = 'p',
}: ScrollRevealTextProps) {
  const words = text.split(' ');
  const Tag = as === 'h2' ? motion.h2 : motion.p;

  return (
    <Tag
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.035,
          },
        },
      }}
      className={className}
    >
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: '100%', opacity: 0.15 },
              visible: {
                y: 0,
                opacity: 1,
                transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
              },
            }}
          >
            {word}
            {idx < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
