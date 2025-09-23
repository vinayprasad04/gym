'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDumbbell, faPhone, faEnvelope, faMapMarkerAlt, faChevronRight } from '@fortawesome/free-solid-svg-icons';
import axios from 'axios';
import Layout from '../../components/Layout';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage('');

    try {
      await axios.post('/api/contact', formData);
      setSubmitMessage('Message sent successfully! We\'ll get back to you soon.');
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (error) {
      setSubmitMessage('Error sending message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-red-900/50">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ef4444%22%20fill-opacity%3D%220.1%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-6xl md:text-7xl font-black mb-6 bg-gradient-to-r from-white via-red-100 to-red-300 bg-clip-text text-transparent">
            CONTACT US
          </h1>
          <p className="text-2xl mb-8 text-gray-300 font-light">
            Get in touch with our <span className="text-red-400 font-semibold">fitness experts</span>
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-red-500/20 p-8">
              <h2 className="text-4xl font-black mb-8 bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">SEND US A MESSAGE</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-black/50 border border-red-500/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-black/50 border border-red-500/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-black/50 border border-red-500/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-black/50 border border-red-500/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-red-500 to-orange-500 text-white py-4 rounded-full font-bold hover:from-red-600 hover:to-orange-600 disabled:opacity-50 transition-all duration-300 transform hover:scale-105"
                >
                  {isSubmitting ? 'SENDING...' : 'SEND MESSAGE'}
                </button>
                {submitMessage && (
                  <p className={`text-center font-semibold ${submitMessage.includes('Error') ? 'text-red-400' : 'text-green-400'}`}>
                    {submitMessage}
                  </p>
                )}
              </form>
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="text-4xl font-black mb-8 text-white">GET IN TOUCH</h2>
              <div className="space-y-8">
                <div className="flex items-start group">
                  <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center mr-6 group-hover:scale-110 transition-transform">
                    <FontAwesomeIcon icon={faPhone} className="text-white text-xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-white">Phone</h3>
                    <p className="text-red-400 font-semibold text-lg">+91 98765 43210</p>
                    <p className="text-gray-300">Available Mon-Sat, 6AM-10PM</p>
                  </div>
                </div>
                <div className="flex items-start group">
                  <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center mr-6 group-hover:scale-110 transition-transform">
                    <FontAwesomeIcon icon={faEnvelope} className="text-white text-xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-white">Email</h3>
                    <p className="text-red-400 font-semibold text-lg">info@fitzonegym.com</p>
                    <p className="text-gray-300">We'll respond within 24 hours</p>
                  </div>
                </div>
                <div className="flex items-start group">
                  <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center mr-6 group-hover:scale-110 transition-transform">
                    <FontAwesomeIcon icon={faMapMarkerAlt} className="text-white text-xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-white">Location</h3>
                    <p className="text-red-400 font-semibold text-lg">123 Fitness Street</p>
                    <p className="text-gray-300">City, State 12345</p>
                  </div>
                </div>
              </div>

              {/* Hours */}
              <div className="mt-12 bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-red-500/20 p-6">
                <h3 className="text-2xl font-bold mb-6 text-white">OPERATING HOURS</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-red-500/20">
                    <span className="text-gray-300 font-medium">Monday - Friday</span>
                    <span className="text-red-400 font-bold">6:00 AM - 10:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-red-500/20">
                    <span className="text-gray-300 font-medium">Saturday</span>
                    <span className="text-red-400 font-bold">7:00 AM - 9:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-gray-300 font-medium">Sunday</span>
                    <span className="text-red-400 font-bold">8:00 AM - 8:00 PM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="py-20 bg-gradient-to-r from-red-900/20 to-orange-900/20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-5xl font-black text-center mb-12 text-white">FIND US</h2>
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 border border-red-500/20 h-80 rounded-2xl flex items-center justify-center">
            <div className="text-center">
              <FontAwesomeIcon icon={faMapMarkerAlt} className="text-6xl text-red-500 mb-4" />
              <p className="text-gray-300 text-xl">Interactive map integration coming soon</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}