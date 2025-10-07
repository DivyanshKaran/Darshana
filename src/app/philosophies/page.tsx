'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function PhilosophiesPage() {
  const [activeTab, setActiveTab] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const philosophies = [
    // Orthodox Schools
    {
      id: 'samkhya',
      name: 'Samkhya',
      sanskrit: 'सांख्य',
      category: 'Orthodox',
      description: 'Dualistic philosophy of consciousness and matter. Explores the distinction between Purusha (consciousness) and Prakriti (matter).',
      href: '/orthodox/samkhya',
      color: 'border-purple-600'
    },
    {
      id: 'yoga',
      name: 'Yoga',
      sanskrit: 'योग',
      category: 'Orthodox',
      description: 'Path of mental discipline and meditation. Provides systematic approach to spiritual development through the Eight Limbs.',
      href: '/orthodox/yoga',
      color: 'border-secondary'
    },
    {
      id: 'nyaya',
      name: 'Nyaya',
      sanskrit: 'न्याय',
      category: 'Orthodox',
      description: 'Logic and methods of reasoning. Develops systematic approaches to acquiring valid knowledge through proper reasoning.',
      href: '/orthodox/nyaya',
      color: 'border-accent-teal'
    },
    {
      id: 'vaisheshika',
      name: 'Vaisheshika',
      sanskrit: 'वैशेषिक',
      category: 'Orthodox',
      description: 'Atomic theory and categories. Analyzes reality through atomism and systematic categorization of existence.',
      href: '/orthodox/vaisheshika',
      color: 'border-green-600'
    },
    {
      id: 'mimamsa',
      name: 'Mimamsa',
      sanskrit: 'मीमांसा',
      category: 'Orthodox',
      description: 'Vedic interpretation and ritual. Focuses on proper understanding and performance of Vedic teachings.',
      href: '/orthodox/mimamsa',
      color: 'border-primary'
    },
    {
      id: 'vedanta',
      name: 'Vedanta',
      sanskrit: 'वेदान्त',
      category: 'Orthodox',
      description: 'Ultimate reality and the self. Explores the nature of Brahman (ultimate reality) and Atman (individual self).',
      href: '/orthodox/vedanta',
      color: 'border-accent-gold'
    },
    // Heterodox Schools
    {
      id: 'buddhism',
      name: 'Buddhism',
      sanskrit: 'बौद्ध',
      category: 'Heterodox',
      description: 'Middle way to end suffering. Offers practical path to liberation through the Four Noble Truths and Eightfold Path.',
      href: '/heterodox/buddhism',
      color: 'border-accent-teal'
    },
    {
      id: 'jainism',
      name: 'Jainism',
      sanskrit: 'जैन',
      category: 'Heterodox',
      description: 'Non-violence and soul liberation. Emphasizes ahimsa (non-violence) and the path to spiritual purification.',
      href: '/heterodox/jainism',
      color: 'border-accent-teal'
    },
    {
      id: 'charvaka',
      name: 'Charvaka',
      sanskrit: 'चार्वाक',
      category: 'Heterodox',
      description: 'Materialism and empiricism. Rejects supernatural beliefs and focuses on direct sensory experience.',
      href: '/heterodox/charvaka',
      color: 'border-accent-teal'
    },
    {
      id: 'ajivika',
      name: 'Ajivika',
      sanskrit: 'आजीविक',
      category: 'Heterodox',
      description: 'Determinism and fate. Teaches that all events are predetermined and liberation comes through understanding this truth.',
      href: '/heterodox/ajivika',
      color: 'border-accent-teal'
    },
    // Devotional Movements
    {
      id: 'bhakti',
      name: 'Bhakti',
      sanskrit: 'भक्ति',
      category: 'Devotional',
      description: 'Path of loving devotion. Emphasizes emotional connection and surrender to the divine through love and devotion.',
      href: '/devotional/bhakti',
      color: 'border-primary'
    },
    {
      id: 'tantra',
      name: 'Tantra',
      sanskrit: 'तन्त्र',
      category: 'Devotional',
      description: 'Energy transformation practices. Uses various techniques to transform consciousness and achieve spiritual awakening.',
      href: '/devotional/tantra',
      color: 'border-primary'
    },
    {
      id: 'kashmir-shaivism',
      name: 'Kashmir Shaivism',
      sanskrit: 'कश्मीर शैव',
      category: 'Devotional',
      description: 'Non-dual consciousness. Explores the nature of consciousness as the fundamental reality underlying all existence.',
      href: '/devotional/kashmir-shaivism',
      color: 'border-primary'
    }
  ];

  const filteredPhilosophies = philosophies.filter(philosophy => {
    const matchesTab = activeTab === 'All' || philosophy.category === activeTab;
    const matchesSearch = philosophy.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         philosophy.sanskrit.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         philosophy.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Orthodox': return 'text-secondary';
      case 'Heterodox': return 'text-accent-teal';
      case 'Devotional': return 'text-primary';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="pt-20">
        {/* Header */}
        <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-text mb-4">
                All Philosophies
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                13 philosophical traditions to explore
              </p>
              
              {/* Filter Tabs */}
              <div className="flex justify-center mb-8">
                <div className="flex space-x-1 bg-white rounded-lg p-1 shadow-sm">
                  {['All', 'Orthodox', 'Heterodox', 'Devotional'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                        activeTab === tab
                          ? 'bg-primary text-white'
                          : 'text-gray-600 hover:text-primary'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              {/* Search Bar */}
              <div className="max-w-md mx-auto">
                <input
                  type="text"
                  placeholder="Search philosophies..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-colors duration-200"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Philosophy Grid */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPhilosophies.map((philosophy) => (
                <Link key={philosophy.id} href={philosophy.href}>
                  <div className={`bg-white rounded-xl p-6 border-l-4 ${philosophy.color} shadow-sm hover:shadow-md transition-shadow duration-200 hover-lift`}>
                    <div className="mb-4">
                      <h3 className="text-xl font-bold text-text mb-1">
                        {philosophy.name}
                      </h3>
                      <p className="text-sm text-gray-500 italic mb-2">
                        {philosophy.sanskrit}
                      </p>
                      <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(philosophy.category)} bg-gray-100`}>
                        {philosophy.category}
                      </span>
                    </div>
                    
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                      {philosophy.description}
                    </p>
                    
                    <div className="flex items-center text-primary font-medium text-sm">
                      <span>Learn More</span>
                      <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* No Results Message */}
            {filteredPhilosophies.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No philosophies found matching your search.</p>
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setActiveTab('All');
                  }}
                  className="mt-4 text-primary hover:text-primary/80 font-medium transition-colors duration-200"
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-xl p-8 text-center shadow-sm">
              <h2 className="text-2xl font-bold text-text mb-4">
                Not sure where to start?
              </h2>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                We recommend starting with these beginner-friendly philosophies: Yoga, Buddhism, or Vedanta. 
                Each offers practical wisdom and clear guidance for modern seekers.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/orthodox/yoga"
                  className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover-scale transition-all duration-200 focus-ring"
                >
                  Start with Yoga
                </Link>
                <Link
                  href="/heterodox/buddhism"
                  className="bg-accent-teal text-white px-6 py-3 rounded-lg font-semibold hover-scale transition-all duration-200 focus-ring"
                >
                  Try Buddhism
                </Link>
                <Link
                  href="/orthodox/vedanta"
                  className="bg-accent-gold text-white px-6 py-3 rounded-lg font-semibold hover-scale transition-all duration-200 focus-ring"
                >
                  Explore Vedanta
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}