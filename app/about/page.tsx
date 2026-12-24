import Image from 'next/image';
import Layout from '@/components/Layout';
import Reveal from '@/components/Reveal';
import { Emblem } from '@/components/Emblem';
import { CtaBand, Marquee, PageHero, SectionTitle } from '@/components/Blocks';
import { facilities, site, trainers } from '@/lib/site';

export const metadata = {
  title: `About | ${site.name}`,
  description: `${site.name} is a unisex bodybuilding and weightlifting gym in ${site.locality}, ${site.city}, owned and coached by ${site.owner}.`,
};

const values = [
  { title: 'Form first', text: 'Heavy weight comes after good technique. Every client learns to lift properly before lifting big.' },
  { title: 'Respect the floor', text: 'Re-rack your weights, share equipment, and respect everyone training around you.' },
  { title: 'Consistency wins', text: 'There is no magic program. Turning up, training hard and eating right is what builds a physique.' },
  { title: 'Everyone belongs', text: 'Men, women, beginners and competitors. If you are here to work, you are welcome here.' },
];

export default function AboutPage() {
  return (
    <Layout>
      <PageHero
        eyebrow={`${site.locality}, ${site.city}`}
        title="Built on"
        outline="iron."
        intro={`${site.name} is a bodybuilding and weightlifting gym for anyone who wants to train seriously, coached by owner ${site.owner}.`}
        image="/images/back-flex.jpg"
      />

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:py-32 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionTitle eyebrow="Our story">
            More than
            <br />a <span className="text-blood-light">gym.</span>
          </SectionTitle>
          <Reveal delay={0.15} className="mt-10 hidden lg:block">
            <Emblem title={`${site.name} logo`} className="h-72 w-72" />
          </Reveal>
        </div>
        <Reveal delay={0.1} className="space-y-6 text-lg text-bone/70 lg:col-span-7 lg:pt-12">
          <p className="text-2xl font-medium leading-snug text-bone md:text-3xl">
            {site.owner} built {site.name} so that {site.locality} would have a place where people get real results,
            not just a membership card.
          </p>
          <p>
            The focus here is simple: bodybuilding and weightlifting, done properly. Free weights and barbells take
            centre stage, and personal training is at the heart of what we do.
          </p>
          <p>
            Every personal training client works one-on-one with a coach, {site.owner} or trainer Manish. That means a
            program that fits your body and your schedule, technique you can trust under a heavy bar, and someone who
            notices when you are ready to push harder.
          </p>
          <p>
            And it is a unisex gym in the truest sense. Men and women train on the same floor, with the same respect and
            the same standard of coaching.
          </p>
        </Reveal>
      </section>

      <Marquee items={['Form first', 'Lift heavy', 'Eat right', 'Show up', 'Repeat']} />

      {/* Coaches */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:py-32">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionTitle eyebrow="The team">
            Meet your <span className="text-blood-light">coaches.</span>
          </SectionTitle>
          <Reveal>
            <p className="max-w-sm text-bone/60">
              Two certified coaches, one standard: proper technique, serious programs and honest attention on every
              member.
            </p>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {trainers.map((t, i) => (
            <Reveal
              key={t.name}
              delay={i * 0.1}
              className="card group relative h-full overflow-hidden p-6 transition-colors duration-500 hover:border-blood/60 md:p-8"
            >
              <span
                aria-hidden
                className="display pointer-events-none absolute -right-3 -top-8 text-[9rem] leading-none text-bone/[0.04] transition-colors duration-500 group-hover:text-blood/10"
              >
                0{i + 1}
              </span>
              <div className="relative flex flex-col gap-7 sm:flex-row">
                <div className="relative w-36 shrink-0 self-start sm:w-40 md:w-48">
                  <div aria-hidden className="absolute -bottom-2.5 -right-2.5 h-full w-full rounded-xl border-2 border-blood/70" />
                  <div className="relative aspect-[3/4] overflow-hidden rounded-xl">
                    <Image
                      src={t.image}
                      alt={`${t.name}, ${t.role.toLowerCase()} at ${site.name}`}
                      fill
                      sizes="192px"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/50 via-ink/15 to-ink/15" />
                  </div>
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blood-light">{t.role}</p>
                  <h3 className="display mt-2 text-4xl md:text-5xl">{t.name}</h3>
                  <p className="mt-3 text-bone/60">{t.bio}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {t.specialities.map((s) => (
                      <li
                        key={s}
                        className="rounded-full border border-ink-line bg-ink px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-bone/80"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Facilities */}
      {facilities.length > 0 && (
        <section id="facilities" className="scroll-mt-24 border-t border-ink-line py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-5">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionTitle eyebrow="Inside the gym">
                Built to <span className="text-blood-light">lift.</span>
              </SectionTitle>
              <Reveal>
                <p className="max-w-sm text-bone/60">
                  Everything on the floor is there for one reason: to help you build muscle and get strong.
                </p>
              </Reveal>
            </div>
            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {facilities.map((f, i) => (
                <Reveal
                  key={f.title}
                  delay={(i % 4) * 0.06}
                  className={`card group h-full p-8 transition-colors hover:border-blood/60 ${
                    i === 0 ? 'bg-blood text-white sm:col-span-2' : ''
                  }`}
                >
                  <span className={`display text-4xl ${i === 0 ? 'text-white/40' : 'text-bone/20'}`}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className={`display mt-5 ${i === 0 ? 'text-4xl md:text-5xl' : 'text-3xl'}`}>{f.title}</h3>
                  <p className={`mt-3 ${i === 0 ? 'max-w-md text-white/80' : 'text-bone/60'}`}>{f.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Values */}
      <section className="border-t border-ink-line bg-ink-2 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5">
          <SectionTitle eyebrow="What we stand for">
            House <span className="text-blood-light">rules.</span>
          </SectionTitle>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08} className="card h-full bg-ink p-8">
                <span className="display text-5xl text-bone/20">0{i + 1}</span>
                <h3 className="display mt-6 text-3xl text-blood-light">{v.title}</h3>
                <p className="mt-3 text-bone/60">{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </Layout>
  );
}
