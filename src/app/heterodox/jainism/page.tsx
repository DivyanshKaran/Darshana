import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function JainismPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-12 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-text mb-4">
                Jainism
              </h1>
              <p className="text-xl text-gray-600 mb-6">
                जैन धर्म (Jain Dharma)
              </p>
              <span className="inline-block bg-accent-teal text-white px-4 py-2 rounded-full text-sm font-medium">
                Heterodox School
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
                        <p className="text-sm text-text">Ancient; taught by Tirthankaras</p>
                      </div>
                      
                      <div>
                        <span className="text-sm font-medium text-gray-500">Focus:</span>
                        <p className="text-sm text-text">Non-violence (Ahimsa) and soul liberation</p>
                      </div>
                      
                      <div>
                        <span className="text-sm font-medium text-gray-500">Key Texts:</span>
                        <p className="text-sm text-text">Agamas; Tattvartha Sutra</p>
                      </div>
                      
                      <div>
                        <span className="text-sm font-medium text-gray-500">Related:</span>
                        <div className="space-y-1 mt-2">
                          <Link href="/heterodox/buddhism" className="text-sm text-accent-teal hover:underline block">
                            Buddhism →
                          </Link>
                          <Link href="/orthodox/nyaya" className="text-sm text-accent-teal hover:underline block">
                            Nyaya →
                          </Link>
                          <Link href="/orthodox/samkhya" className="text-sm text-accent-teal hover:underline block">
                            Samkhya →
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
                    <h2 className="text-3xl font-bold text-text mb-6">What is Jainism?</h2>
                    <div className="space-y-4 text-gray-600">
                      <p>
                        Jainism is an ancient Indian philosophical and spiritual tradition that emphasizes 
                        non-violence (ahimsa), non-attachment, and self-discipline as the path to liberation 
                        (moksha). It teaches that all living beings possess a soul (jiva) and that ethical living 
                        and inner purification lead to freedom from karmic bondage.
                      </p>
                      <p>
                        Guided by the teachings of 24 Tirthankaras (spiritual exemplars), including Mahavira, 
                        Jainism offers a rigorous ethical framework grounded in compassion, truthfulness, 
                        and self-control.
                      </p>
                    </div>
                  </div>

                  {/* B. Core Teachings */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">Core Teachings</h2>
                    <div className="space-y-4">
                      <div className="teaching-card bg-gray-50 rounded-xl p-6">
                        <h3 className="text-xl font-semibold text-text mb-3">Ahimsa (Non-violence)</h3>
                        <p className="text-gray-600">
                          The central ethical principle of Jainism: non-violence in thought, word, and deed 
                          toward all living beings. This extends to strict vegetarianism and careful conduct.
                        </p>
                      </div>
                      <div className="teaching-card bg-gray-50 rounded-xl p-6">
                        <h3 className="text-xl font-semibold text-text mb-3">Anekantavada (Many-sidedness)</h3>
                        <p className="text-gray-600">
                          The doctrine that reality is complex and can be understood from multiple perspectives. 
                          Encourages intellectual humility and openness to different viewpoints.
                        </p>
                      </div>
                      <div className="teaching-card bg-gray-50 rounded-xl p-6">
                        <h3 className="text-xl font-semibold text-text mb-3">Aparigraha (Non-attachment)</h3>
                        <p className="text-gray-600">
                          Letting go of excessive possessions and attachments. Simplicity and restraint reduce 
                          karmic accumulation and support spiritual progress.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* C. Key Concepts */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">Key Concepts</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Jiva</h3>
                        <p className="text-sm text-gray-500 mb-2">Soul / Consciousness</p>
                        <p className="text-gray-600 text-sm">
                          The conscious, eternal essence present in all living beings. Liberation is the purification 
                          and release of the soul from karmic bondage.
                        </p>
                      </div>
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Karma</h3>
                        <p className="text-sm text-gray-500 mb-2">Subtle Matter</p>
                        <p className="text-gray-600 text-sm">
                          In Jainism, karma is a kind of subtle material that adheres to the soul due to actions. 
                          Ethical conduct and austerities remove karmic particles.
                        </p>
                      </div>
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Ratnatraya</h3>
                        <p className="text-sm text-gray-500 mb-2">Three Jewels</p>
                        <p className="text-gray-600 text-sm">
                          Right Faith, Right Knowledge, and Right Conduct form the path to liberation.
                        </p>
                      </div>
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Sallekhana</h3>
                        <p className="text-sm text-gray-500 mb-2">Spiritual Fasting</p>
                        <p className="text-gray-600 text-sm">
                          A voluntary, gradual fasting at the end of life embraced by ascetics as a discipline 
                          of non-attachment and spiritual focus.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* D. Historical Context */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">Historical Context</h2>
                    <div className="space-y-6">
                      <div className="timeline-item">
                        <h3 className="text-lg font-semibold text-text mb-2">Ancient Origins</h3>
                        <p className="text-gray-600 text-sm">
                          Jainism traces its origins to ancient India, with Mahavira (6th century BCE) as the last 
                          Tirthankara who codified and spread its teachings widely.
                        </p>
                      </div>
                      <div className="timeline-item">
                        <h3 className="text-lg font-semibold text-text mb-2">Scholarly Development</h3>
                        <p className="text-gray-600 text-sm">
                          Development of Jain scriptures (Agamas) and philosophical texts; influence on logic, ethics, 
                          and Indian intellectual traditions.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* E. Practical Application */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">How to Apply Today</h2>
                    <div className="space-y-4 mb-6">
                      <ul className="list-disc list-inside text-gray-600 space-y-2">
                        <li>Practice non-violence in daily choices (diet, speech, actions)</li>
                        <li>Embrace simplicity and reduce unnecessary possessions</li>
                        <li>Cultivate multiple-perspective thinking (anekantavada) in discussions</li>
                        <li>Develop compassion for all living beings</li>
                      </ul>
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
                            <p className="text-sm font-medium text-text">Tattvartha Sutra</p>
                            <p className="text-sm text-gray-500">by Umāsvāti</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-text">Jainism: An Introduction</p>
                            <p className="text-sm text-gray-500">by Jeffery D. Long</p>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-text mb-4">External Resources</h3>
                        <div className="space-y-2">
                          <a href="#" className="text-sm text-accent-teal hover:underline block">Jain Philosophy Overview →</a>
                          <a href="#" className="text-sm text-accent-teal hover:underline block">Ahimsa in Practice →</a>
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
              <Link href="/philosophies" className="text-accent-teal hover:text-accent-teal/80 font-medium transition-colors duration-200">
                ← Back to All Philosophies
              </Link>
              <Link href="/devotional/bhakti" className="text-accent-teal hover:text-accent-teal/80 font-medium transition-colors duration-200">
                Next: Bhakti →
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
