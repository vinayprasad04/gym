'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { animate, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { site } from '@/lib/site';

const ease = [0.22, 1, 0.36, 1] as const;

// One headline line that slides up from behind a mask.
function Line({ children, delay, className = '' }: { children: React.ReactNode; delay: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <span className="block overflow-hidden pb-[0.04em]">
      <motion.span
        className={`block ${className}`}
        initial={reduce ? false : { y: '110%', rotate: 3 }}
        animate={{ y: '0%', rotate: 0 }}
        transition={{ duration: 0.9, ease, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

// Counts a number up from 0 once, on mount.
function CountUp({ to, prefix = '', delay = 0 }: { to: number; prefix?: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fmt = (n: number) => `${prefix}${Math.round(n).toLocaleString('en-IN')}`;
    if (reduce) {
      el.textContent = fmt(to);
      return;
    }
    const controls = animate(0, to, { duration: 1.6, delay, ease: 'easeOut', onUpdate: (v) => (el.textContent = fmt(v)) });
    return () => controls.stop();
  }, [to, prefix, delay, reduce]);
  return <span ref={ref}>{`${prefix}${to.toLocaleString('en-IN')}`}</span>;
}

export default function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, ease, delay },
        };

  return (
    <section ref={ref} className="grain relative flex min-h-[86svh] items-end overflow-hidden pb-8 pt-24 md:min-h-[100svh] md:items-center md:pb-0 md:pt-28">
      {/* Background photo: zooms out on load, drifts slowly, and parallaxes on scroll */}
      <motion.div className="absolute inset-0" style={reduce ? undefined : { y: imageY }}>
        {/* One-time intro: zoom out and fade in */}
        <motion.div
          className="absolute inset-0"
          initial={reduce ? false : { scale: 1.35, opacity: 0 }}
          animate={{ scale: 1.05, opacity: 1 }}
          transition={{ scale: { duration: 2.6, ease }, opacity: { duration: 1.6, ease: 'easeOut' } }}
        >
          {/* Endless slow drift (Ken Burns) */}
          <motion.div
            className="absolute inset-0"
            animate={reduce ? undefined : { scale: [1, 1.08], x: ['0%', '-2%'] }}
            transition={{ duration: 18, ease: 'easeInOut', repeat: Infinity, repeatType: 'mirror', delay: 2.6 }}
          >
            <Image
              src="/images/hero-deadlift.jpg"
              alt="Lifter setting up for a heavy deadlift"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[64%_30%] opacity-95 md:object-[70%_center] md:opacity-70"
            />
          </motion.div>
        </motion.div>
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink from-35% via-ink/60 via-60% to-ink/0 md:bg-gradient-to-r md:from-ink md:from-0% md:via-ink/70 md:via-50% md:to-transparent" />

      {/* Red light sweep across the scene on load */}
      {!reduce && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-blood/25 to-transparent blur-2xl"
          initial={{ left: '-40%' }}
          animate={{ left: '120%' }}
          transition={{ duration: 2.4, ease: 'easeInOut', delay: 0.4 }}
        />
      )}

      <motion.div className="relative mx-auto w-full max-w-7xl px-5" style={reduce ? undefined : { y: textY, opacity: textOpacity }}>
        <motion.p className="eyebrow" {...fade(0.1)}>
          Unisex Gym · {site.locality}<span className="hidden sm:inline">, {site.city}</span>
        </motion.p>
        <h1 className="display mt-6 text-[19vw] sm:text-8xl md:text-[10rem] lg:text-[11.5rem]">
          <Line delay={0.25}>Build</Line>
          <Line delay={0.4} className="text-blood-light">
            Muscle.
          </Line>
          <Line delay={0.55}>Lift Heavy.</Line>
        </h1>

        <motion.p className="mt-6 max-w-md text-lg text-bone/75" {...fade(0.9)}>
          Personal training in bodybuilding and weightlifting with head coach {site.owner}. Real coaching, heavy iron, no
          shortcuts.
        </motion.p>
        <motion.div className="mt-8 flex flex-wrap gap-3" {...fade(1.05)}>
          <Link href="/contact" className="btn-blood group">
            Join now
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
          <Link href="/training" className="btn-ghost">
            Explore training
          </Link>
        </motion.div>

        {site.trialOffer && (
          <motion.p className="mt-6 flex items-center gap-2.5 text-sm font-bold uppercase tracking-[0.2em] text-bone" {...fade(1.15)}>
            <span className="relative flex h-2.5 w-2.5">
              {!reduce && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blood-light opacity-75" />
              )}
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-blood-light" />
            </span>
            {site.trialOffer}
            <span className="hidden font-semibold normal-case tracking-normal text-bone/60 sm:inline">
              — train once, then decide.
            </span>
          </motion.p>
        )}

        <motion.div
          className="mt-8 grid max-w-2xl grid-cols-3 divide-x divide-ink-line border-y border-ink-line md:mt-14"
          {...fade(1.25)}
        >
          <div className="py-4 pr-3 md:px-5 md:py-5 md:pl-0">
            <p className="display text-2xl text-bone md:text-3xl">
              <CountUp to={site.monthlyFee} prefix="₹" delay={1.4} />
            </p>
            <p className="mt-1 text-[10px] uppercase tracking-wider text-bone/50 md:text-xs md:tracking-widest">per month</p>
          </div>
          <div className="px-3 py-4 md:px-5 md:py-5">
            <p className="display text-2xl text-bone md:text-3xl">1-on-1</p>
            <p className="mt-1 text-[10px] uppercase tracking-wider text-bone/50 md:text-xs md:tracking-widest">personal training</p>
          </div>
          <div className="px-3 py-4 md:px-5 md:py-5">
            <p className="display text-2xl text-bone md:text-3xl">Unisex</p>
            <p className="mt-1 text-[10px] uppercase tracking-wider text-bone/50 md:text-xs md:tracking-widest">men & women</p>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        aria-hidden="true"
        className="absolute bottom-8 right-6 hidden flex-col items-center gap-3 md:flex"
        {...fade(1.6)}
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-bone/50 [writing-mode:vertical-rl]">
          Scroll
        </span>
        <span className="relative h-16 w-px overflow-hidden bg-bone/15">
          {!reduce && (
            <motion.span
              className="absolute inset-x-0 h-6 bg-blood-light"
              animate={{ y: ['-100%', '280%'] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}
        </span>
      </motion.div>
    </section>
  );
}
