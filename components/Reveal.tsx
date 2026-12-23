'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ReactNode } from 'react';

const ease = [0.22, 1, 0.36, 1] as const;

// Animates its children into view once, when they scroll on screen.
// variant "fade" (default): fade and lift.
// variant "image": wipe up from the bottom while the photo settles from a slight zoom.
//   Give the Reveal a positioned, sized box (e.g. "relative aspect-[4/5]") and
//   put a fill image inside.
export default function Reveal({
  children,
  delay = 0,
  className,
  variant = 'fade',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  variant?: 'fade' | 'image';
}) {
  const reduce = useReducedMotion();

  if (variant === 'image') {
    // The outer box is what the viewport observer watches. The clip-path lives on an
    // inner layer: observing an element that is itself clipped to nothing makes
    // mobile Chrome report it as never visible, so the reveal would never start.
    return (
      <motion.div
        className={className}
        initial={reduce ? false : 'hidden'}
        whileInView="shown"
        viewport={{ once: true, amount: 0.15 }}
      >
        <motion.div
          className="absolute inset-0"
          variants={{
            hidden: { clipPath: 'inset(100% 0% 0% 0%)' },
            shown: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.1, ease, delay } },
          }}
        >
          <motion.div
            className="absolute inset-0"
            variants={{ hidden: { scale: 1.25 }, shown: { scale: 1, transition: { duration: 1.6, ease, delay } } }}
          >
            {children}
          </motion.div>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease, delay }}
    >
      {children}
    </motion.div>
  );
}
