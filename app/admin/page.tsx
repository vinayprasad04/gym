'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faDumbbell,
  faUsers,
  faCreditCard,
  faCalendarTimes,
  faSearch,
  faFilter,
  faCheck,
  faTimes,
  faEnvelope,
  faPhone,
  faSignOutAlt,
  faExclamationTriangle
} from '@fortawesome/free-solid-svg-icons';
import { signOut } from 'next-auth/react';
import axios from 'axios';
import { formatCurrency, formatDate, formatRelativeTime } from '@/lib/utils';

export default function AdminDashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('invoices');
  const [invoices, setInvoices] = useState([]);
  const [expiries, setExpiries] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedInvoices, setSelectedInvoices] = useState<string[]>([]);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/login');
    } else if (session?.user?.role !== 'admin') {
      router.push('/dashboard');
    } else {
      fetchData();
    }
  }, [session, status, router, activeTab]);

  const fetchData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'invoices') {
        const response = await axios.get(`/api/admin/invoices?status=${statusFilter}&search=${searchTerm}`);
        setInvoices(response.data.invoices);
      } else if (activeTab === 'expiries') {
        const response = await axios.get('/api/admin/expiries');
        setExpiries(response.data);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkPaid = async (invoiceIds: string[]) => {
    try {
      await axios.post('/api/admin/mark-paid', { invoiceIds });
      setSelectedInvoices([]);
      fetchData();
    } catch (error) {
      console.error('Error marking paid:', error);
    }
  };

  const handleSendEmail = async (invoiceId: string) => {
    try {
      await axios.post('/api/admin/send-email', { invoiceId });
      alert('Email sent successfully!');
    } catch (error) {
      console.error('Error sending email:', error);
      alert('Failed to send email');
    }
  };

  const handleSendTelegram = async (invoiceId: string) => {
    try {
      await axios.post('/api/admin/send-telegram', { invoiceId });
      alert('Telegram message sent successfully!');
    } catch (error) {
      console.error('Error sending telegram:', error);
      alert('Failed to send Telegram message');
    }
  };

  const openWhatsApp = (phone: string, memberName: string, planName: string) => {
    const message = encodeURIComponent(
      `Hi ${memberName}, your ${planName} membership is expiring soon. Please visit the gym to renew. Thank you! - FitZone Gym`
    );
    window.open(`https://wa.me/91${phone}?text=${message}`, '_blank');
  };

  const toggleInvoiceSelection = (invoiceId: string) => {
    setSelectedInvoices(prev =>
      prev.includes(invoiceId)
        ? prev.filter(id => id !== invoiceId)
        : [...prev, invoiceId]
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <FontAwesomeIcon icon={faDumbbell} className="text-4xl text-primary-600 mb-4 animate-pulse" />
          <p>Loading admin dashboard...</p>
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
                FitZone Gym - Admin
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">Admin: {session?.user?.name}</span>
              <button
                onClick={() => signOut()}
                className="text-gray-700 hover:text-red-600"
              >
                <FontAwesomeIcon icon={faSignOutAlt} className="mr-2" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="flex space-x-1 mb-8 border-b">
          <button
            onClick={() => setActiveTab('invoices')}
            className={`px-4 py-2 font-medium ${
              activeTab === 'invoices'
                ? 'text-primary-600 border-b-2 border-primary-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <FontAwesomeIcon icon={faCreditCard} className="mr-2" />
            Invoice Management
          </button>
          <button
            onClick={() => setActiveTab('expiries')}
            className={`px-4 py-2 font-medium ${
              activeTab === 'expiries'
                ? 'text-primary-600 border-b-2 border-primary-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <FontAwesomeIcon icon={faCalendarTimes} className="mr-2" />
            Expiry Tracking
          </button>
        </div>

        {/* Invoice Management Tab */}
        {activeTab === 'invoices' && (
          <div>
            {/* Filters */}
            <div className="bg-white rounded-lg shadow p-6 mb-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <FontAwesomeIcon icon={faSearch} className="absolute left-3 top-3 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search by name, phone, or invoice ID..."
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>
                <div>
                  <select
                    className="px-4 py-2 border border-gray-300 rounded-md"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                  >
                    <option value="all">All Statuses</option>
                    <option value="pending">Pending</option>
                    <option value="paid">Paid</option>
                    <option value="expired">Expired</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
                <button
                  onClick={fetchData}
                  className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700"
                >
                  <FontAwesomeIcon icon={faFilter} className="mr-2" />
                  Apply Filters
                </button>
              </div>
            </div>

            {/* Bulk Actions */}
            {selectedInvoices.length > 0 && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-blue-800">
                    {selectedInvoices.length} invoice(s) selected
                  </span>
                  <button
                    onClick={() => handleMarkPaid(selectedInvoices)}
                    className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
                  >
                    <FontAwesomeIcon icon={faCheck} className="mr-2" />
                    Mark as Paid
                  </button>
                </div>
              </div>
            )}

            {/* Invoices Table */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left">
                        <input
                          type="checkbox"
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedInvoices(invoices.map((inv: any) => inv._id));
                            } else {
                              setSelectedInvoices([]);
                            }
                          }}
                        />
                      </th>
                      <th className="px-4 py-3 text-left">Invoice</th>
                      <th className="px-4 py-3 text-left">Member</th>
                      <th className="px-4 py-3 text-left">Plan</th>
                      <th className="px-4 py-3 text-left">Amount</th>
                      <th className="px-4 py-3 text-left">Status</th>
                      <th className="px-4 py-3 text-left">Created</th>
                      <th className="px-4 py-3 text-left">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoices.map((invoice: any) => (
                      <tr key={invoice._id} className="border-b hover:bg-gray-50">
                        <td className="px-4 py-3">
                          <input
                            type="checkbox"
                            checked={selectedInvoices.includes(invoice._id)}
                            onChange={() => toggleInvoiceSelection(invoice._id)}
                          />
                        </td>
                        <td className="px-4 py-3 font-mono text-sm">{invoice.invoiceId}</td>
                        <td className="px-4 py-3">
                          <div>
                            <div className="font-semibold">{invoice.userId.name}</div>
                            <div className="text-sm text-gray-500">{invoice.userId.phone}</div>
                          </div>
                        </td>
                        <td className="px-4 py-3">{invoice.planId.name}</td>
                        <td className="px-4 py-3 font-semibold">{formatCurrency(invoice.price)}</td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            invoice.status === 'paid' ? 'bg-green-100 text-green-800' :
                            invoice.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                            invoice.status === 'expired' ? 'bg-red-100 text-red-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {invoice.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm">{formatDate(invoice.createdAt)}</td>
                        <td className="px-4 py-3">
                          <div className="flex space-x-2">
                            {invoice.status === 'pending' && (
                              <button
                                onClick={() => handleMarkPaid([invoice._id])}
                                className="text-green-600 hover:text-green-800"
                                title="Mark as Paid"
                              >
                                <FontAwesomeIcon icon={faCheck} />
                              </button>
                            )}
                            <button
                              onClick={() => handleSendEmail(invoice._id)}
                              className="text-blue-600 hover:text-blue-800"
                              title="Send Email"
                            >
                              <FontAwesomeIcon icon={faEnvelope} />
                            </button>
                            <button
                              onClick={() => openWhatsApp(invoice.userId.phone, invoice.userId.name, invoice.planId.name)}
                              className="text-green-600 hover:text-green-800"
                              title="WhatsApp"
                            >
                              <FontAwesomeIcon icon={faPhone} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Expiry Tracking Tab */}
        {activeTab === 'expiries' && (
          <div className="space-y-6">
            {/* Today's Expiries */}
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-red-600">
                  <FontAwesomeIcon icon={faExclamationTriangle} className="mr-2" />
                  Expiring Today ({expiries.today?.length || 0})
                </h3>
              </div>
              <div className="p-6">
                {expiries.today?.length > 0 ? (
                  <div className="space-y-4">
                    {expiries.today.map((invoice: any) => (
                      <div key={invoice._id} className="flex items-center justify-between p-4 bg-red-50 rounded-lg">
                        <div>
                          <div className="font-semibold">{invoice.userId.name}</div>
                          <div className="text-sm text-gray-600">{invoice.userId.phone}</div>
                          <div className="text-sm text-gray-600">{invoice.planId.name}</div>
                        </div>
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleSendEmail(invoice._id)}
                            className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700"
                          >
                            Email
                          </button>
                          <button
                            onClick={() => handleSendTelegram(invoice._id)}
                            className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600"
                          >
                            Telegram
                          </button>
                          <button
                            onClick={() => openWhatsApp(invoice.userId.phone, invoice.userId.name, invoice.planId.name)}
                            className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700"
                          >
                            WhatsApp
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500">No memberships expiring today</p>
                )}
              </div>
            </div>

            {/* Tomorrow's Expiries */}
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-orange-600">
                  Expiring Tomorrow ({expiries.tomorrow?.length || 0})
                </h3>
              </div>
              <div className="p-6">
                {expiries.tomorrow?.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {expiries.tomorrow.map((invoice: any) => (
                      <div key={invoice._id} className="p-4 bg-orange-50 rounded-lg">
                        <div className="font-semibold">{invoice.userId.name}</div>
                        <div className="text-sm text-gray-600">{invoice.userId.phone}</div>
                        <div className="text-sm text-gray-600">{invoice.planId.name}</div>
                        <div className="mt-2 space-x-2">
                          <button
                            onClick={() => handleSendEmail(invoice._id)}
                            className="text-blue-600 hover:text-blue-800 text-sm"
                          >
                            Email
                          </button>
                          <button
                            onClick={() => openWhatsApp(invoice.userId.phone, invoice.userId.name, invoice.planId.name)}
                            className="text-green-600 hover:text-green-800 text-sm"
                          >
                            WhatsApp
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500">No memberships expiring tomorrow</p>
                )}
              </div>
            </div>

            {/* This Week's Expiries */}
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-yellow-600">
                  Expiring This Week ({expiries.thisWeek?.length || 0})
                </h3>
              </div>
              <div className="p-6">
                {expiries.thisWeek?.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {expiries.thisWeek.map((invoice: any) => (
                      <div key={invoice._id} className="p-4 bg-yellow-50 rounded-lg">
                        <div className="font-semibold">{invoice.userId.name}</div>
                        <div className="text-sm text-gray-600">{invoice.planId.name}</div>
                        <div className="text-xs text-gray-500">
                          Expires: {formatDate(invoice.expiresAt)}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500">No memberships expiring this week</p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}