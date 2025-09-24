'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faDumbbell,
  faAward,
  faUsers,
  faHeart,
  faBolt,
  faFire,
  faTrophy,
  faStar,
  faPlay,
  faChevronRight,
  faArrowDown
} from '@fortawesome/free-solid-svg-icons';

export default function HomePage() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Navigation */}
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

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background with overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-red-900/50">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ef4444%22%20fill-opacity%3D%220.1%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20"></div>
        </div>

        {/* Floating elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-2 h-2 bg-red-500 rounded-full animate-ping"></div>
          <div className="absolute top-40 right-20 w-3 h-3 bg-orange-500 rounded-full animate-pulse"></div>
          <div className="absolute bottom-32 left-1/4 w-1 h-1 bg-red-400 rounded-full animate-ping"></div>
          <div className="absolute bottom-20 right-1/3 w-2 h-2 bg-orange-400 rounded-full animate-pulse"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <div className="animate-fade-in-up">
            <h1 className="text-6xl md:text-8xl font-black mb-6 bg-gradient-to-r from-white via-red-100 to-red-300 bg-clip-text text-transparent leading-tight">
              UNLEASH YOUR
              <span className="block bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
                BEAST MODE
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto text-gray-300 font-light leading-relaxed">
              Transform your limits. Forge your destiny. Join the elite fitness revolution where
              <span className="text-red-400 font-semibold"> champions are made</span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Link href="/signup" className="group bg-gradient-to-r from-red-500 to-orange-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-red-600 hover:to-orange-600 transition-all duration-300 transform hover:scale-105 shadow-2xl flex items-center">
                START YOUR JOURNEY
                <FontAwesomeIcon icon={faChevronRight} className="ml-2 group-hover:translate-x-1 transition-transform text-sm" />
              </Link>
              <Link href="/pricing" className="group border-2 border-red-500 text-red-500 px-8 py-4 rounded-full font-bold text-lg hover:bg-red-500 hover:text-white transition-all duration-300 transform hover:scale-105 flex items-center">
                <FontAwesomeIcon icon={faPlay} className="mr-2 text-sm" />
                VIEW PLANS
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                <div className="text-3xl font-black text-red-500 mb-1">500+</div>
                <p className="text-gray-300 text-sm">Active Warriors</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                <div className="text-3xl font-black text-orange-500 mb-1">10+</div>
                <p className="text-gray-300 text-sm">Elite Trainers</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                <div className="text-3xl font-black text-red-500 mb-1">24/7</div>
                <p className="text-gray-300 text-sm">Access</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                <div className="text-3xl font-black text-orange-500 mb-1">98%</div>
                <p className="text-gray-300 text-sm">Success Rate</p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-red-500 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-red-500 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black mb-6 bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
              ELITE TRAINING EXPERIENCE
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Discover what sets champions apart from the rest
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-2xl border border-red-500/20 hover:border-red-500/50 transition-all duration-300 transform hover:scale-105">
              <div className="bg-gradient-to-r from-red-500 to-orange-500 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <FontAwesomeIcon icon={faTrophy} className="text-2xl text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">ELITE TRAINERS</h3>
              <p className="text-gray-300 leading-relaxed">World-class certified trainers who've forged champions. Personal guidance that transforms ordinary into extraordinary.</p>
            </div>

            <div className="group bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-2xl border border-red-500/20 hover:border-red-500/50 transition-all duration-300 transform hover:scale-105">
              <div className="bg-gradient-to-r from-red-500 to-orange-500 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <FontAwesomeIcon icon={faBolt} className="text-2xl text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">CUTTING-EDGE GEAR</h3>
              <p className="text-gray-300 leading-relaxed">Military-grade equipment and technology. Every machine engineered for maximum performance and results.</p>
            </div>

            <div className="group bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-2xl border border-red-500/20 hover:border-red-500/50 transition-all duration-300 transform hover:scale-105">
              <div className="bg-gradient-to-r from-red-500 to-orange-500 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <FontAwesomeIcon icon={faFire} className="text-2xl text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">WARRIOR COMMUNITY</h3>
              <p className="text-gray-300 leading-relaxed">Join the brotherhood/sisterhood of elite athletes. Train alongside legends and become one yourself.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-r from-red-900/20 to-orange-900/20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black mb-6 text-white">
              CHAMPION STORIES
            </h2>
            <p className="text-xl text-gray-300">Real transformations. Real warriors. Real results.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-black/50 backdrop-blur-sm p-8 rounded-2xl border border-red-500/30">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                  A
                </div>
                <div className="ml-4">
                  <h4 className="text-white font-bold">Arjun Sharma</h4>
                  <div className="flex text-orange-500">
                    {[...Array(5)].map((_, i) => (
                      <FontAwesomeIcon key={i} icon={faStar} className="text-sm" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-300 italic leading-relaxed">
                "Transformed from 95kg to 75kg in 6 months. The trainers here don't just teach - they forge warriors. This place changed my life!"
              </p>
            </div>

            <div className="bg-black/50 backdrop-blur-sm p-8 rounded-2xl border border-red-500/30">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                  P
                </div>
                <div className="ml-4">
                  <h4 className="text-white font-bold">Priya Patel</h4>
                  <div className="flex text-orange-500">
                    {[...Array(5)].map((_, i) => (
                      <FontAwesomeIcon key={i} icon={faStar} className="text-sm" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-300 italic leading-relaxed">
                "From zero confidence to competing in bodybuilding. FitZone didn't just build my body - they built my soul. Pure excellence!"
              </p>
            </div>

            <div className="bg-black/50 backdrop-blur-sm p-8 rounded-2xl border border-red-500/30">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                  R
                </div>
                <div className="ml-4">
                  <h4 className="text-white font-bold">Raj Kumar</h4>
                  <div className="flex text-orange-500">
                    {[...Array(5)].map((_, i) => (
                      <FontAwesomeIcon key={i} icon={faStar} className="text-sm" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-300 italic leading-relaxed">
                "Gained 15kg muscle mass in 8 months. The equipment, environment, and energy here is unmatched. This is where legends train!"
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-red-600 via-red-500 to-orange-500 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-6xl font-black mb-6 text-white leading-tight">
            YOUR TRANSFORMATION
            <span className="block">STARTS NOW</span>
          </h2>
          <p className="text-2xl mb-12 text-white/90 max-w-3xl mx-auto font-light">
            Stop dreaming. Start doing. Join the elite ranks of FitZone warriors and unlock your true potential.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link href="/signup" className="group bg-white text-red-600 px-12 py-5 rounded-full font-black text-xl hover:bg-gray-100 transition-all duration-300 transform hover:scale-110 shadow-2xl flex items-center">
              CLAIM YOUR SPOT
              <FontAwesomeIcon icon={faChevronRight} className="ml-3 group-hover:translate-x-2 transition-transform text-sm" />
            </Link>
            <Link href="/contact" className="group border-3 border-white text-white px-12 py-5 rounded-full font-black text-xl hover:bg-white hover:text-red-600 transition-all duration-300 transform hover:scale-110 flex items-center">
              GET INFO
              <FontAwesomeIcon icon={faPlay} className="ml-3 text-sm" />
            </Link>
          </div>

          {/* Urgency indicator */}
          <div className="mt-12 bg-black/30 backdrop-blur-sm rounded-2xl p-6 inline-block">
            <p className="text-white font-bold text-lg mb-2">⚡ LIMITED TIME OFFER</p>
            <p className="text-white/80">First 50 members get 50% off + FREE personal training session</p>
          </div>
        </div>
      </section>

      {/* Footer */}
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
    </div>
  );
}