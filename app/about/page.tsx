import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDumbbell, faAward, faUsers, faHeart, faChevronRight } from '@fortawesome/free-solid-svg-icons';
import Layout from '../../components/Layout';

export default function AboutPage() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-red-900/50">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ef4444%22%20fill-opacity%3D%220.1%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-6xl md:text-7xl font-black mb-6 bg-gradient-to-r from-white via-red-100 to-red-300 bg-clip-text text-transparent">
            ABOUT FITZONE
          </h1>
          <p className="text-2xl mb-8 text-gray-300 font-light">
            Empowering <span className="text-red-400 font-semibold">fitness journeys</span> since 2015
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-5xl font-black mb-8 bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">OUR STORY</h2>
              <p className="text-gray-300 mb-6 text-lg leading-relaxed">
                FitZone Gym was founded with a simple mission: to create a welcoming, supportive environment where people of all fitness levels can achieve their goals. What started as a small community gym has grown into a premier fitness destination.
              </p>
              <p className="text-gray-300 mb-6 text-lg leading-relaxed">
                We believe that fitness is not just about physical transformation, but about building confidence, discipline, and a healthier lifestyle. Our team of certified trainers and modern equipment ensure you have everything you need to succeed.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                Today, we're proud to serve hundreds of members who have made FitZone their fitness home. Join our community and discover what makes us different.
              </p>
            </div>
            <div className="bg-gradient-to-br from-red-900/20 to-orange-900/20 h-80 rounded-2xl border border-red-500/20 flex items-center justify-center">
              <FontAwesomeIcon icon={faDumbbell} className="text-8xl text-red-500" />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gradient-to-r from-red-900/20 to-orange-900/20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-5xl font-black text-center mb-16 text-white">OUR VALUES</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center group bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-red-500/20 hover:border-red-500/50 transition-all duration-300 transform hover:scale-105 p-8">
              <FontAwesomeIcon icon={faAward} className="text-6xl text-red-500 mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-2xl font-bold mb-4 text-white">Excellence</h3>
              <p className="text-gray-300 leading-relaxed">We strive for excellence in everything we do, from equipment maintenance to customer service.</p>
            </div>
            <div className="text-center group bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-red-500/20 hover:border-red-500/50 transition-all duration-300 transform hover:scale-105 p-8">
              <FontAwesomeIcon icon={faUsers} className="text-6xl text-red-500 mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-2xl font-bold mb-4 text-white">Community</h3>
              <p className="text-gray-300 leading-relaxed">We foster a supportive community where members encourage and motivate each other.</p>
            </div>
            <div className="text-center group bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-red-500/20 hover:border-red-500/50 transition-all duration-300 transform hover:scale-105 p-8">
              <FontAwesomeIcon icon={faHeart} className="text-6xl text-red-500 mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-2xl font-bold mb-4 text-white">Wellness</h3>
              <p className="text-gray-300 leading-relaxed">We promote holistic wellness that encompasses physical, mental, and emotional health.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-5xl font-black text-center mb-16 bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">MEET OUR TEAM</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'John Smith', role: 'Head Trainer', experience: '10+ years' },
              { name: 'Sarah Johnson', role: 'Yoga Instructor', experience: '8+ years' },
              { name: 'Mike Chen', role: 'Strength Coach', experience: '12+ years' }
            ].map((member, index) => (
              <div key={index} className="text-center group bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-red-500/20 hover:border-red-500/50 transition-all duration-300 transform hover:scale-105 p-8">
                <div className="w-32 h-32 bg-gradient-to-br from-red-900/30 to-orange-900/30 rounded-full mx-auto mb-6 flex items-center justify-center border-2 border-red-500/30 group-hover:border-red-500/50 transition-colors">
                  <FontAwesomeIcon icon={faDumbbell} className="text-3xl text-red-500" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{member.name}</h3>
                <p className="text-red-400 font-semibold mb-2">{member.role}</p>
                <p className="text-gray-300">{member.experience}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-red-600 via-red-500 to-orange-500 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-6xl font-black mb-6 text-white leading-tight">
            READY TO START
            <span className="block">YOUR JOURNEY?</span>
          </h2>
          <p className="text-2xl mb-12 text-white/90 max-w-3xl mx-auto font-light">
            Join our community and transform your fitness goals into reality
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link href="/pricing" className="group bg-white text-red-600 px-12 py-5 rounded-full font-black text-xl hover:bg-gray-100 transition-all duration-300 transform hover:scale-110 shadow-2xl flex items-center">
              VIEW PLANS
              <FontAwesomeIcon icon={faChevronRight} className="ml-3 group-hover:translate-x-2 transition-transform text-sm" />
            </Link>
            <Link href="/signup" className="group border-3 border-white text-white px-12 py-5 rounded-full font-black text-xl hover:bg-white hover:text-red-600 transition-all duration-300 transform hover:scale-110 flex items-center">
              JOIN NOW
              <FontAwesomeIcon icon={faChevronRight} className="ml-3 group-hover:translate-x-2 transition-transform text-sm" />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}