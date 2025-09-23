'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDumbbell, faCheck, faChevronRight, faBolt, faFire, faTrophy } from '@fortawesome/free-solid-svg-icons';
import axios from 'axios';
import Layout from '../../components/Layout';

interface Plan {
  _id: string;
  name: string;
  price: number;
  durationInDays: number;
  benefits: string[];
}

export default function PricingPage() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    try {
      const response = await axios.get('/api/plans');
      setPlans(response.data);
    } catch (error) {
      console.error('Error fetching plans:', error);
    } finally {
      setLoading(false);
    }
  };

  const getDurationText = (days: number) => {
    if (days === 30) return '1 Month';
    if (days === 90) return '3 Months';
    if (days === 180) return '6 Months';
    if (days === 365) return '1 Year';
    return `${days} Days`;
  };

  const isPopular = (planName: string) => {
    return planName.toLowerCase().includes('3-month');
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-red-900/50">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ef4444%22%20fill-opacity%3D%220.1%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-6xl md:text-7xl font-black mb-6 bg-gradient-to-r from-white via-red-100 to-red-300 bg-clip-text text-transparent">
            MEMBERSHIP PLANS
          </h1>
          <p className="text-2xl mb-8 text-gray-300 font-light">
            Choose the perfect plan for your <span className="text-red-400 font-semibold">fitness journey</span>
          </p>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black mb-6 bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
              WARRIOR MEMBERSHIPS
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Choose your path to greatness
            </p>
          </div>
          {loading ? (
            <div className="text-center">
              <p className="text-gray-300 text-xl">Loading plans...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {plans.map((plan) => (
                <div
                  key={plan._id}
                  className={`group relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border transition-all duration-300 transform hover:scale-105 p-8 ${
                    isPopular(plan.name)
                      ? 'border-red-500/50 bg-gradient-to-br from-red-900/20 to-orange-900/20 scale-105'
                      : 'border-red-500/20 hover:border-red-500/50'
                  }`}
                >
                  {isPopular(plan.name) && (
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                      <span className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                        MOST POPULAR
                      </span>
                    </div>
                  )}

                  <div className="text-center">
                    <h3 className="text-2xl font-bold mb-3 text-white">{plan.name}</h3>
                    <div className="text-5xl font-black text-transparent bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text mb-2">
                      ₹{plan.price.toLocaleString()}
                    </div>
                    <p className="text-gray-400 mb-8 font-medium">{getDurationText(plan.durationInDays)}</p>
                  </div>

                  <div className="space-y-4 mb-8">
                    {plan.benefits.length > 0 ? (
                      plan.benefits.map((benefit, index) => (
                        <div key={index} className="flex items-center">
                          <FontAwesomeIcon icon={faCheck} className="text-red-500 mr-3 text-sm" />
                          <span className="text-gray-300">{benefit}</span>
                        </div>
                      ))
                    ) : (
                      <>
                        <div className="flex items-center">
                          <FontAwesomeIcon icon={faCheck} className="text-red-500 mr-3 text-sm" />
                          <span className="text-gray-300">Full gym access</span>
                        </div>
                        <div className="flex items-center">
                          <FontAwesomeIcon icon={faCheck} className="text-red-500 mr-3 text-sm" />
                          <span className="text-gray-300">Group fitness classes</span>
                        </div>
                        <div className="flex items-center">
                          <FontAwesomeIcon icon={faCheck} className="text-red-500 mr-3 text-sm" />
                          <span className="text-gray-300">Locker facilities</span>
                        </div>
                        <div className="flex items-center">
                          <FontAwesomeIcon icon={faCheck} className="text-red-500 mr-3 text-sm" />
                          <span className="text-gray-300">Expert guidance</span>
                        </div>
                        <div className="flex items-center">
                          <FontAwesomeIcon icon={faCheck} className="text-red-500 mr-3 text-sm" />
                          <span className="text-gray-300">Free consultation</span>
                        </div>
                      </>
                    )}
                  </div>

                  <Link
                    href="/signup"
                    className={`group/btn flex items-center justify-center w-full py-4 rounded-full font-bold transition-all duration-300 transform hover:scale-105 ${
                      isPopular(plan.name)
                        ? 'bg-gradient-to-r from-red-500 to-orange-500 text-white hover:from-red-600 hover:to-orange-600 shadow-2xl'
                        : 'bg-white/10 text-white hover:bg-gradient-to-r hover:from-red-500 hover:to-orange-500 border border-red-500/30 hover:border-transparent'
                    }`}
                  >
                    Choose Plan
                    <FontAwesomeIcon icon={faChevronRight} className="ml-2 group-hover/btn:translate-x-1 transition-transform text-sm" />
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">What's Included</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                <FontAwesomeIcon icon={faDumbbell} className="text-2xl" />
              </div>
              <h3 className="text-xl font-bold mb-2">Modern Equipment</h3>
              <p className="text-gray-600">State-of-the-art fitness equipment for all your workout needs</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                <FontAwesomeIcon icon={faDumbbell} className="text-2xl" />
              </div>
              <h3 className="text-xl font-bold mb-2">Expert Trainers</h3>
              <p className="text-gray-600">Certified personal trainers to guide your fitness journey</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                <FontAwesomeIcon icon={faDumbbell} className="text-2xl" />
              </div>
              <h3 className="text-xl font-bold mb-2">Flexible Hours</h3>
              <p className="text-gray-600">Extended operating hours to fit your busy schedule</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-red-600 via-red-500 to-orange-500 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-6xl font-black mb-6 text-white leading-tight">
            READY TO START YOUR
            <span className="block">FITNESS JOURNEY?</span>
          </h2>
          <p className="text-2xl mb-12 text-white/90 max-w-3xl mx-auto font-light">
            Join thousands of satisfied warriors at FitZone Gym
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link href="/signup" className="group bg-white text-red-600 px-12 py-5 rounded-full font-black text-xl hover:bg-gray-100 transition-all duration-300 transform hover:scale-110 shadow-2xl flex items-center">
              SIGN UP NOW
              <FontAwesomeIcon icon={faChevronRight} className="ml-3 group-hover:translate-x-2 transition-transform text-sm" />
            </Link>
            <Link href="/contact" className="group border-3 border-white text-white px-12 py-5 rounded-full font-black text-xl hover:bg-white hover:text-red-600 transition-all duration-300 transform hover:scale-110 flex items-center">
              CONTACT US
              <FontAwesomeIcon icon={faChevronRight} className="ml-3 group-hover:translate-x-2 transition-transform text-sm" />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}