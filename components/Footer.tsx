import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faDumbbell,
  faAward,
  faUsers,
  faHeart,
} from '@fortawesome/free-solid-svg-icons';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-red-500/20">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="text-3xl font-black text-red-500 flex items-center mb-6">
              <FontAwesomeIcon icon={faDumbbell} className="mr-3 text-red-500 text-2xl" />
              <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
                FitZone
              </span>
            </Link>
            <p className="text-gray-300 text-lg leading-relaxed max-w-md">
              Where champions are forged. Where limits are shattered. Where your greatest self emerges.
            </p>
            <div className="flex space-x-4 mt-6">
              <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-orange-500 rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                <span className="text-white font-bold">f</span>
              </div>
              <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-orange-500 rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                <span className="text-white font-bold">t</span>
              </div>
              <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-orange-500 rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                <span className="text-white font-bold">i</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold text-xl mb-6">QUICK LINKS</h3>
            <ul className="space-y-3">
              <li><Link href="/about" className="text-gray-300 hover:text-red-500 transition-colors font-medium">About Us</Link></li>
              <li><Link href="/training" className="text-gray-300 hover:text-red-500 transition-colors font-medium">Training Programs</Link></li>
              <li><Link href="/pricing" className="text-gray-300 hover:text-red-500 transition-colors font-medium">Membership Plans</Link></li>
              <li><Link href="/contact" className="text-gray-300 hover:text-red-500 transition-colors font-medium">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-xl mb-6">CONTACT INFO</h3>
            <div className="space-y-4">
              <div className="flex items-center">
                <FontAwesomeIcon icon={faAward} className="text-red-500 mr-3 text-sm" />
                <span className="text-gray-300">123 Fitness Street<br />Mumbai, Maharashtra</span>
              </div>
              <div className="flex items-center">
                <FontAwesomeIcon icon={faHeart} className="text-red-500 mr-3 text-sm" />
                <span className="text-gray-300">+91 98765 43210</span>
              </div>
              <div className="flex items-center">
                <FontAwesomeIcon icon={faUsers} className="text-red-500 mr-3 text-sm" />
                <span className="text-gray-300">warriors@fitzone.com</span>
              </div>
            </div>

            <div className="mt-6 p-4 bg-gradient-to-r from-red-500/10 to-orange-500/10 rounded-xl border border-red-500/20">
              <h4 className="text-white font-bold mb-2">GYM HOURS</h4>
              <p className="text-gray-300 text-sm">Mon-Fri: 5:00 AM - 11:00 PM<br />Sat-Sun: 6:00 AM - 10:00 PM</p>
            </div>
          </div>
        </div>

        <div className="border-t border-red-500/20 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            &copy; 2024 FitZone Gym. All rights reserved. |
            <Link href="/terms" className="text-red-500 hover:text-red-400 ml-2">Terms & Conditions</Link> |
            <Link href="/terms" className="text-red-500 hover:text-red-400 ml-2">Privacy Policy</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}