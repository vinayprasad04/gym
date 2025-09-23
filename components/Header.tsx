'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDumbbell } from '@fortawesome/free-solid-svg-icons';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      isScrolled
        ? 'bg-black/90 backdrop-blur-md shadow-lg border-b border-red-500/20'
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold text-red-500 flex items-center">
              <FontAwesomeIcon icon={faDumbbell} className="mr-2 text-red-500" />
              <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
                FitZone
              </span>
            </Link>
          </div>
          <div className="flex items-center space-x-6">
            <Link href="/training" className="text-gray-300 hover:text-red-500 transition-colors font-medium">Training</Link>
            <Link href="/pricing" className="text-gray-300 hover:text-red-500 transition-colors font-medium">Pricing</Link>
            <Link href="/about" className="text-gray-300 hover:text-red-500 transition-colors font-medium">About</Link>
            <Link href="/contact" className="text-gray-300 hover:text-red-500 transition-colors font-medium">Contact</Link>
            <Link href="/login" className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-6 py-2 rounded-full hover:from-red-600 hover:to-orange-600 transition-all duration-300 transform hover:scale-105 font-semibold shadow-lg">
              Login
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}