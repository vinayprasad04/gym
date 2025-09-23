'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDumbbell, faQrcode, faPrint, faEnvelope } from '@fortawesome/free-solid-svg-icons';
import axios from 'axios';
import QRCode from 'qrcode';
import { formatCurrency } from '@/lib/utils';

interface Plan {
  _id: string;
  name: string;
  price: number;
  durationInDays: number;
  benefits: string[];
}

export default function CheckoutPage({ params }: { params: { planId: string } }) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [plan, setPlan] = useState<Plan | null>(null);
  const [invoice, setInvoice] = useState<any>(null);
  const [qrCodeUrl, setQrCodeUrl] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/login');
      return;
    }
    if (session) {
      fetchPlanAndCreateInvoice();
    }
  }, [session, status, params.planId]);

  const fetchPlanAndCreateInvoice = async () => {
    try {
      // Fetch plan details
      const plansResponse = await axios.get('/api/plans');
      const selectedPlan = plansResponse.data.find((p: Plan) => p._id === params.planId);

      if (!selectedPlan) {
        router.push('/pricing');
        return;
      }

      setPlan(selectedPlan);

      // Create invoice
      setCreating(true);
      const invoiceResponse = await axios.post('/api/invoices/create', {
        planId: params.planId
      });

      const newInvoice = invoiceResponse.data.invoice;
      setInvoice(newInvoice);

      // Generate QR code
      const paymentUrl = `${window.location.origin}/pay/confirm?invoice=${newInvoice.invoiceId}&method=offline`;
      const qrCode = await QRCode.toDataURL(paymentUrl);
      setQrCodeUrl(qrCode);

    } catch (error) {
      console.error('Error:', error);
      router.push('/pricing');
    } finally {
      setLoading(false);
      setCreating(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <FontAwesomeIcon icon={faDumbbell} className="text-4xl text-primary-600 mb-4 animate-pulse" />
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-lg print:hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link href="/" className="text-xl font-bold text-primary-600">
                <FontAwesomeIcon icon={faDumbbell} className="mr-2" />
                FitZone Gym
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/dashboard" className="text-gray-700 hover:text-primary-600">Dashboard</Link>
              <span className="text-gray-700">Welcome, {session?.user?.name}</span>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <FontAwesomeIcon icon={faQrcode} className="text-4xl text-primary-600 mb-4" />
            <h1 className="text-3xl font-bold mb-2">Payment Instructions</h1>
            <p className="text-gray-600">Complete your membership purchase</p>
          </div>

          {/* Invoice Details */}
          <div className="border-2 border-gray-200 rounded-lg p-6 mb-8">
            <h2 className="text-xl font-bold mb-4">Invoice Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Invoice ID</p>
                <p className="font-mono font-bold">{invoice?.invoiceId}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Member</p>
                <p className="font-semibold">{session?.user?.name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Plan</p>
                <p className="font-semibold">{plan?.name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Amount</p>
                <p className="font-bold text-lg text-primary-600">{formatCurrency(plan?.price || 0)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Duration</p>
                <p className="font-semibold">{plan?.durationInDays} days</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Status</p>
                <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm">
                  Pending Payment
                </span>
              </div>
            </div>
          </div>

          {/* QR Code Section */}
          <div className="text-center mb-8">
            <h2 className="text-xl font-bold mb-4">Scan QR Code to Pay</h2>
            {qrCodeUrl && (
              <div className="inline-block p-4 bg-white border-2 border-gray-300 rounded-lg">
                <img src={qrCodeUrl} alt="Payment QR Code" className="w-48 h-48 mx-auto" />
              </div>
            )}
          </div>

          {/* Payment Instructions */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
            <h3 className="font-bold mb-3">Payment Instructions:</h3>
            <ol className="list-decimal list-inside space-y-2 text-sm">
              <li>Scan the QR code above with your phone camera or QR scanner app</li>
              <li>Visit the gym reception desk and make payment via:</li>
              <ul className="list-disc list-inside ml-4 mt-1 space-y-1">
                <li>Cash payment</li>
                <li>UPI payment (GPay, PhonePe, Paytm)</li>
                <li>Bank transfer</li>
              </ul>
              <li>After payment, open the scanned link to mark as "I Paid"</li>
              <li>Admin will verify and activate your membership</li>
              <li>You'll receive email confirmation once approved</li>
            </ol>
          </div>

          {/* Plan Benefits */}
          <div className="border border-gray-200 rounded-lg p-6 mb-8">
            <h3 className="font-bold mb-3">Your Plan Includes:</h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {plan?.benefits.map((benefit, index) => (
                <li key={index} className="flex items-center">
                  <span className="text-green-500 mr-2">✓</span>
                  {benefit}
                </li>
              ))}
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col md:flex-row gap-4 print:hidden">
            <button
              onClick={handlePrint}
              className="flex items-center justify-center bg-gray-600 text-white px-6 py-3 rounded-md hover:bg-gray-700"
            >
              <FontAwesomeIcon icon={faPrint} className="mr-2" />
              Print Invoice
            </button>

            <Link
              href={`/pay/confirm?invoice=${invoice?.invoiceId}&method=offline`}
              className="flex items-center justify-center bg-primary-600 text-white px-6 py-3 rounded-md hover:bg-primary-700"
            >
              I Have Made Payment
            </Link>

            <Link
              href="/dashboard"
              className="flex items-center justify-center border border-gray-300 text-gray-700 px-6 py-3 rounded-md hover:bg-gray-50"
            >
              Back to Dashboard
            </Link>
          </div>

          {/* Support */}
          <div className="mt-8 pt-6 border-t border-gray-200 text-center text-sm text-gray-600">
            <p>Need help? Contact us at <strong>+91 98765 43210</strong> or <strong>info@fitzonegym.com</strong></p>
          </div>
        </div>
      </div>
    </div>
  );
}