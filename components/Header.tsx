'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Logo from './Logo';

const links = [
  { href: '/', label: 'Home' },
  { href: '/training', label: 'Training' },
  { href: '/achievements', label: 'Achievements' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <motion.header
      initial={reduce ? false : { y: -90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? 'border-b border-ink-line bg-ink/90 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20">
        <Logo />

        <nav className="hidden items-center gap-6 lg:flex xl:gap-8" aria-label="Main">
          {links.map((l) => {
            const active = l.href === '/' ? pathname === '/' : pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`text-sm font-semibold uppercase tracking-wider transition-colors ${
                  active ? 'text-blood-light' : 'text-bone/70 hover:text-bone'
                }`}
              >
                {l.label}
              </Link>
            );
          })}
          <Link href="/contact" className="btn-blood !px-5 !py-2.5">
            Join Now
          </Link>
        </nav>

        <button
          type="button"
          className="relative h-10 w-10 lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span className={`absolute left-2 right-2 h-0.5 bg-bone transition ${open ? 'top-[19px] rotate-45' : 'top-3'}`} />
          <span className={`absolute left-2 right-2 top-[19px] h-0.5 bg-bone transition ${open ? 'opacity-0' : ''}`} />
          <span className={`absolute left-2 right-2 h-0.5 bg-bone transition ${open ? 'top-[19px] -rotate-45' : 'top-[26px]'}`} />
        </button>
      </div>

      {open && (
        <nav className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-ink-line bg-ink px-5 pb-10 pt-6 md:h-[calc(100dvh-5rem)] lg:hidden" aria-label="Mobile">
          <ul className="space-y-1">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="display block py-2 text-5xl text-bone hover:text-blood-light">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/contact" className="btn-blood mt-8 w-full">
            Join Now
          </Link>
        </nav>
      )}
    </motion.header>
  );
}
