import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot, faPhone, faEnvelope, faClock, faHeart } from '@fortawesome/free-solid-svg-icons';
import Layout from '@/components/Layout';
import Reveal from '@/components/Reveal';
import ContactForm from '@/components/ContactForm';
import SocialLinks from '@/components/SocialLinks';
import { PageHero } from '@/components/Blocks';
import { formatPhone, site, socialLinks, whatsappLink } from '@/lib/site';

export const metadata = {
  title: `Contact | ${site.name}`,
  description: `Get in touch with ${site.name} in ${site.locality}, ${site.city}. Ask about membership or personal training with ${site.owner}.`,
};

export default function ContactPage() {
  const wa = whatsappLink();
  const mapSrc = site.mapEmbed;
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.mapQuery)}`;

  return (
    <Layout>
      <PageHero
        eyebrow="Contact"
        title="Let's get"
        outline="started."
        intro="Questions about membership or personal training? Send a message, or drop by the gym."
        image="/images/women-barbell.jpg"
      />

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:py-28 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <ContactForm />
        </Reveal>

        <Reveal delay={0.1} className="space-y-5 lg:col-span-5">
          {(wa || site.phone) && (
            <div className="rounded-2xl bg-blood p-8 text-white">
              <p className="display text-4xl">Talk to {site.owner}</p>
              <p className="mt-2 text-white/80">Quickest way to get an answer.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                {wa && (
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="btn bg-ink text-bone hover:bg-ink-3">
                    WhatsApp
                  </a>
                )}
                {site.phone && (
                  <a href={`tel:+${site.phone}`} className="btn border border-white/40 text-white hover:border-white">
                    Call {formatPhone(site.phone)}
                  </a>
                )}
              </div>
            </div>
          )}

          <div className="card divide-y divide-ink-line">
            <div className="flex gap-4 p-6">
              <FontAwesomeIcon icon={faLocationDot} className="mt-1 w-5 text-blood-light" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bone/50">Address</p>
                <p className="mt-1 text-lg">{site.address}</p>
                <a href={directions} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-semibold text-blood-light hover:underline">
                  Get directions →
                </a>
              </div>
            </div>
            {site.phone && (
              <div className="flex gap-4 p-6">
                <FontAwesomeIcon icon={faPhone} className="mt-1 w-5 text-blood-light" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bone/50">Phone</p>
                  <a href={`tel:+${site.phone}`} className="mt-1 block text-lg hover:text-blood-light">
                    {formatPhone(site.phone)}
                  </a>
                </div>
              </div>
            )}
            {site.email && (
              <div className="flex gap-4 p-6">
                <FontAwesomeIcon icon={faEnvelope} className="mt-1 w-5 text-blood-light" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bone/50">Email</p>
                  <a href={`mailto:${site.email}`} className="mt-1 block text-lg hover:text-blood-light">
                    {site.email}
                  </a>
                </div>
              </div>
            )}
            {socialLinks.length > 0 && (
              <div className="flex gap-4 p-6">
                <FontAwesomeIcon icon={faHeart} className="mt-1 w-5 text-blood-light" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bone/50">Follow us</p>
                  <SocialLinks className="mt-3" />
                </div>
              </div>
            )}
            {site.hours.length > 0 && (
              <div className="flex gap-4 p-6">
                <FontAwesomeIcon icon={faClock} className="mt-1 w-5 text-blood-light" />
                <div className="w-full">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bone/50">Gym hours</p>
                  <dl className="mt-2 space-y-1">
                    {site.hours.map((h) => (
                      <div key={h.days} className="flex justify-between gap-4">
                        <dt className="text-bone/70">{h.days}</dt>
                        <dd>{h.time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            )}
          </div>

          <div className="overflow-hidden rounded-2xl border border-ink-line">
            <iframe
              title={`Map showing ${site.name}`}
              src={mapSrc}
              className="h-80 w-full"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </Reveal>
      </section>
    </Layout>
  );
}
