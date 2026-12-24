import Link from 'next/link';
import { ReactNode } from 'react';
import Reveal from './Reveal';
import { Emblem } from './Emblem';
import { site } from '@/lib/site';

// Inner-page header (animated client component).
export { default as PageHero } from './PageHero';

export function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-ink bg-blood py-4 text-white" aria-hidden="true">
      <div className="flex w-max animate-marquee">
        {row.map((t, i) => (
          <span key={i} className="display flex items-center whitespace-nowrap px-6 text-3xl md:text-4xl">
            {t}
            <span className="ml-12 text-2xl">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function SectionTitle({
  eyebrow,
  children,
  align = 'left',
}: {
  eyebrow: string;
  children: ReactNode;
  align?: 'left' | 'center';
}) {
  return (
    <Reveal className={align === 'center' ? 'text-center' : ''}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="display mt-4 text-5xl md:text-7xl">{children}</h2>
    </Reveal>
  );
}

export function CtaBand({
  title = 'Ready to start?',
  text = `Drop by, meet ${site.owner} and talk about your goals. We'll help you pick the right plan, whether that's a monthly membership or personal training.`,
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="px-5 py-20 md:py-28">
      <Reveal className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-blood px-6 py-14 text-white md:px-16 md:py-20">
        <Emblem className="pointer-events-none absolute -right-16 top-1/2 h-[22rem] w-[22rem] -translate-y-1/2 rotate-12 opacity-[0.12] mix-blend-luminosity md:-right-10 md:h-[30rem] md:w-[30rem]" />
        <div className="relative max-w-2xl">
          {site.trialOffer && (
            <p className="mb-5 inline-block rounded-full bg-ink/40 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-white">
              {site.trialOffer}
            </p>
          )}
          <h2 className="display text-5xl md:text-7xl">{title}</h2>
          <p className="mt-5 text-lg text-white/80">{text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="btn bg-ink text-bone hover:bg-ink-3">
              Book a visit
            </Link>
            <Link href="/pricing" className="btn border border-white/40 text-white hover:border-white">
              See pricing
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
