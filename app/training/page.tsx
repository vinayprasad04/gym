import Image from 'next/image';
import Link from 'next/link';
import Layout from '@/components/Layout';
import Reveal from '@/components/Reveal';
import { CtaBand, PageHero, SectionTitle } from '@/components/Blocks';
import { programs, site } from '@/lib/site';

export const metadata = {
  title: `Personal Training | ${site.name}`,
  description: `Bodybuilding, weightlifting, strength, fat loss and women's training with coach ${site.owner} in ${site.locality}, ${site.city}.`,
};

const steps = [
  { title: 'Talk', text: `Tell ${site.owner} your goal, your schedule and your training history.` },
  { title: 'Assess', text: 'A first session to check your form, strength, mobility and starting point.' },
  { title: 'Plan', text: 'A program and diet guidance built around you, with a price that fits the plan.' },
  { title: 'Train', text: 'Coached sessions, regular check-ins, and the plan adjusted as you progress.' },
];

export default function TrainingPage() {
  return (
    <Layout>
      <PageHero
        eyebrow="Personal training"
        title="Train with"
        outline="purpose."
        intro={`One-on-one coaching in bodybuilding and weightlifting. Pick a category, and ${site.owner} builds the plan around you.`}
        image="/images/spotter-press.jpg"
      />

      {/* Category jump bar */}
      <nav className="sticky top-16 z-30 border-y border-ink-line bg-ink/90 backdrop-blur-md md:top-20" aria-label="Training categories">
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-5 py-3 [scrollbar-width:none]">
          {programs.map((p) => (
            <a
              key={p.slug}
              href={`#${p.slug}`}
              className="whitespace-nowrap rounded-full border border-ink-line px-4 py-2 text-xs font-semibold uppercase tracking-wider text-bone/70 transition hover:border-blood-light hover:text-blood-light"
            >
              {p.title}
            </a>
          ))}
        </div>
      </nav>

      <div className="mx-auto max-w-7xl px-5">
        {programs.map((p, i) => (
          <section
            key={p.slug}
            id={p.slug}
            className="grid scroll-mt-36 items-center gap-10 border-b border-ink-line py-20 md:scroll-mt-40 md:py-28 lg:grid-cols-2 lg:gap-16"
          >
            <Reveal variant="image" className={`relative aspect-[5/4] overflow-hidden rounded-2xl ${i % 2 ? 'lg:order-2' : ''}`}>
              <Image src={p.image} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
              <span className="display absolute left-5 top-4 text-7xl text-blood-light/90 md:text-8xl">0{i + 1}</span>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="eyebrow">{p.kicker}</p>
              <h2 className="display mt-4 text-5xl md:text-7xl">{p.title}</h2>
              <p className="mt-6 text-lg text-bone/70">{p.summary}</p>
              <p className="mt-6 rounded-xl border border-ink-line bg-ink-2 px-5 py-4 text-sm text-bone/70">
                <span className="font-semibold uppercase tracking-wider text-blood-light">Best for: </span>
                {p.forWho}
              </p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {p.includes.map((item) => (
                  <li key={item} className="flex gap-3 text-bone/85">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blood" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href={`/contact?interest=${p.slug}`} className="btn-blood mt-8">
                Enquire about {p.title}
              </Link>
            </Reveal>
          </section>
        ))}
      </div>

      {/* How it works */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:py-32">
        <SectionTitle eyebrow="How it works">
          Four steps to <span className="text-blood-light">start.</span>
        </SectionTitle>
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-ink-line bg-ink-line sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08} className="bg-ink-2 p-8">
              <span className="display text-6xl text-blood-light">0{i + 1}</span>
              <h3 className="display mt-6 text-3xl">{s.title}</h3>
              <p className="mt-3 text-bone/60">{s.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand title="Not sure which one?" text={`Tell ${site.owner} your goal and get a recommendation. The right program depends on where you're starting, and that's what the first chat is for.`} />
    </Layout>
  );
}
