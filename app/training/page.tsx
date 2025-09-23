import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDumbbell, faClock, faUsers, faHeart, faRunning, faFistRaised, faChevronRight } from '@fortawesome/free-solid-svg-icons';
import Layout from '../../components/Layout';

const trainingPrograms = [
  {
    id: 'strength-training',
    title: 'Strength Training',
    icon: faDumbbell,
    duration: '45-60 mins',
    level: 'All Levels',
    description: 'Build muscle mass and increase overall strength with our comprehensive weight training programs.',
    features: ['Free weights', 'Machine-guided workouts', 'Progressive overload', 'Form coaching'],
    image: '/images/strength-training.jpg'
  },
  {
    id: 'cardio-fitness',
    title: 'Cardio Fitness',
    icon: faHeart,
    duration: '30-45 mins',
    level: 'All Levels',
    description: 'Improve cardiovascular health and burn calories with high-energy cardio workouts.',
    features: ['Treadmill training', 'Cycling classes', 'HIIT workouts', 'Heart rate monitoring'],
    image: '/images/cardio-fitness.jpg'
  },
  {
    id: 'group-classes',
    title: 'Group Classes',
    icon: faUsers,
    duration: '45-60 mins',
    level: 'Beginner to Advanced',
    description: 'Join our energetic group fitness classes and workout with like-minded individuals.',
    features: ['Yoga sessions', 'Zumba dance', 'Spin classes', 'Boot camp'],
    image: '/images/group-classes.jpg'
  },
  {
    id: 'functional-training',
    title: 'Functional Training',
    icon: faRunning,
    duration: '30-45 mins',
    level: 'Intermediate',
    description: 'Train movements that help you perform daily activities with greater ease and efficiency.',
    features: ['Movement patterns', 'Core stability', 'Balance training', 'Mobility work'],
    image: '/images/functional-training.jpg'
  },
  {
    id: 'hiit-training',
    title: 'HIIT Training',
    icon: faClock,
    duration: '20-30 mins',
    level: 'Intermediate to Advanced',
    description: 'High-Intensity Interval Training for maximum calorie burn in minimal time.',
    features: ['Interval circuits', 'Metabolic conditioning', 'Quick results', 'Fat burning'],
    image: '/images/hiit-training.jpg'
  },
  {
    id: 'boxing-fitness',
    title: 'Boxing Fitness',
    icon: faFistRaised,
    duration: '45 mins',
    level: 'All Levels',
    description: 'Learn boxing techniques while getting an incredible full-body workout.',
    features: ['Technique training', 'Cardio boxing', 'Heavy bag work', 'Coordination'],
    image: '/images/boxing-fitness.jpg'
  }
];

