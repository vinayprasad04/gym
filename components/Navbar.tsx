'use client';

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDumbbell, faUser, faSignOutAlt } from '@fortawesome/free-solid-svg-icons';

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="text-xl font-bold text-primary-600">
              <FontAwesomeIcon icon={faDumbbell} className="mr-2" />
              FitZone Gym
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            <Link href="/training" className="text-gray-700 hover:text-primary-600">
              Training
            </Link>
            <Link href="/pricing" className="text-gray-700 hover:text-primary-600">
              Pricing
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-primary-600">
              About
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-primary-600">
              Contact
            </Link>

            {session ? (
              <div className="flex items-center space-x-4">
                <Link
                  href={session.user.role === 'admin' ? '/admin' : '/dashboard'}
                  className="text-gray-700 hover:text-primary-600"
                >
                  <FontAwesomeIcon icon={faUser} className="mr-1" />
                  {session.user.role === 'admin' ? 'Admin' : 'Dashboard'}
                </Link>
                <button
                  onClick={() => signOut()}
                  className="text-gray-700 hover:text-red-600"
                >
                  <FontAwesomeIcon icon={faSignOutAlt} className="mr-1" />
                  Logout
                </button>
              </div>
            ) : (
              <Link
                href="/auth/login"
                className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}