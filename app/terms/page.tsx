import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDumbbell } from '@fortawesome/free-solid-svg-icons';

export default function TermsPage() {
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
              <Link href="/training" className="text-gray-700 hover:text-primary-600">Training</Link>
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

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold mb-8">Terms & Conditions</h1>

        <div className="prose max-w-none">
          <h2 className="text-2xl font-bold mt-8 mb-4">1. Membership Terms</h2>
          <p className="mb-4">
            By purchasing a membership at FitZone Gym, you agree to abide by all gym rules and regulations.
            Memberships are non-transferable and non-refundable unless specified otherwise.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">2. Payment Policy</h2>
          <p className="mb-4">
            All membership fees must be paid in advance. We accept cash, UPI, and other digital payment methods.
            Late payments may result in suspension of membership privileges.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">3. Facility Usage</h2>
          <p className="mb-4">
            Members must follow all safety guidelines and use equipment properly. Inappropriate behavior
            or misuse of equipment may result in membership termination without refund.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">4. Health and Safety</h2>
          <p className="mb-4">
            Members exercise at their own risk. FitZone Gym is not liable for any injuries sustained
            on the premises. Consult with a healthcare provider before beginning any exercise program.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">5. Privacy Policy</h2>
          <p className="mb-4">
            We collect and process personal information in accordance with applicable privacy laws.
            Your information is used solely for membership management and communication purposes.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">6. Cancellation Policy</h2>
          <p className="mb-4">
            Membership cancellations must be requested in writing at least 30 days before the next billing cycle.
            Refunds are not provided for unused portions of paid memberships.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">7. Code of Conduct</h2>
          <p className="mb-4">
            All members must treat staff and other members with respect. Harassment, discrimination,
            or disruptive behavior will not be tolerated and may result in immediate membership termination.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">8. Equipment and Facilities</h2>
          <p className="mb-4">
            Members are responsible for using equipment safely and returning it to designated areas after use.
            Any damage to equipment or facilities may result in additional charges.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">9. Contact Information</h2>
          <p className="mb-4">
            For questions about these terms or any membership-related inquiries, please contact us at:
          </p>
          <ul className="list-disc pl-6 mb-4">
            <li>Email: info@fitzonegym.com</li>
            <li>Phone: +91 98765 43210</li>
            <li>Address: 123 Fitness Street, City, State</li>
          </ul>

          <p className="mt-8 text-sm text-gray-600">
            Last updated: January 2024
          </p>
        </div>
      </div>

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