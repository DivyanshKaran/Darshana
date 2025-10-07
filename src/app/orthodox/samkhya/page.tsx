import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function SamkhyaPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-12 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-text mb-4">
                Samkhya
              </h1>
              <p className="text-xl text-gray-600 mb-6">
                सांख्य (Sāṅkhya)
              </p>
              <span className="inline-block bg-purple-600 text-white px-4 py-2 rounded-full text-sm font-medium">
                Orthodox School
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
                        <span className="text-sm font-medium text-gray-500">Founded:</span>
                        <p className="text-sm text-text">Sage Kapila (ancient)</p>
                      </div>
                      
                      <div>
                        <span className="text-sm font-medium text-gray-500">Focus:</span>
                        <p className="text-sm text-text">Dualism of consciousness and matter</p>
                      </div>
                      
                      <div>
                        <span className="text-sm font-medium text-gray-500">Key Text:</span>
                        <p className="text-sm text-text">Samkhya Karika</p>
                      </div>
                      
                      <div>
                        <span className="text-sm font-medium text-gray-500">Related:</span>
                        <div className="space-y-1 mt-2">
                          <Link href="/orthodox/yoga" className="text-sm text-purple-600 hover:underline block">
                            Yoga →
                          </Link>
                          <Link href="/orthodox/vedanta" className="text-sm text-purple-600 hover:underline block">
                            Vedanta →
                          </Link>
                          <Link href="/orthodox/nyaya" className="text-sm text-purple-600 hover:underline block">
                            Nyaya →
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
                    <h2 className="text-3xl font-bold text-text mb-6">What is Samkhya?</h2>
                    <div className="space-y-4 text-gray-600">
                      <p>
                        Samkhya is one of the oldest and most influential schools of Indian philosophy, 
                        founded by the sage Kapila. It provides a systematic analysis of reality through 
                        the lens of dualism, distinguishing between consciousness (Purusha) and matter (Prakriti).
                      </p>
                      <p>
                        The word "Samkhya" means "enumeration" or "counting," reflecting the school's 
                        methodical approach to categorizing the components of existence. Samkhya philosophy 
                        offers a detailed map of reality, explaining how the universe evolves from 
                        primordial matter and how consciousness interacts with it.
                      </p>
                      <p>
                        This philosophy forms the theoretical foundation for Yoga practice, providing 
                        the metaphysical framework that Yoga uses for spiritual development. Samkhya 
                        teaches that liberation comes through discriminating knowledge between the 
                        eternal consciousness and the changing material world.
                      </p>
                    </div>
                  </div>

                  {/* B. Core Teachings */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">Core Teachings</h2>
                    <div className="space-y-4">
                      <div className="teaching-card bg-gray-50 rounded-xl p-6">
                        <h3 className="text-xl font-semibold text-text mb-3">Purusha-Prakriti Dualism</h3>
                        <p className="text-gray-600">
                          Reality consists of two fundamental principles: Purusha (consciousness) which is 
                          eternal, unchanging, and aware, and Prakriti (matter) which is dynamic, changing, 
                          and unconscious. Liberation occurs when Purusha realizes its distinction from Prakriti.
                        </p>
                      </div>
                      
                      <div className="teaching-card bg-gray-50 rounded-xl p-6">
                        <h3 className="text-xl font-semibold text-text mb-3">The 25 Tattvas</h3>
                        <p className="text-gray-600">
                          Samkhya enumerates 25 fundamental principles (tattvas) that make up reality: 
                          1 Purusha, 1 primordial Prakriti, and 23 evolved principles including intellect, 
                          ego, mind, senses, and elements. This systematic categorization helps understand 
                          the structure of existence.
                        </p>
                      </div>
                      
                      <div className="teaching-card bg-gray-50 rounded-xl p-6">
                        <h3 className="text-xl font-semibold text-text mb-3">Evolution of the Universe</h3>
                        <p className="text-gray-600">
                          The universe evolves from Prakriti through a process of manifestation, beginning 
                          with the cosmic intellect (Mahat) and proceeding through increasingly subtle 
                          and gross levels until reaching the physical elements we experience.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* C. Key Concepts */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">Key Concepts</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Purusha</h3>
                        <p className="text-sm text-gray-500 mb-2">Consciousness</p>
                        <p className="text-gray-600 text-sm">
                          The eternal, unchanging principle of consciousness. Multiple Purushas exist, 
                          each representing individual consciousness that witnesses but doesn't act.
                        </p>
                      </div>
                      
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Prakriti</h3>
                        <p className="text-sm text-gray-500 mb-2">Primordial Matter</p>
                        <p className="text-gray-600 text-sm">
                          The dynamic, unconscious principle that evolves into the material universe. 
                          It contains three gunas (qualities) in balance: sattva, rajas, and tamas.
                        </p>
                      </div>
                      
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Mahat</h3>
                        <p className="text-sm text-gray-500 mb-2">Cosmic Intellect</p>
                        <p className="text-gray-600 text-sm">
                          The first evolute from Prakriti, representing universal intelligence and 
                          the cosmic principle of discrimination.
                        </p>
                      </div>
                      
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Ahamkara</h3>
                        <p className="text-sm text-gray-500 mb-2">Ego Principle</p>
                        <p className="text-gray-600 text-sm">
                          The principle of individuation that creates the sense of "I" and separates 
                          the individual from the universal consciousness.
                        </p>
                      </div>
                      
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Gunas</h3>
                        <p className="text-sm text-gray-500 mb-2">Three Qualities</p>
                        <p className="text-gray-600 text-sm">
                          The three fundamental qualities of Prakriti: sattva (purity), rajas (activity), 
                          and tamas (inertia). All material phenomena arise from their interaction.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* D. Historical Context */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">Historical Context</h2>
                    <div className="space-y-6">
                      <div className="timeline-item">
                        <h3 className="text-lg font-semibold text-text mb-2">Ancient Origins (Pre-500 BCE)</h3>
                        <p className="text-gray-600 text-sm">
                          Samkhya concepts appear in early Upanishads and the Mahabharata, 
                          suggesting ancient origins in Vedic thought.
                        </p>
                      </div>
                      
                      <div className="timeline-item">
                        <h3 className="text-lg font-semibold text-text mb-2">Classical Period (200-500 CE)</h3>
                        <p className="text-gray-600 text-sm">
                          Ishvarakrishna compiles the Samkhya Karika, systematizing the philosophy 
                          and establishing its classical form.
                        </p>
                      </div>
                      
                      <div className="timeline-item">
                        <h3 className="text-lg font-semibold text-text mb-2">Influence on Yoga (500-1000 CE)</h3>
                        <p className="text-gray-600 text-sm">
                          Samkhya becomes the theoretical foundation for Patanjali's Yoga Sutras, 
                          providing the metaphysical framework for yogic practice.
                        </p>
                      </div>
                      
                      <div className="timeline-item">
                        <h3 className="text-lg font-semibold text-text mb-2">Modern Relevance (1000 CE - Present)</h3>
                        <p className="text-gray-600 text-sm">
                          Samkhya concepts influence modern psychology, consciousness studies, 
                          and provide insights into mind-matter relationships.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* E. Practical Application */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">How to Apply Today</h2>
                    <div className="space-y-4 mb-6">
                      <p className="text-gray-600">
                        Samkhya philosophy offers practical tools for understanding the relationship between 
                        consciousness and matter, helping us develop discrimination between the eternal 
                        self and temporary experiences.
                      </p>
                      <ul className="list-disc list-inside text-gray-600 space-y-2">
                        <li>Practice witnessing consciousness - observe thoughts without identifying with them</li>
                        <li>Develop discrimination between permanent and temporary aspects of experience</li>
                        <li>Understand the three gunas in daily life and work toward sattvic balance</li>
                        <li>Recognize the ego (ahamkara) and its role in creating suffering</li>
                        <li>Apply systematic analysis to understand complex situations</li>
                      </ul>
                    </div>
                    
                    <div className="bg-purple-100 border border-purple-200 rounded-xl p-6">
                      <h3 className="text-lg font-semibold text-text mb-3">Try This: Observer Practice</h3>
                      <p className="text-gray-600 text-sm mb-3">
                        Throughout the day, practice being the observer of your experiences. Notice the difference 
                        between "I am angry" (identifying with emotion) and "I observe anger arising" (witnessing 
                        consciousness). This develops discrimination between Purusha and Prakriti.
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
                            <p className="text-sm font-medium text-text">Samkhya Karika</p>
                            <p className="text-sm text-gray-500">by Ishvarakrishna (translated by various scholars)</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-text">Samkhya Philosophy</p>
                            <p className="text-sm text-gray-500">by Gerald James Larson</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-text">The Samkhya System</p>
                            <p className="text-sm text-gray-500">by Arthur Berriedale Keith</p>
                          </div>
                        </div>
                      </div>
                      
                      <div>
                        <h3 className="text-lg font-semibold text-text mb-4">External Resources</h3>
                        <div className="space-y-2">
                          <a href="#" className="text-sm text-purple-600 hover:underline block">
                            Internet Encyclopedia of Philosophy →
                          </a>
                          <a href="#" className="text-sm text-purple-600 hover:underline block">
                            Stanford Encyclopedia of Philosophy →
                          </a>
                          <a href="#" className="text-sm text-purple-600 hover:underline block">
                            Indian Philosophy Resources →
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
                href="/philosophies" 
                className="text-purple-600 hover:text-purple-800 font-medium transition-colors duration-200"
              >
                ← Back to All Philosophies
              </Link>
              
              <Link 
                href="/philosophies" 
                className="text-purple-600 hover:text-purple-800 font-medium transition-colors duration-200"
              >
                Back to All Philosophies
              </Link>
              
              <Link 
                href="/orthodox/yoga" 
                className="text-purple-600 hover:text-purple-800 font-medium transition-colors duration-200"
              >
                Next Philosophy →
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
