import Link from 'next/link';
import { Emblem } from './Emblem';

export default function Logo({ size = 'md' }: { size?: 'md' | 'lg' }) {
  const big = size === 'lg';
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="Muscle Build Unisex Gym, home">
      <Emblem
        className={`shrink-0 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105 ${
          big ? 'h-20 w-20' : 'h-11 w-11'
        }`}
      />
      <span className="leading-none">
        <span className={`block font-display uppercase tracking-wide text-bone ${big ? 'text-4xl' : 'text-xl'}`}>
          Muscle Build
        </span>
        <span
          className={`mt-1 block font-semibold uppercase tracking-[0.35em] text-bone/50 ${big ? 'text-xs' : 'text-[10px]'}`}
        >
          Unisex Gym
        </span>
      </span>
    </Link>
  );
}
