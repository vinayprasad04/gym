import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDumbbell, faClock, faUsers, faArrowLeft, faCheck } from '@fortawesome/free-solid-svg-icons';

const programData: Record<string, any> = {
  'strength-training': {
    title: 'Strength Training',
    icon: faDumbbell,
    duration: '45-60 mins',
    level: 'All Levels',
    description: 'Build muscle mass and increase overall strength with our comprehensive weight training programs.',
    longDescription: 'Our strength training program is designed to help you build lean muscle mass, increase bone density, and boost your metabolism. Whether you\'re a beginner or an experienced lifter, our certified trainers will help you achieve your strength goals safely and effectively.',
    benefits: [
      'Increased muscle mass and strength',
      'Improved bone density',
      'Enhanced metabolism',
      'Better functional movement',
      'Injury prevention',
      'Improved confidence'
    ],
    schedule: [
      { day: 'Monday', time: '7:00 AM', duration: '60 mins' },
      { day: 'Monday', time: '7:00 PM', duration: '60 mins' },
      { day: 'Wednesday', time: '7:00 AM', duration: '60 mins' },
      { day: 'Wednesday', time: '7:00 PM', duration: '60 mins' },
      { day: 'Friday', time: '7:00 AM', duration: '60 mins' },
      { day: 'Friday', time: '7:00 PM', duration: '60 mins' },
      { day: 'Saturday', time: '6:00 AM', duration: '60 mins' }
    ],
    equipment: ['Free weights', 'Barbells', 'Dumbbells', 'Resistance machines', 'Cable systems'],
    prerequisites: 'No experience required. Basic fitness assessment recommended.'
  },
  // Add other programs here for completeness
};

interface ProgramPageProps {
  params: {
    program: string;
  };
}

export default function ProgramPage({ params }: ProgramPageProps) {
  const program = programData[params.program];

  if (!program) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Program Not Found</h1>
          <Link href="/training" className="text-primary-600 hover:underline">
            ← Back to Training Programs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Navigation */}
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
              <Link href="/training" className="text-primary-600 font-semibold">Training</Link>
              <Link href="/pricing" className="text-gray-700 hover:text-primary-600">Pricing</Link>
              <Link href="/about" className="text-gray-700 hover:text-primary-600">About</Link>
              <Link href="/contact" className="text-gray-700 hover:text-primary-600">Contact</Link>
              <Link href="/auth/login" className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700">
                Login
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Back Link */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <Link href="/training" className="text-primary-600 hover:underline flex items-center">
          <FontAwesomeIcon icon={faArrowLeft} className="mr-2" />
          Back to Training Programs
        </Link>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-center mb-6">
            <FontAwesomeIcon icon={program.icon} className="text-6xl" />
          </div>
          <h1 className="text-4xl font-bold text-center mb-4">{program.title}</h1>
          <div className="flex items-center justify-center text-xl space-x-6">
            <div className="flex items-center">
              <FontAwesomeIcon icon={faClock} className="mr-2" />
              <span>{program.duration}</span>
            </div>
            <div className="flex items-center">
              <FontAwesomeIcon icon={faUsers} className="mr-2" />
              <span>{program.level}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Program Details */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Description */}
            <div>
              <h2 className="text-3xl font-bold mb-6">About This Program</h2>
              <p className="text-gray-600 mb-6 text-lg">{program.longDescription}</p>

              <h3 className="text-xl font-bold mb-4">Program Benefits</h3>
              <ul className="space-y-2">
                {program.benefits.map((benefit: string, index: number) => (
                  <li key={index} className="flex items-center">
                    <FontAwesomeIcon icon={faCheck} className="text-green-500 mr-3" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Schedule & Details */}
            <div>
              <h3 className="text-xl font-bold mb-4">Class Schedule</h3>
              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <div className="space-y-3">
                  {program.schedule.map((session: any, index: number) => (
                    <div key={index} className="flex justify-between items-center">
                      <span className="font-semibold">{session.day}</span>
                      <span>{session.time}</span>
                      <span className="text-gray-600">{session.duration}</span>
                    </div>
                  ))}
                </div>
              </div>

              <h3 className="text-xl font-bold mb-4">Equipment Used</h3>
              <ul className="space-y-1 mb-6">
                {program.equipment.map((item: string, index: number) => (
                  <li key={index} className="text-gray-600">• {item}</li>
                ))}
              </ul>

              <h3 className="text-xl font-bold mb-4">Prerequisites</h3>
              <p className="text-gray-600 mb-6">{program.prerequisites}</p>

              <Link
                href="/auth/register"
                className="block w-full text-center bg-primary-600 text-white py-3 rounded-md font-semibold hover:bg-primary-700"
              >
                Join This Program
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8">Join FitZone Gym today and start your {program.title.toLowerCase()} journey</p>
          <div className="space-x-4">
            <Link href="/pricing" className="bg-white text-primary-600 px-8 py-3 rounded-md font-semibold hover:bg-gray-100">
              View Membership Plans
            </Link>
            <Link href="/contact" className="border-2 border-white text-white px-8 py-3 rounded-md font-semibold hover:bg-white hover:text-primary-600">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold mb-4">FitZone Gym</h3>
              <p className="text-gray-400">Your fitness journey starts here. Join us today!</p>
            </div>
            <div>
              <h3 className="font-bold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/about" className="hover:text-white">About</Link></li>
                <li><Link href="/training" className="hover:text-white">Training</Link></li>
                <li><Link href="/pricing" className="hover:text-white">Pricing</Link></li>
                <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Legal</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/terms" className="hover:text-white">Terms & Conditions</Link></li>
                <li><Link href="/terms" className="hover:text-white">Privacy Policy</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Contact Info</h3>
              <p className="text-gray-400">123 Fitness Street<br />City, State 12345<br />+91 98765 43210</p>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 FitZone Gym. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}