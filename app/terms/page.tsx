import Layout from '@/components/Layout';
import { site } from '@/lib/site';

export const metadata = {
  title: `Gym Rules & Terms | ${site.name}`,
};

// Starter rules: review and edit these to match how the gym actually runs.
const sections = [
  {
    title: 'On the gym floor',
    items: [
      'Re-rack weights and return equipment after use.',
      'Wear clean sports shoes and proper workout clothing.',
      'Carry a towel and wipe down benches after use.',
      'Use a spotter for heavy lifts, and ask staff if you need one.',
      'Respect everyone training around you. Harassment of any kind is not tolerated.',
    ],
  },
  {
    title: 'Membership',
    items: [
      `Membership is charged monthly at ₹${site.monthlyFee.toLocaleString('en-IN')} and is for the member's personal use only.`,
      'Fees are paid in advance for the coming month.',
      'Personal training fees are agreed with the coach before starting.',
      'All fees, once paid, are non-refundable and non-transferable. Missed days are not carried over, and the membership period is not extended for any reason.',
    ],
  },
  {
    title: 'Health & safety',
    items: [
      'Tell your coach about any injury or medical condition before training.',
      'Stop and inform staff if you feel unwell during a workout.',
      'Members train at their own risk and should follow coaching instructions.',
    ],
  },
  {
    title: 'Your information',
    items: [
      'Details you share through the contact form are used only to respond to your enquiry.',
      'We do not sell or share your personal information.',
    ],
  },
];

export default function TermsPage() {
  return (
    <Layout>
      <section className="mx-auto max-w-3xl px-5 pb-24 pt-36 md:pt-44">
        <p className="eyebrow">{site.name}</p>
        <h1 className="display mt-5 text-6xl md:text-8xl">Gym rules & terms</h1>
        <div className="mt-14 space-y-12">
          {sections.map((s) => (
            <div key={s.title}>
              <h2 className="display text-3xl text-blood-light">{s.title}</h2>
              <ul className="mt-5 space-y-3">
                {s.items.map((i) => (
                  <li key={i} className="flex gap-3 text-bone/75">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blood" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-16 border-t border-ink-line pt-6 text-sm text-bone/40">
          Questions about these rules? Ask {site.owner} at the gym or through the contact page.
        </p>
      </section>
    </Layout>
  );
}
