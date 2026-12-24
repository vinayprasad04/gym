import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebookF, faInstagram, faYoutube } from '@fortawesome/free-brands-svg-icons';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { site, socialLinks, type SocialLabel } from '@/lib/site';

const icons: Record<SocialLabel, IconDefinition> = {
  Instagram: faInstagram,
  YouTube: faYoutube,
  Facebook: faFacebookF,
};

export default function SocialLinks({ className = '' }: { className?: string }) {
  if (socialLinks.length === 0) return null;
  return (
    <ul className={`flex flex-wrap gap-3 ${className}`}>
      {socialLinks.map((s) => (
        <li key={s.label}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${site.shortName} on ${s.label}`}
            title={s.label}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-line bg-ink-2 text-bone/70 transition-colors hover:border-blood/60 hover:text-blood-light"
          >
            <FontAwesomeIcon icon={icons[s.label]} className="h-5 w-5" />
          </a>
        </li>
      ))}
    </ul>
  );
}