export default function TrainingPage() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-red-900/50">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ef4444%22%20fill-opacity%3D%220.1%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-6xl md:text-7xl font-black mb-6 bg-gradient-to-r from-white via-red-100 to-red-300 bg-clip-text text-transparent">
            TRAINING PROGRAMS
          </h1>
          <p className="text-2xl mb-8 text-gray-300 font-light">
            Discover the perfect workout program for your <span className="text-red-400 font-semibold">fitness goals</span>
          </p>
        </div>
      </section>

      {/* Training Programs */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black mb-6 bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
              ELITE TRAINING PROGRAMS
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Choose your path to greatness
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trainingPrograms.map((program) => (
              <div key={program.id} className="group bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-red-500/20 hover:border-red-500/50 transition-all duration-300 transform hover:scale-105 overflow-hidden">
                <div className="h-48 bg-gradient-to-br from-red-900/20 to-orange-900/20 flex items-center justify-center">
                  <FontAwesomeIcon icon={program.icon} className="text-6xl text-red-500 group-hover:scale-110 transition-transform" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3 text-white">{program.title}</h3>
                  <div className="flex items-center text-sm text-gray-400 mb-4">
                    <FontAwesomeIcon icon={faClock} className="mr-2 text-red-500" />
                    <span className="mr-4">{program.duration}</span>
                    <span className="text-orange-400">{program.level}</span>
                  </div>
                  <p className="text-gray-300 mb-6 leading-relaxed">{program.description}</p>
                  <ul className="space-y-2 mb-6">
                    {program.features.map((feature, index) => (
                      <li key={index} className="text-sm text-gray-300 flex items-center">
                        <span className="text-red-500 mr-2">✓</span> {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/training/${program.id}`}
                    className="group/btn flex items-center justify-center w-full bg-gradient-to-r from-red-500 to-orange-500 text-white py-3 rounded-full font-bold hover:from-red-600 hover:to-orange-600 transition-all duration-300 transform hover:scale-105"
                  >
                    Learn More
                    <FontAwesomeIcon icon={faChevronRight} className="ml-2 group-hover/btn:translate-x-1 transition-transform text-sm" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Schedule */}
      <section className="py-20 bg-gradient-to-r from-red-900/20 to-orange-900/20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-5xl font-black text-center mb-12 text-white">CLASS SCHEDULE</h2>
          <div className="bg-black/50 backdrop-blur-sm rounded-2xl border border-red-500/30 overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-red-500 to-orange-500">
                <tr>
                  <th className="py-4 px-6 text-left text-white font-bold">Time</th>
                  <th className="py-4 px-6 text-left text-white font-bold">Monday</th>
                  <th className="py-4 px-6 text-left text-white font-bold">Tuesday</th>
                  <th className="py-4 px-6 text-left text-white font-bold">Wednesday</th>
                  <th className="py-4 px-6 text-left text-white font-bold">Thursday</th>
                  <th className="py-4 px-6 text-left text-white font-bold">Friday</th>
                  <th className="py-4 px-6 text-left text-white font-bold">Saturday</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-red-500/20">
                  <td className="py-4 px-6 font-bold text-red-400">6:00 AM</td>
                  <td className="py-4 px-6 text-gray-300">Morning Yoga</td>
                  <td className="py-4 px-6 text-gray-300">HIIT</td>
                  <td className="py-4 px-6 text-gray-300">Morning Yoga</td>
                  <td className="py-4 px-6 text-gray-300">HIIT</td>
                  <td className="py-4 px-6 text-gray-300">Morning Yoga</td>
                  <td className="py-4 px-6 text-gray-300">Strength Training</td>
                </tr>
                <tr className="border-b border-red-500/20 bg-red-900/10">
                  <td className="py-4 px-6 font-bold text-red-400">7:00 AM</td>
                  <td className="py-4 px-6 text-gray-300">Cardio Blast</td>
                  <td className="py-4 px-6 text-gray-300">Strength Training</td>
                  <td className="py-4 px-6 text-gray-300">Cardio Blast</td>
                  <td className="py-4 px-6 text-gray-300">Strength Training</td>
                  <td className="py-4 px-6 text-gray-300">Cardio Blast</td>
                  <td className="py-4 px-6 text-gray-300">Boxing Fitness</td>
                </tr>
                <tr className="border-b border-red-500/20">
                  <td className="py-4 px-6 font-bold text-red-400">6:00 PM</td>
                  <td className="py-4 px-6 text-gray-300">Zumba</td>
                  <td className="py-4 px-6 text-gray-300">Boxing Fitness</td>
                  <td className="py-4 px-6 text-gray-300">Yoga</td>
                  <td className="py-4 px-6 text-gray-300">HIIT</td>
                  <td className="py-4 px-6 text-gray-300">Zumba</td>
                  <td className="py-4 px-6 text-gray-300">Open Gym</td>
                </tr>
                <tr className="border-b border-red-500/20 bg-red-900/10">
                  <td className="py-4 px-6 font-bold text-red-400">7:00 PM</td>
                  <td className="py-4 px-6 text-gray-300">Strength Training</td>
                  <td className="py-4 px-6 text-gray-300">Functional Training</td>
                  <td className="py-4 px-6 text-gray-300">Strength Training</td>
                  <td className="py-4 px-6 text-gray-300">Functional Training</td>
                  <td className="py-4 px-6 text-gray-300">Strength Training</td>
                  <td className="py-4 px-6 text-gray-300">Open Gym</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-red-600 via-red-500 to-orange-500 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-6xl font-black mb-6 text-white leading-tight">
            READY TO START
            <span className="block">TRAINING?</span>
          </h2>
          <p className="text-2xl mb-12 text-white/90 max-w-3xl mx-auto font-light">
            Choose your membership plan and begin your fitness transformation today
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