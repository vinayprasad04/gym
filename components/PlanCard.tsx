'use client';

import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck } from '@fortawesome/free-solid-svg-icons';
import { formatCurrency } from '@/lib/utils';

interface Plan {
  _id: string;
  name: string;
  price: number;
  durationInDays: number;
  benefits: string[];
}

interface PlanCardProps {
  plan: Plan;
  isPopular?: boolean;
}

export default function PlanCard({ plan, isPopular = false }: PlanCardProps) {
  const { data: session } = useSession();

  const getDurationText = (days: number) => {
    if (days === 30) return '1 Month';
    if (days === 90) return '3 Months';
    if (days === 180) return '6 Months';
    if (days === 365) return '1 Year';
    return `${days} Days`;
  };

  const getActionUrl = () => {
    if (session) {
      return `/checkout/${plan._id}`;
    }
    return '/auth/login';
  };

  return (
    <div
      className={`bg-white rounded-lg shadow-lg p-6 relative ${
        isPopular ? 'border-2 border-primary-500 transform scale-105' : ''
      }`}
    >
      {isPopular && (
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <span className="bg-primary-500 text-white px-4 py-1 rounded-full text-sm">
            Most Popular
          </span>
        </div>
      )}

      <div className="text-center">
        <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
        <div className="text-4xl font-bold text-primary-600 mb-2">
          {formatCurrency(plan.price)}
        </div>
        <p className="text-gray-600 mb-6">{getDurationText(plan.durationInDays)}</p>
      </div>

      <div className="space-y-3 mb-8">
        {plan.benefits.length > 0 ? (
          plan.benefits.map((benefit, index) => (
            <div key={index} className="flex items-center">
              <FontAwesomeIcon icon={faCheck} className="text-green-500 mr-3" />
              <span>{benefit}</span>
            </div>
          ))
        ) : (
          <>
            <div className="flex items-center">
              <FontAwesomeIcon icon={faCheck} className="text-green-500 mr-3" />
              <span>Full gym access</span>
            </div>
            <div className="flex items-center">
              <FontAwesomeIcon icon={faCheck} className="text-green-500 mr-3" />
              <span>Group fitness classes</span>
            </div>
            <div className="flex items-center">
              <FontAwesomeIcon icon={faCheck} className="text-green-500 mr-3" />
              <span>Locker facilities</span>
            </div>
            <div className="flex items-center">
              <FontAwesomeIcon icon={faCheck} className="text-green-500 mr-3" />
              <span>Expert guidance</span>
            </div>
          </>
        )}
      </div>

      <Link
        href={getActionUrl()}
        className={`block w-full text-center py-3 rounded-md font-semibold transition-colors ${
          isPopular
            ? 'bg-primary-600 text-white hover:bg-primary-700'
            : 'bg-gray-100 text-primary-600 hover:bg-gray-200'
        }`}
      >
        {session ? 'Choose Plan' : 'Login to Purchase'}
      </Link>
    </div>
  );
}