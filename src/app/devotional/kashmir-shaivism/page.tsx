import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function KashmirShaivismPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-12 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-text mb-4">
                Kashmir Shaivism
              </h1>
              <p className="text-xl text-gray-600 mb-6">
                कश्मीर शैव (Kashmir Shaivism)
              </p>
              <span className="inline-block bg-indigo-600 text-white px-4 py-2 rounded-full text-sm font-medium">
                Devotional Movement
              </span>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border-t border-gray-200"></div>
        </div>

        {/* Two-Column Layout */}
        <section className="py-12 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              
              {/* LEFT SIDEBAR */}
              <div className="lg:col-span-1">
                <div className="sticky top-24">
                  <div className="bg-white rounded-xl shadow-md p-6">
                    <h3 className="text-lg font-semibold text-text mb-4">Quick Facts</h3>
                    
                    <div className="space-y-4">
                      <div>
                        <span className="text-sm font-medium text-gray-500">Period:</span>
                        <p className="text-sm text-text">9th-11th century CE</p>
                      </div>
                      
                      <div>
                        <span className="text-sm font-medium text-gray-500">Focus:</span>
                        <p className="text-sm text-text">Non-dual recognition of consciousness</p>
                      </div>
                      
                      <div>
                        <span className="text-sm font-medium text-gray-500">Key Text:</span>
                        <p className="text-sm text-text">Shiva Sutras, Tantraloka</p>
                      </div>
                      
                      <div>
                        <span className="text-sm font-medium text-gray-500">Related:</span>
                        <div className="space-y-1 mt-2">
                          <Link href="/devotional/tantra" className="text-sm text-indigo-600 hover:underline block">
                            Tantra →
                          </Link>
                          <Link href="/devotional/bhakti" className="text-sm text-indigo-600 hover:underline block">
                            Bhakti →
                          </Link>
                          <Link href="/orthodox/vedanta" className="text-sm text-indigo-600 hover:underline block">
                            Vedanta →
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* MAIN CONTENT */}
              <div className="lg:col-span-3">
                <div className="philosophy-content max-w-none">
                  
                  {/* A. Introduction Section */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">What is Kashmir Shaivism?</h2>
                    <div className="space-y-4 text-gray-600">
                      <p>
                        Kashmir Shaivism is a sophisticated non-dual philosophy that emerged in the Kashmir 
                        region of India, emphasizing the recognition of consciousness as the fundamental 
                        reality underlying all existence. Unlike dualistic approaches, it teaches that 
                        individual consciousness is identical to universal consciousness (Shiva).
                      </p>
                      <p>
                        This tradition views reality as a single, unified field of consciousness that manifests 
                        as the diversity of experience. The goal is not to transcend the world but to recognize 
                        the divine nature inherent in all experience, transforming ordinary perception into 
                        spiritual realization.
                      </p>
                      <p>
                        Kashmir Shaivism offers a practical path of recognition (pratyabhijna) that can be 
                        integrated into daily life, making it particularly relevant for modern seekers who 
                        want to maintain spiritual awareness while engaging fully with worldly responsibilities.
                      </p>
                    </div>
                  </div>

                  {/* B. Core Teachings */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">Core Teachings</h2>
                    <div className="space-y-4">
                      <div className="teaching-card bg-gray-50 rounded-xl p-6">
                        <h3 className="text-xl font-semibold text-text mb-3">Consciousness is the Only Reality</h3>
                        <p className="text-gray-600">
                          Kashmir Shaivism teaches that consciousness (Shiva) is the fundamental reality from 
                          which all experience arises. Everything that appears—thoughts, emotions, objects, 
                          relationships—is a manifestation of this single field of consciousness.
                        </p>
                      </div>
                      
                      <div className="teaching-card bg-gray-50 rounded-xl p-6">
                        <h3 className="text-xl font-semibold text-text mb-3">Individual Self is Identical to Shiva</h3>
                        <p className="text-gray-600">
                          The individual self (jiva) is not separate from universal consciousness but is 
                          Shiva itself appearing as limited. Liberation comes through recognizing this 
                          identity rather than trying to become something other than what we already are.
                        </p>
                      </div>
                      
                      <div className="teaching-card bg-gray-50 rounded-xl p-6">
                        <h3 className="text-xl font-semibold text-text mb-3">Recognition of One's Divine Nature</h3>
                        <p className="text-gray-600">
                          The path of Kashmir Shaivism is recognition (pratyabhijna)—realizing that we are 
                          already divine consciousness. This recognition transforms our relationship to 
                          experience, allowing us to see the sacred in all aspects of life.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* C. Key Concepts */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">Key Concepts</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Pratyabhijna</h3>
                        <p className="text-sm text-gray-500 mb-2">Recognition</p>
                        <p className="text-gray-600 text-sm">
                          The central practice of recognizing one's true nature as Shiva. It involves 
                          seeing through the illusion of separation to recognize divine consciousness.
                        </p>
                      </div>
                      
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Spanda</h3>
                        <p className="text-sm text-gray-500 mb-2">Vibration</p>
                        <p className="text-gray-600 text-sm">
                          The subtle vibration or pulsation of consciousness that underlies all manifestation. 
                          Recognizing this vibration leads to awareness of the divine nature of experience.
                        </p>
                      </div>
                      
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Shiva</h3>
                        <p className="text-sm text-gray-500 mb-2">Universal Consciousness</p>
                        <p className="text-gray-600 text-sm">
                          The fundamental reality, pure consciousness that manifests as all experience. 
                          Shiva is both transcendent and immanent, the source and substance of all.
                        </p>
                      </div>
                      
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Shakti</h3>
                        <p className="text-sm text-gray-500 mb-2">Creative Power</p>
                        <p className="text-gray-600 text-sm">
                          The dynamic aspect of consciousness that creates, sustains, and dissolves 
                          all manifestation. Shakti is Shiva's creative power in action.
                        </p>
                      </div>
                      
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">36 Tattvas</h3>
                        <p className="text-sm text-gray-500 mb-2">Map of Manifestation</p>
                        <p className="text-gray-600 text-sm">
                          A systematic map showing how consciousness manifests from pure Shiva down to 
                          material elements, providing understanding of the process of manifestation.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* D. Historical Context */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">Historical Context</h2>
                    <div className="space-y-6">
                      <div className="timeline-item">
                        <h3 className="text-lg font-semibold text-text mb-2">Founding Period (9th century CE)</h3>
                        <p className="text-gray-600 text-sm">
                          Vasugupta discovers the Shiva Sutras and establishes the foundation of Kashmir Shaivism, 
                          emphasizing direct recognition of consciousness as the path to liberation.
                        </p>
                      </div>
                      
                      <div className="timeline-item">
                        <h3 className="text-lg font-semibold text-text mb-2">Golden Age (10th-11th century CE)</h3>
                        <p className="text-gray-600 text-sm">
                          Abhinavagupta creates the most comprehensive exposition of the tradition in his 
                          Tantraloka and other works, systematizing the philosophy and practices.
                        </p>
                      </div>
                      
                      <div className="timeline-item">
                        <h3 className="text-lg font-semibold text-text mb-2">Classical Period (11th-12th century CE)</h3>
                        <p className="text-gray-600 text-sm">
                          Utpaladeva develops the Pratyabhijna school, focusing on recognition as the 
                          primary means of spiritual realization.
                        </p>
                      </div>
                      
                      <div className="timeline-item">
                        <h3 className="text-lg font-semibold text-text mb-2">Modern Revival (20th century - Present)</h3>
                        <p className="text-gray-600 text-sm">
                          Kashmir Shaivism gains global attention through teachers like Swami Muktananda 
                          and influences modern non-dual teachings and practices.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* E. Practical Application */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">How to Apply Today</h2>
                    <div className="space-y-4 mb-6">
                      <p className="text-gray-600">
                        Kashmir Shaivism offers practical methods for recognizing consciousness as the 
                        fundamental reality in daily life. These practices can be integrated into 
                        ordinary activities while maintaining awareness of one's divine nature.
                      </p>
                      <ul className="list-disc list-inside text-gray-600 space-y-2">
                        <li>Practice recognition meditation—seeing consciousness in all experience</li>
                        <li>Develop awareness of the "I" that witnesses all thoughts and sensations</li>
                        <li>Use contemplation to recognize the divine nature of ordinary moments</li>
                        <li>Practice presence and awareness in daily activities</li>
                        <li>Cultivate gratitude and reverence for the sacred nature of existence</li>
                      </ul>
                    </div>
                    
                    <div className="bg-indigo-100 border border-indigo-200 rounded-xl p-6">
                      <h3 className="text-lg font-semibold text-text mb-3">Try This: Recognition Practice</h3>
                      <p className="text-gray-600 text-sm mb-3">
                        Throughout the day, pause and ask: "Who is aware of this experience?" Notice the 
                        awareness that witnesses thoughts, sensations, and emotions. Recognize that this 
                        awareness is not limited to your body or personality but is the same consciousness 
                        that witnesses all experience. This practice develops recognition of your true nature.
                      </p>
                    </div>
                  </div>

                  {/* F. Learn More */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">Learn More</h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <h3 className="text-lg font-semibold text-text mb-4">Recommended Books</h3>
                        <div className="space-y-3">
                          <div>
                            <p className="text-sm font-medium text-text">The Recognition Sutras</p>
                            <p className="text-sm text-gray-500">by Christopher Wallis</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-text">Kashmir Shaivism</p>
                            <p className="text-sm text-gray-500">by Swami Lakshman Joo</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-text">Tantraloka</p>
                            <p className="text-sm text-gray-500">by Abhinavagupta (translated)</p>
                          </div>
                        </div>
                      </div>
                      
                      <div>
                        <h3 className="text-lg font-semibold text-text mb-4">External Resources</h3>
                        <div className="space-y-2">
                          <a href="#" className="text-sm text-indigo-600 hover:underline block">
                            Kashmir Shaivism Overview →
                          </a>
                          <a href="#" className="text-sm text-indigo-600 hover:underline block">
                            Recognition Practice Guide →
                          </a>
                          <a href="#" className="text-sm text-indigo-600 hover:underline block">
                            Modern Non-Dual Teachers →
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Navigation */}
        <section className="py-8 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <Link 
                href="/devotional/tantra" 
                className="text-indigo-600 hover:text-indigo-800 font-medium transition-colors duration-200"
              >
                ← Previous Philosophy
              </Link>
              
              <Link 
                href="/philosophies" 
                className="text-indigo-600 hover:text-indigo-800 font-medium transition-colors duration-200"
              >
                Back to All Philosophies
              </Link>
              
              <Link 
                href="/philosophies" 
                className="text-indigo-600 hover:text-indigo-800 font-medium transition-colors duration-200"
              >
                Back to All Philosophies →
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
