import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot, faPhone, faEnvelope, faClock } from '@fortawesome/free-solid-svg-icons';
import Logo from './Logo';
import { site, formatPhone, programs } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="border-t border-ink-line bg-ink">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo size="lg" />
          <p className="mt-6 max-w-sm text-bone/60">
            Personal training in bodybuilding and weightlifting, coached by {site.owner}. A unisex gym in {site.locality},{' '}
            {site.city}.
          </p>
          {site.instagram && (
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block text-sm font-semibold uppercase tracking-wider text-blood-light hover:underline"
            >
              Follow us on Instagram →
            </a>
          )}
        </div>

        <div className="md:col-span-3">
          <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-bone/40">Training</h3>
          <ul className="space-y-2.5">
            {programs.map((p) => (
              <li key={p.slug}>
                <Link href={`/training#${p.slug}`} className="text-bone/70 hover:text-blood-light">
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-bone/40">Visit us</h3>
          <ul className="space-y-4 text-bone/70">
            <li className="flex gap-3">
              <FontAwesomeIcon icon={faLocationDot} className="mt-1 w-4 text-blood-light" />
              <span>{site.address}</span>
            </li>
            {site.phone && (
              <li className="flex gap-3">
                <FontAwesomeIcon icon={faPhone} className="mt-1 w-4 text-blood-light" />
                <a href={`tel:+${site.phone}`} className="hover:text-blood-light">
                  {formatPhone(site.phone)}
                </a>
              </li>
            )}
            {site.email && (
              <li className="flex gap-3">
                <FontAwesomeIcon icon={faEnvelope} className="mt-1 w-4 text-blood-light" />
                <a href={`mailto:${site.email}`} className="hover:text-blood-light">
                  {site.email}
                </a>
              </li>
            )}
            {site.hours.length > 0 && (
              <li className="flex gap-3">
                <FontAwesomeIcon icon={faClock} className="mt-1 w-4 text-blood-light" />
                <span>
                  {site.hours.map((h) => (
                    <span key={h.days} className="block">
                      {h.days}: {h.time}
                    </span>
                  ))}
                </span>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="border-t border-ink-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-sm text-bone/40 md:flex-row md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/achievements" className="hover:text-bone">
              Achievements
            </Link>
            <Link href="/terms" className="hover:text-bone">
              Gym Rules & Terms
            </Link>
            <Link href="/contact" className="hover:text-bone">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
