import Image from 'next/image';
import Link from 'next/link';
import Layout from '@/components/Layout';
import HomeHero from '@/components/HomeHero';
import Reveal from '@/components/Reveal';
import { CtaBand, Marquee, SectionTitle } from '@/components/Blocks';
import { facilities, programs, site } from '@/lib/site';

const reasons = [
  {
    title: 'Coached by the owner',
    text: `${site.owner} owns the gym and coaches the clients. You train with the person who built the place, not a rotating cast of strangers.`,
  },
  {
    title: 'Bodybuilding & lifting focus',
    text: 'Free weights, barbells and racks come first. This is a gym for people who want to build muscle and get strong.',
  },
  {
    title: 'Unisex and welcoming',
    text: 'Men and women train side by side. Respect on the floor is a house rule, so everyone can focus on their own progress.',
  },
  {
    title: 'Fair, simple pricing',
    text: `Membership is ₹${site.monthlyFee.toLocaleString('en-IN')} a month. Personal training is priced for your goal, so you only pay for what you need.`,
  },
];

export default function HomePage() {
  return (
    <Layout>
      <HomeHero />

      <Marquee items={['Bodybuilding', 'Weightlifting', 'Powerlifting', 'Muscle Gain', 'Fat Loss', 'Unisex Gym']} />

      {/* Why us */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:py-32">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionTitle eyebrow="Why Muscle Build">
              Not a <span className="text-blood-light">chain.</span>
              <br />A real gym.
            </SectionTitle>
            <Reveal variant="image" delay={0.1} className="relative mt-10 hidden aspect-[4/5] overflow-hidden rounded-2xl lg:block">
              <Image
                src="/images/dumbbell-rack.jpg"
                alt="Rows of dumbbells on the gym floor"
                fill
                sizes="40vw"
                className="object-cover"
              />
            </Reveal>
          </div>
          <div className="lg:col-span-7 lg:pt-28">
            <ol className="divide-y divide-ink-line border-y border-ink-line">
              {reasons.map((r, i) => (
                <Reveal key={r.title} delay={i * 0.06}>
                  <li className="group grid grid-cols-[3.5rem_1fr] gap-4 py-8 md:grid-cols-[5rem_1fr]">
                    <span className="display text-3xl text-bone/25 transition-colors group-hover:text-blood-light md:text-5xl">
                      0{i + 1}
                    </span>
                    <div>
                      <h3 className="text-2xl font-bold md:text-3xl">{r.title}</h3>
                      <p className="mt-3 text-bone/60 md:text-lg">{r.text}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>

        {facilities.length > 0 && (
          <Reveal className="mt-16 border-t border-ink-line pt-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="eyebrow">Inside the gym</p>
              <Link
                href="/about#facilities"
                className="group text-sm font-semibold uppercase tracking-wider text-bone transition-colors hover:text-blood-light"
              >
                See the facilities <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </div>
            <ul className="mt-6 flex flex-wrap gap-3">
              {facilities.map((f) => (
                <li
                  key={f.title}
                  className="flex items-center gap-3 rounded-full border border-ink-line bg-ink-2 px-5 py-2.5 text-sm font-semibold md:text-base"
                >
                  <span className="h-2 w-2 shrink-0 rounded-full bg-blood" />
                  {f.title}
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </section>

      {/* Programs */}
      <section className="border-t border-ink-line bg-ink-2 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionTitle eyebrow="Personal training">
              Pick your <span className="text-blood-light">goal.</span>
            </SectionTitle>
            <Reveal>
              <p className="max-w-sm text-bone/60">
                Every client gets a plan built around them. These are the main categories {site.owner} coaches.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {programs.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 0.08}>
                <Link
                  href={`/training#${p.slug}`}
                  className="group relative block aspect-[4/5] overflow-hidden rounded-2xl border border-ink-line transition duration-500 hover:-translate-y-2 hover:border-blood/60 hover:shadow-[0_24px_60px_-20px_rgba(181,18,27,0.55)]"
                >
                  <Image
                    src={p.image}
                    alt=""
                    fill
                    sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blood-light">{p.kicker}</p>
                    <h3 className="display mt-2 text-4xl">{p.title}</h3>
                    <p className="mt-3 line-clamp-2 text-sm text-bone/70">{p.summary}</p>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-bone transition-colors group-hover:text-blood-light">
                      Learn more <span className="transition-transform group-hover:translate-x-1">→</span>
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Coach */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 md:py-32 lg:grid-cols-2">
        <div className="relative mx-auto w-full max-w-sm lg:mx-0">
          <div aria-hidden className="absolute -bottom-3 -right-3 h-full w-full rounded-2xl border-2 border-blood/70" />
          <Reveal variant="image" className="relative aspect-[3/4] overflow-hidden rounded-2xl">
            <Image
              src="/images/coach-sahil.jpg"
              alt={`${site.owner}, owner and head coach, at a weightlifting competition`}
              fill
              sizes="(min-width:1024px) 384px, 90vw"
              className="object-cover"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/50 via-ink/15 to-ink/15" />
            <div className="absolute left-4 top-4 rounded-full bg-blood px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
              Owner & certified head coach
            </div>
          </Reveal>
        </div>
        <div>
          <SectionTitle eyebrow="Meet your coach">
            Train with <span className="text-blood-light">{site.owner}.</span>
          </SectionTitle>
          <Reveal delay={0.1}>
            <p className="mt-8 text-lg text-bone/70">
              {site.owner} started {site.name} with one idea: give {site.locality} a serious place to train, where
              people get real coaching instead of a key card and a nod.
            </p>
            <p className="mt-4 text-lg text-bone/70">
              Every client trains one-on-one with a certified coach, {site.owner} or trainer Manish: a program written for you,
              form checked on every rep, diet guidance that fits your routine, and a coach who pushes you on the days
              you don&apos;t want to be pushed.
            </p>
            <Link href="/about" className="btn-ghost mt-10">
              Meet the coaches
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Achievements teaser */}
      <section className="border-y border-ink-line bg-ink-2">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionTitle eyebrow="Achievements">
              {site.yearsRunning} years.
              <br />
              <span className="text-blood-light">National-level</span> winners.
            </SectionTitle>
          </div>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-lg text-bone/70">
              Members trained here have won awards from local competitions up to national level, and almost every month
              someone brings a new one back to show {site.owner}.
            </p>
            <Link href="/achievements" className="btn-blood group mt-8">
              See our achievements
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Unisex */}
      <section className="grain relative overflow-hidden">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[420px] lg:min-h-[640px]">
            <Image src="/images/women-rack.jpg" alt="Woman training with a barbell in a squat rack" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="flex items-center bg-bone px-5 py-20 text-ink md:px-16">
            <Reveal className="max-w-lg">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-ink/60">
                <span className="block h-px w-8 bg-ink/60" />
                Unisex gym
              </p>
              <h2 className="display mt-4 text-5xl md:text-7xl">
                Strong
                <br />
                has no gender.
              </h2>
              <p className="mt-6 text-lg text-ink/70">
                Whether you&apos;re here for your first squat or your next competition, the floor is yours. Women get the
                same serious coaching, with programs built around their own goals.
              </p>
              <Link href="/training#women" className="btn mt-8 bg-ink text-bone hover:bg-ink-3">
                Women&apos;s strength training
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Pricing teaser */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:py-32">
        <SectionTitle eyebrow="Pricing" align="center">
          Simple. <span className="text-blood-light">Honest.</span>
        </SectionTitle>
        <div className="mx-auto mt-14 grid max-w-4xl gap-5 md:grid-cols-2">
          <Reveal className="card flex flex-col p-8 md:p-10">
            <p className="text-sm font-semibold uppercase tracking-widest text-bone/50">Gym membership</p>
            <p className="mt-4 flex items-baseline gap-2">
              <span className="display text-7xl">₹{site.monthlyFee.toLocaleString('en-IN')}</span>
              <span className="text-bone/50">/ month</span>
            </p>
            <p className="mt-4 text-bone/60">Full access to the gym floor, free weights and machines.</p>
            <Link href="/pricing" className="btn-ghost mt-8 self-start">
              What&apos;s included
            </Link>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col rounded-2xl bg-blood p-8 text-white md:p-10">
            <p className="text-sm font-semibold uppercase tracking-widest text-white/80">Personal training</p>
            <p className="display mt-4 text-6xl md:text-7xl">Your plan</p>
            <p className="mt-4 text-white/80">
              Priced per client, based on your goal and how often you train. Talk to {site.owner} for a quote.
            </p>
            <Link href="/contact" className="btn mt-8 bg-ink text-bone hover:bg-ink-3">
              Get a quote
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </Layout>
  );
}
