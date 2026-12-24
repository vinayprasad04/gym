import Link from 'next/link';
import Layout from '@/components/Layout';
import Reveal from '@/components/Reveal';
import { CtaBand, PageHero, SectionTitle } from '@/components/Blocks';
import { formatPhone, site } from '@/lib/site';

export const metadata = {
  title: `Pricing | ${site.name}`,
  description: `Gym membership at ₹${site.monthlyFee}/month. Personal training priced per client with coach ${site.owner}.`,
};

const fee = `₹${site.monthlyFee.toLocaleString('en-IN')}`;

const membership = [
  'Full access to the gym floor',
  'Free weights, barbells and racks',
  'Strength machines',
  'Open to men and women',
];

const ptFactors = [
  { title: 'Your goal', text: 'Muscle gain, fat loss, strength or contest prep each need a different level of planning.' },
  { title: 'Sessions per week', text: 'How many coached sessions you want with ' + site.owner + ' each week.' },
  { title: 'Plan length', text: 'A short starter block or a longer program with regular check-ins.' },
  { title: 'Diet support', text: 'Whether you want diet planning and tracking alongside your training.' },
];

const faqs = [
  {
    q: 'Why is the personal training price not listed?',
    a: `Because no two clients need the same thing. A beginner learning the basics and an athlete preparing for a show need very different amounts of coaching. ${site.owner} gives you a price after understanding your goal.`,
  },
  {
    q: 'I have never been to a gym. Is this for me?',
    a: 'Yes. Beginner Foundations exists exactly for that. You will learn the movements properly from day one.',
  },
  {
    q: 'Can women train here?',
    a: `Yes. ${site.name} is a unisex gym, and women get the same serious coaching, with programs built around their goals.`,
  },
  {
    q: 'Can I get a refund or extend my dates?',
    a: 'No. Once a fee is paid, it is not refunded or transferred, and the membership period is not extended for missed days. Please be sure before you pay.',
  },
  {
    q: 'How do I join?',
    a: `Fill in the contact form, call or WhatsApp us on ${formatPhone(site.phone)}, or just visit the gym. Your first day is a free trial, so you can train once before you decide.`,
  },
];

export default function PricingPage() {
  return (
    <Layout>
      <PageHero
        eyebrow="Pricing"
        title="Invest in"
        outline="yourself."
        intro={`One simple membership, and personal training priced around your goal.`}
        image="/images/gym-floor.jpg"
      />

      <section className="mx-auto max-w-7xl px-5 py-20 md:py-28">
        <div className="grid gap-5 lg:grid-cols-2">
          <Reveal className="card relative flex h-full flex-col p-8 md:p-12">
            {site.trialOffer && (
              <span className="mb-5 self-start rounded-full bg-blood px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white sm:absolute sm:right-6 sm:top-6 sm:mb-0">
                {site.trialOffer}
              </span>
            )}
            <p className="eyebrow">Gym membership</p>
            <p className="mt-8 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="display text-7xl sm:text-8xl md:text-9xl">{fee}</span>
              <span className="text-lg text-bone/50">/ month</span>
            </p>
            <p className="mt-4 text-bone/60">Train on your own schedule with full access to the gym.</p>
            <ul className="mt-8 space-y-4 border-t border-ink-line pt-8">
              {membership.map((m) => (
                <li key={m} className="flex items-center gap-3">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-blood/15 text-xs text-blood-light">✓</span>
                  {m}
                </li>
              ))}
            </ul>
            <Link href="/contact?interest=membership" className="btn-ghost mt-10 self-start">
              Join the gym
            </Link>
          </Reveal>

          <Reveal delay={0.1} className="relative flex h-full flex-col overflow-hidden rounded-2xl bg-blood p-8 text-white md:p-12">
            <span className="mb-5 self-start rounded-full bg-ink px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-blood-light sm:absolute sm:right-6 sm:top-6 sm:mb-0">
              Our speciality
            </span>
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-white/80">
              <span className="block h-px w-8 bg-white/60" />
              Personal training
            </p>
            <p className="display mt-8 text-6xl sm:text-7xl md:text-8xl">Custom</p>
            <p className="mt-4 text-white/80">
              One-on-one coaching with {site.owner} in bodybuilding and weightlifting. Your price depends on your plan.
            </p>
            <div className="mt-8 grid gap-4 border-t border-white/20 pt-8 sm:grid-cols-2">
              {ptFactors.map((f) => (
                <div key={f.title}>
                  <p className="font-bold">{f.title}</p>
                  <p className="mt-1 text-sm text-white/80">{f.text}</p>
                </div>
              ))}
            </div>
            <Link href="/contact?interest=pt" className="btn mt-10 self-start bg-ink text-bone hover:bg-ink-3">
              Get your quote
            </Link>
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <p className="mt-6 text-sm text-bone/50">
            Please note: fees once paid are not refunded, transferred or extended. See the{' '}
            <Link href="/terms" className="font-semibold text-blood-light hover:underline">
              gym rules &amp; terms
            </Link>
            .
          </p>
        </Reveal>
      </section>

      <section className="border-t border-ink-line bg-ink-2 py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionTitle eyebrow="FAQ">
              Good <span className="text-blood-light">questions.</span>
            </SectionTitle>
          </div>
          <div className="lg:col-span-7">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.05}>
                <details className="group border-b border-ink-line py-6 [&_summary::-webkit-details-marker]:hidden" open={i === 0}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-xl font-bold">
                    {f.q}
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ink-line text-blood-light transition group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-4 max-w-2xl text-bone/65">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </Layout>
  );
}
