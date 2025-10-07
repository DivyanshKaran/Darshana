import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function TantraPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-12 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-text mb-4">
                Tantra
              </h1>
              <p className="text-xl text-gray-600 mb-6">
                तन्त्र (Tantra)
              </p>
              <span className="inline-block bg-red-800 text-white px-4 py-2 rounded-full text-sm font-medium">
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
                        <p className="text-sm text-text">5th century CE onwards</p>
                      </div>
                      
                      <div>
                        <span className="text-sm font-medium text-gray-500">Focus:</span>
                        <p className="text-sm text-text">Energy transformation and embodied spirituality</p>
                      </div>
                      
                      <div>
                        <span className="text-sm font-medium text-gray-500">Key Text:</span>
                        <p className="text-sm text-text">Tantraloka, Shiva Sutras</p>
                      </div>
                      
                      <div>
                        <span className="text-sm font-medium text-gray-500">Related:</span>
                        <div className="space-y-1 mt-2">
                          <Link href="/devotional/bhakti" className="text-sm text-red-800 hover:underline block">
                            Bhakti →
                          </Link>
                          <Link href="/devotional/kashmir-shaivism" className="text-sm text-red-800 hover:underline block">
                            Kashmir Shaivism →
                          </Link>
                          <Link href="/orthodox/yoga" className="text-sm text-red-800 hover:underline block">
                            Yoga →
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
                    <h2 className="text-3xl font-bold text-text mb-6">What is Tantra?</h2>
                    <div className="space-y-4 text-gray-600">
                      <p>
                        Tantra is a comprehensive spiritual tradition that views the body and the material world 
                        as sacred vehicles for spiritual transformation. Unlike paths that seek to transcend 
                        the physical realm, Tantra embraces embodiment as a means to realize the divine, 
                        working with energy, consciousness, and the full spectrum of human experience.
                      </p>
                      <p>
                        The word "Tantra" means "loom" or "weave," suggesting the interweaving of various 
                        practices and teachings into a unified path. Tantra teaches that spiritual awakening 
                        can be achieved through conscious engagement with all aspects of life, including 
                        the body, emotions, relationships, and the natural world.
                      </p>
                      <p>
                        While often misunderstood in popular culture, authentic Tantra is a sophisticated 
                        spiritual system that offers practical methods for transforming consciousness, 
                        harnessing inner energy, and achieving spiritual realization through embodied practice.
                      </p>
                    </div>
                  </div>

                  {/* B. Core Teachings */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">Core Teachings</h2>
                    <div className="space-y-4">
                      <div className="teaching-card bg-gray-50 rounded-xl p-6">
                        <h3 className="text-xl font-semibold text-text mb-3">Body as Temple of Divine</h3>
                        <p className="text-gray-600">
                          Tantra views the human body as a sacred temple containing divine energy and consciousness. 
                          Rather than rejecting the physical realm, Tantra teaches that spiritual transformation 
                          occurs through conscious engagement with the body, using it as an instrument for awakening.
                        </p>
                      </div>
                      
                      <div className="teaching-card bg-gray-50 rounded-xl p-6">
                        <h3 className="text-xl font-semibold text-text mb-3">Energy Can Be Harnessed for Spiritual Growth</h3>
                        <p className="text-gray-600">
                          Tantra recognizes that cosmic energy (Shakti) flows through all existence and can be 
                          consciously directed for spiritual purposes. Through various practices, practitioners 
                          learn to awaken, channel, and transform this energy to achieve higher states of consciousness.
                        </p>
                      </div>
                      
                      <div className="teaching-card bg-gray-50 rounded-xl p-6">
                        <h3 className="text-xl font-semibold text-text mb-3">Ritual and Practice for Transformation</h3>
                        <p className="text-gray-600">
                          Tantra employs specific rituals, practices, and techniques designed to transform 
                          consciousness and energy. These include mantra repetition, visualization, breath work, 
                          and conscious ritual as vehicles for spiritual development and awakening.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* C. Key Concepts */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">Key Concepts</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Shakti</h3>
                        <p className="text-sm text-gray-500 mb-2">Cosmic Energy</p>
                        <p className="text-gray-600 text-sm">
                          The dynamic, creative energy that flows through all existence. Shakti is the 
                          active principle that manifests the universe and can be consciously harnessed.
                        </p>
                      </div>
                      
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Kundalini</h3>
                        <p className="text-sm text-gray-500 mb-2">Serpent Power</p>
                        <p className="text-gray-600 text-sm">
                          The dormant spiritual energy located at the base of the spine. When awakened, 
                          it rises through the chakras, leading to spiritual transformation.
                        </p>
                      </div>
                      
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Chakras</h3>
                        <p className="text-sm text-gray-500 mb-2">Energy Centers</p>
                        <p className="text-gray-600 text-sm">
                          Seven major energy centers along the spine, each associated with different 
                          aspects of consciousness and spiritual development.
                        </p>
                      </div>
                      
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Mantras</h3>
                        <p className="text-sm text-gray-500 mb-2">Sacred Sounds</p>
                        <p className="text-gray-600 text-sm">
                          Sacred sounds, syllables, or phrases that carry specific vibrational 
                          qualities and can be used to transform consciousness and energy.
                        </p>
                      </div>
                      
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Mudras</h3>
                        <p className="text-sm text-gray-500 mb-2">Sacred Gestures</p>
                        <p className="text-gray-600 text-sm">
                          Specific hand positions or body gestures that direct energy flow and 
                          create particular states of consciousness.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* D. Historical Context */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">Historical Context</h2>
                    <div className="space-y-6">
                      <div className="timeline-item">
                        <h3 className="text-lg font-semibold text-text mb-2">Early Origins (5th-7th century CE)</h3>
                        <p className="text-gray-600 text-sm">
                          Tantric practices emerge in various forms across India, incorporating 
                          indigenous traditions with classical philosophical systems.
                        </p>
                      </div>
                      
                      <div className="timeline-item">
                        <h3 className="text-lg font-semibold text-text mb-2">Classical Period (8th-12th century CE)</h3>
                        <p className="text-gray-600 text-sm">
                          Major Tantric texts are composed, including the Tantraloka by Abhinavagupta, 
                          establishing sophisticated philosophical and practical frameworks.
                        </p>
                      </div>
                      
                      <div className="timeline-item">
                        <h3 className="text-lg font-semibold text-text mb-2">Regional Development (12th-18th century CE)</h3>
                        <p className="text-gray-600 text-sm">
                          Tantric traditions develop distinct regional forms, including Tibetan Buddhism, 
                          Kashmir Shaivism, and various Hindu Tantric schools.
                        </p>
                      </div>
                      
                      <div className="timeline-item">
                        <h3 className="text-lg font-semibold text-text mb-2">Modern Revival (19th century - Present)</h3>
                        <p className="text-gray-600 text-sm">
                          Tantric practices gain global attention, influencing modern yoga, meditation, 
                          and spiritual practices while often being misunderstood or oversimplified.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* E. Practical Application */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">How to Apply Today</h2>
                    <div className="space-y-4 mb-6">
                      <p className="text-gray-600">
                        Tantra offers practical methods for spiritual development that work with energy, 
                        consciousness, and embodied experience. These practices can be adapted for modern 
                        life while maintaining their transformative potential.
                      </p>
                      <ul className="list-disc list-inside text-gray-600 space-y-2">
                        <li>Practice mantra repetition with conscious intention and awareness</li>
                        <li>Engage in chakra meditation and energy work</li>
                        <li>Use breath work (pranayama) to direct and transform energy</li>
                        <li>Practice conscious ritual and sacred ceremony</li>
                        <li>Develop awareness of energy flow in daily activities</li>
                      </ul>
                    </div>
                    
                    <div className="bg-red-100 border border-red-200 rounded-xl p-6">
                      <h3 className="text-lg font-semibold text-text mb-3">Try This: Energy Awareness Practice</h3>
                      <p className="text-gray-600 text-sm mb-3">
                        Begin with simple breath awareness. As you breathe, imagine energy flowing through your body. 
                        Start at the base of your spine and visualize energy rising with each inhale, flowing through 
                        your chakras. With each exhale, feel energy grounding and stabilizing. This practice develops 
                        sensitivity to subtle energy and prepares for deeper Tantric work.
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
                            <p className="text-sm font-medium text-text">Tantra: The Path of Ecstasy</p>
                            <p className="text-sm text-gray-500">by Georg Feuerstein</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-text">The Serpent Power</p>
                            <p className="text-sm text-gray-500">by Arthur Avalon</p>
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
                          <a href="#" className="text-sm text-red-800 hover:underline block">
                            Tantric Philosophy Overview →
                          </a>
                          <a href="#" className="text-sm text-red-800 hover:underline block">
                            Energy Work Practices →
                          </a>
                          <a href="#" className="text-sm text-red-800 hover:underline block">
                            Authentic Tantra Resources →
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
                href="/devotional/bhakti" 
                className="text-red-800 hover:text-red-600 font-medium transition-colors duration-200"
              >
                ← Previous Philosophy
              </Link>
              
              <Link 
                href="/philosophies" 
                className="text-red-800 hover:text-red-600 font-medium transition-colors duration-200"
              >
                Back to All Philosophies
              </Link>
              
              <Link 
                href="/devotional/kashmir-shaivism" 
                className="text-red-800 hover:text-red-600 font-medium transition-colors duration-200"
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
