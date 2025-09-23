'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

// Import admin component
import AdminUsersPage from '../admin/users/page';

interface User {
  _id: string;
  name: string;
  phone: string;
  email?: string;
  role: 'user' | 'admin';
  planType: string;
  startDate: string;
  endDate: string;
  isPaid: boolean;
}

// Simple User Dashboard Component
function UserDashboard() {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await fetch('/api/users/login', {
        method: 'DELETE',
        credentials: 'include',
      });
      router.push('/login');
    } catch (error) {
      router.push('/login');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900">User Dashboard</h1>
            <p className="text-gray-600 mt-2">Welcome to your gym membership portal</p>
          </div>

          <div className="space-y-6">
            <div className="p-6 bg-gray-50 rounded-lg">
              <h2 className="text-xl font-semibold mb-4">Your Membership</h2>
              <p className="text-gray-600">Membership details and status will be displayed here.</p>
            </div>

            <div className="p-6 bg-blue-50 rounded-lg">
              <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700">
                  View Membership Details
                </button>
                <button className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700">
                  Renew Membership
                </button>
              </div>
            </div>

            <div className="text-center">
              <button
                onClick={handleLogout}
                className="bg-red-600 text-white py-2 px-6 rounded-lg hover:bg-red-700"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuthAndGetUser();
  }, []);

  const checkAuthAndGetUser = async () => {
    try {
      // Check if user is authenticated by calling a protected endpoint
      const response = await fetch('/api/users/stats', {
        credentials: 'include',
      });

      if (response.status === 401) {
        // Not authenticated, redirect to login
        router.push('/login');
        return;
      }

      if (response.ok) {
        // If we can access admin endpoint, user is admin
        setUser({ role: 'admin' } as User);
      } else {
        // Regular user
        setUser({ role: 'user' } as User);
      }
    } catch (error) {
      console.error('Auth check failed:', error);
      router.push('/login');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  // Show admin dashboard for admins, user dashboard for users
  if (user?.role === 'admin') {
    return <AdminUsersPage />;
  }

  return <UserDashboard />;
}