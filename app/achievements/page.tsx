import Image from 'next/image';
import Link from 'next/link';
import Layout from '@/components/Layout';
import Reveal from '@/components/Reveal';
import { CtaBand, Marquee, PageHero, SectionTitle } from '@/components/Blocks';
import { achievements, site } from '@/lib/site';

export const metadata = {
  title: `Achievements | ${site.name}`,
  description: `${site.yearsRunning} years of ${site.name} in ${site.locality}, ${site.city}. Members coached by ${site.owner} have won awards at local and national level.`,
};

const highlights = [
  { big: site.yearsRunning, unit: 'years', text: `of serious training in ${site.locality}` },
  { big: 'National', unit: 'level', text: 'awards won by members trained here' },
  { big: 'Every', unit: 'month', text: 'a new award comes back to the gym' },
];

const levels = [
  {
    tag: 'Level 01',
    title: 'Local competitions',
    text: 'Where most of our members compete for the first time. Many come back with their first medal, and the confidence to aim higher.',
  },
  {
    tag: 'Level 02',
    title: 'National level',
    text: `Members trained at ${site.name} have gone on to win awards at national level. Proof that a neighbourhood gym can build athletes who win on the biggest stage.`,
  },
];

const path = [
  { title: 'Learn', text: 'Technique first. Every future winner starts by learning to lift properly.' },
  { title: 'Build', text: 'Months of consistent training and eating right. This is where the result is really made.' },
  { title: 'Prepare', text: `A plan for the day itself, built with ${site.owner}: the final weeks, the details, the nerves.` },
  { title: 'Compete', text: 'Step up, give everything, and bring the award back to the gym.' },
];

const levelLabel = { local: 'Local', national: 'National' } as const;

export default function AchievementsPage() {
  return (
    <Layout>
      <PageHero
        eyebrow="Achievements"
        title="Trained here."
        outline="Won there."
        intro={`${site.yearsRunning} years of ${site.name}, and members who have gone on to win at local and national level.`}
        image="/images/pullup.jpg"
      />

      {/* Highlights */}
      <section className="border-b border-ink-line">
        <div className="mx-auto grid max-w-7xl divide-y divide-ink-line px-5 md:grid-cols-3 md:divide-x md:divide-y-0">
          {highlights.map((h, i) => (
            <Reveal key={h.unit} delay={i * 0.1} className="py-10 md:px-10 md:py-16 md:first:pl-0">
              <p className="display text-6xl text-blood-light md:text-7xl lg:text-8xl">
                {h.big} <span className="text-bone">{h.unit}</span>
              </p>
              <p className="mt-3 text-bone/60 md:text-lg">{h.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* The monthly ritual */}
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:py-32 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionTitle eyebrow="A gym tradition">
            The best day
            <br />
            of the <span className="text-blood-light">month.</span>
          </SectionTitle>
        </div>
        <Reveal delay={0.1} className="space-y-6 text-lg text-bone/70 lg:col-span-7 lg:pt-12">
          <p className="text-2xl font-medium leading-snug text-bone md:text-3xl">
            Almost every month, someone walks into {site.name} holding a new medal or trophy, and the first person they
            show it to is {site.owner}.
          </p>
          <p>
            That moment is what this gym is about. Behind every award is a member who kept turning up, trained when it
            was hard, and trusted the plan.
          </p>
          <p>
            {site.name} has been coaching people in {site.locality} for {site.yearsRunning} years. In that time, members
            have brought home awards from local competitions all the way up to national level.
          </p>
        </Reveal>
      </section>

      <Marquee items={['Train', 'Compete', 'Win', 'Repeat', 'Local', 'National']} />

      {/* Levels */}
      <section className="border-b border-ink-line bg-ink-2 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5">
          <SectionTitle eyebrow="Where our members win">
            From the first medal
            <br />
            to the <span className="text-blood-light">national stage.</span>
          </SectionTitle>
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {levels.map((l, i) => (
              <Reveal
                key={l.title}
                delay={i * 0.1}
                className={`flex h-full flex-col rounded-2xl p-8 md:p-12 ${
                  i === 1 ? 'bg-blood text-white' : 'border border-ink-line bg-ink'
                }`}
              >
                <p
                  className={`text-xs font-semibold uppercase tracking-[0.25em] ${
                    i === 1 ? 'text-white/70' : 'text-blood-light'
                  }`}
                >
                  {l.tag}
                </p>
                <h3 className="display mt-6 text-5xl md:text-6xl">{l.title}</h3>
                <p className={`mt-5 text-lg ${i === 1 ? 'text-white/85' : 'text-bone/65'}`}>{l.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Wall of Fame: only shown once real results are added in lib/site.ts */}
      {achievements.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 py-24 md:py-32">
          <SectionTitle eyebrow="Wall of fame">
            Our <span className="text-blood-light">winners.</span>
          </SectionTitle>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {achievements.map((a, i) => (
              <Reveal key={`${a.name}-${a.event}-${a.year}`} delay={(i % 3) * 0.08} className="card h-full overflow-hidden">
                {a.image && (
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={a.image}
                      alt={`${a.name}, ${a.title}`}
                      fill
                      sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="p-7">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                        a.level === 'national' ? 'bg-blood text-white' : 'border border-ink-line text-bone/70'
                      }`}
                    >
                      {levelLabel[a.level]}
                    </span>
                    <span className="display text-2xl text-bone/30">{a.year}</span>
                  </div>
                  <h3 className="display mt-5 text-3xl">{a.name}</h3>
                  <p className="mt-2 font-semibold text-blood-light">{a.title}</p>
                  <p className="mt-1 text-sm text-bone/60">{a.event}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Path */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:py-32">
        <SectionTitle eyebrow="How a winner is made">
          No shortcuts. <span className="text-blood-light">Four stages.</span>
        </SectionTitle>
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-ink-line bg-ink-line sm:grid-cols-2 lg:grid-cols-4">
          {path.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08} className="h-full bg-ink-2 p-8">
              <span className="display text-6xl text-blood-light">0{i + 1}</span>
              <h3 className="display mt-6 text-3xl">{s.title}</h3>
              <p className="mt-3 text-bone/60">{s.text}</p>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2} className="mt-10 flex flex-wrap gap-3">
          <Link href="/contact?interest=physique" className="btn-blood">
            I want to compete
          </Link>
          <Link href="/training" className="btn-ghost">
            See the training
          </Link>
        </Reveal>
      </section>

      <CtaBand
        title="Your name next?"
        text={`Every winner from this gym started as a beginner. Come in, meet ${site.owner}, and start the work.`}
      />
    </Layout>
  );
}
