'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1] as const;

// Inner-page header: photo background with zoom + parallax, headline lines slide up.
export default function PageHero({
  eyebrow,
  title,
  outline,
  intro,
  image,
}: {
  eyebrow: string;
  title: string;
  outline?: string;
  intro?: string;
  image: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const line = (delay: number) =>
    reduce
      ? {}
      : { initial: { y: '110%' }, animate: { y: '0%' }, transition: { duration: 0.9, ease, delay } };
  const fade = (delay: number) =>
    reduce
      ? {}
      : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, ease, delay } };

  return (
    <section
      ref={ref}
      className="grain relative flex min-h-[62vh] items-end overflow-hidden pb-14 pt-32 md:min-h-[70vh] md:pb-20"
    >
      <motion.div className="absolute inset-0" style={reduce ? undefined : { y: imageY }}>
        <motion.div
          className="absolute inset-0"
          initial={reduce ? false : { scale: 1.3, opacity: 0 }}
          animate={{ scale: 1.05, opacity: 0.45 }}
          transition={{ duration: 1.8, ease }}
        >
          <Image src={image} alt="" fill priority sizes="100vw" className="object-cover object-center" />
        </motion.div>
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/20" />

      <motion.div
        className="relative mx-auto w-full max-w-7xl px-5"
        style={reduce ? undefined : { y: textY, opacity: textOpacity }}
      >
        <motion.p className="eyebrow" {...fade(0.1)}>
          {eyebrow}
        </motion.p>
        <h1 className="display mt-5 text-6xl sm:text-7xl md:text-[9rem]">
          <span className="block overflow-hidden pb-[0.04em]">
            <motion.span className="block" {...line(0.2)}>
              {title}
            </motion.span>
          </span>
          {outline && (
            <span className="block overflow-hidden pb-[0.04em]">
              <motion.span className="block text-blood-light" {...line(0.35)}>
                {outline}
              </motion.span>
            </span>
          )}
        </h1>
        {intro && (
          <motion.p className="mt-6 max-w-xl text-lg text-bone/70" {...fade(0.7)}>
            {intro}
          </motion.p>
        )}
      </motion.div>
    </section>
  );
}
