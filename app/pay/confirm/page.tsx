'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDumbbell, faCheckCircle, faTimesCircle } from '@fortawesome/free-solid-svg-icons';
import axios from 'axios';
import { formatCurrency, formatDate } from '@/lib/utils';

export default function PaymentConfirmPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [invoice, setInvoice] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [confirming, setConfirming] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [error, setError] = useState('');

  const invoiceId = searchParams.get('invoice');
  const method = searchParams.get('method');

  useEffect(() => {
    if (!invoiceId) {
      router.push('/dashboard');
      return;
    }

    if (status === 'unauthenticated') {
      router.push(`/auth/login?callbackUrl=/pay/confirm?invoice=${invoiceId}&method=${method}`);
      return;
    }

    if (session) {
      fetchInvoice();
    }
  }, [session, status, invoiceId]);

  const fetchInvoice = async () => {
    try {
      const response = await axios.get(`/api/invoices/${invoiceId}`);
      setInvoice(response.data);
    } catch (error) {
      console.error('Error fetching invoice:', error);
      setError('Invoice not found');
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmPayment = async () => {
    setConfirming(true);
    setError('');

    try {
      await axios.post(`/api/invoices/${invoiceId}/mark-paid`);
      setConfirmed(true);
    } catch (error: any) {
      setError(error.response?.data?.error || 'Failed to confirm payment');
    } finally {
      setConfirming(false);
    }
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

  if (error && !invoice) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <FontAwesomeIcon icon={faTimesCircle} className="text-4xl text-red-600 mb-4" />
          <h1 className="text-2xl font-bold mb-4">Invoice Not Found</h1>
          <p className="text-gray-600 mb-6">{error}</p>
          <Link href="/dashboard" className="bg-primary-600 text-white px-6 py-3 rounded-md hover:bg-primary-700">
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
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
              <Link href="/dashboard" className="text-gray-700 hover:text-primary-600">Dashboard</Link>
              <span className="text-gray-700">Welcome, {session?.user?.name}</span>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          {confirmed ? (
            /* Success State */
            <div className="text-center">
              <FontAwesomeIcon icon={faCheckCircle} className="text-6xl text-green-500 mb-6" />
              <h1 className="text-3xl font-bold mb-4">Payment Notification Sent!</h1>
              <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-6">
                <p className="text-green-800 mb-2">
                  Your payment notification has been sent to our admin team for verification.
                </p>
                <p className="text-green-700 text-sm">
                  You'll receive an email confirmation once your payment is verified and your membership is activated.
                </p>
              </div>
              <Link
                href="/dashboard"
                className="bg-primary-600 text-white px-8 py-3 rounded-md hover:bg-primary-700"
              >
                Go to Dashboard
              </Link>
            </div>
          ) : (
            /* Payment Confirmation */
            <div>
              <div className="text-center mb-8">
                <h1 className="text-3xl font-bold mb-2">Confirm Your Payment</h1>
                <p className="text-gray-600">Verify that you have completed the payment</p>
              </div>

              {/* Invoice Details */}
              <div className="border-2 border-gray-200 rounded-lg p-6 mb-6">
                <h2 className="text-xl font-bold mb-4">Payment Details</h2>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Invoice ID:</span>
                    <span className="font-mono font-bold">{invoice?.invoiceId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Plan:</span>
                    <span className="font-semibold">{invoice?.planId?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Amount:</span>
                    <span className="font-bold text-lg text-primary-600">
                      {formatCurrency(invoice?.price || 0)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Member:</span>
                    <span className="font-semibold">{invoice?.userId?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Created:</span>
                    <span>{formatDate(invoice?.createdAt)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status:</span>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      invoice?.status === 'paid' ? 'bg-green-100 text-green-800' :
                      invoice?.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {invoice?.status}
                    </span>
                  </div>
                </div>
              </div>

              {invoice?.status === 'pending' && (
                <div>
                  {/* Payment Confirmation Section */}
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
                    <h3 className="font-bold mb-3 text-blue-800">Have you completed the payment?</h3>
                    <p className="text-blue-700 text-sm mb-4">
                      Only click "I Have Paid" if you have actually made the payment at the gym reception
                      or via UPI/bank transfer. Our admin team will verify your payment.
                    </p>
                    <div className="space-y-2 text-sm text-blue-700">
                      <p>✓ Paid at gym reception desk</p>
                      <p>✓ Completed UPI/digital payment</p>
                      <p>✓ Made bank transfer</p>
                    </div>
                  </div>

                  {error && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                      <p className="text-red-800">{error}</p>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button
                      onClick={handleConfirmPayment}
                      disabled={confirming}
                      className="flex-1 bg-green-600 text-white py-3 px-6 rounded-md hover:bg-green-700 disabled:opacity-50"
                    >
                      {confirming ? 'Notifying Admin...' : 'Yes, I Have Paid'}
                    </button>
                    <Link
                      href="/dashboard"
                      className="flex-1 text-center border border-gray-300 text-gray-700 py-3 px-6 rounded-md hover:bg-gray-50"
                    >
                      Back to Dashboard
                    </Link>
                  </div>
                </div>
              )}

              {invoice?.status === 'paid' && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
                  <FontAwesomeIcon icon={faCheckCircle} className="text-3xl text-green-500 mb-3" />
                  <p className="text-green-800 font-semibold">Payment Confirmed!</p>
                  <p className="text-green-700 text-sm mt-2">Your membership is now active.</p>
                </div>
              )}

              {(invoice?.status === 'cancelled' || invoice?.status === 'expired') && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
                  <FontAwesomeIcon icon={faTimesCircle} className="text-3xl text-red-500 mb-3" />
                  <p className="text-red-800 font-semibold">Invoice {invoice.status}</p>
                  <p className="text-red-700 text-sm mt-2">
                    Please contact support or create a new membership.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}