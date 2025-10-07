import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function CharvakaPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-12 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-text mb-4">
                Charvaka
              </h1>
              <p className="text-xl text-gray-600 mb-6">
                चार्वाक (Cārvāka)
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
                        <p className="text-sm text-text">Ancient; materialist tradition</p>
                      </div>
                      
                      <div>
                        <span className="text-sm font-medium text-gray-500">Focus:</span>
                        <p className="text-sm text-text">Materialism and empiricism</p>
                      </div>
                      
                      <div>
                        <span className="text-sm font-medium text-gray-500">Key Ideas:</span>
                        <p className="text-sm text-text">Perception as valid knowledge; skepticism of inference</p>
                      </div>
                      
                      <div>
                        <span className="text-sm font-medium text-gray-500">Related:</span>
                        <div className="space-y-1 mt-2">
                          <Link href="/heterodox/ajivika" className="text-sm text-accent-teal hover:underline block">
                            Ajivika →
                          </Link>
                          <Link href="/heterodox/buddhism" className="text-sm text-accent-teal hover:underline block">
                            Buddhism →
                          </Link>
                          <Link href="/orthodox/nyaya" className="text-sm text-accent-teal hover:underline block">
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
                    <h2 className="text-3xl font-bold text-text mb-6">What is Charvaka?</h2>
                    <div className="space-y-4 text-gray-600">
                      <p>
                        Charvaka (Lokayata) is the materialist school of Indian philosophy that emphasizes 
                        direct perception (pratyaksha) as the only reliable means of knowledge and rejects 
                        supernaturalism and religious ritualism. It advocates for a practical, empirical approach 
                        to life focused on human experience.
                      </p>
                      <p>
                        While largely reconstructed from critiques by other schools, Charvaka's rational skepticism 
                        and emphasis on sensory experience represent an important counterpoint in Indian thought.
                      </p>
                    </div>
                  </div>

                  {/* B. Core Teachings */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">Core Teachings</h2>
                    <div className="space-y-4">
                      <div className="teaching-card bg-gray-50 rounded-xl p-6">
                        <h3 className="text-xl font-semibold text-text mb-3">Perception as Valid Knowledge</h3>
                        <p className="text-gray-600">
                          Only direct perception (what is seen/heard/experienced) is considered truly reliable. 
                          Inference and testimony are treated with skepticism due to potential errors.
                        </p>
                      </div>
                      <div className="teaching-card bg-gray-50 rounded-xl p-6">
                        <h3 className="text-xl font-semibold text-text mb-3">Naturalistic View of Reality</h3>
                        <p className="text-gray-600">
                          Reality consists of material elements; consciousness arises from physical processes. 
                          The soul is not a separate eternal entity.
                        </p>
                      </div>
                      <div className="teaching-card bg-gray-50 rounded-xl p-6">
                        <h3 className="text-xl font-semibold text-text mb-3">Pragmatic Ethics</h3>
                        <p className="text-gray-600">
                          Encourages living a balanced, ethical life based on practical outcomes and human well-being 
                          rather than ritual prescriptions.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* C. Key Concepts */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">Key Concepts</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Pratyaksha</h3>
                        <p className="text-sm text-gray-500 mb-2">Perception</p>
                        <p className="text-gray-600 text-sm">
                          Direct sensory experience as the basis for knowledge; highlights empirical verification.
                        </p>
                      </div>
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Lokayata</h3>
                        <p className="text-sm text-gray-500 mb-2">This-Worldliness</p>
                        <p className="text-gray-600 text-sm">
                          Focus on this world and human experience rather than metaphysical speculation.
                        </p>
                      </div>
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Skepticism</h3>
                        <p className="text-sm text-gray-500 mb-2">Critical Inquiry</p>
                        <p className="text-gray-600 text-sm">
                          Questioning the reliability of inference and scriptural testimony; emphasis on clear evidence.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* D. Practical Application */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">How to Apply Today</h2>
                    <div className="space-y-4 mb-6">
                      <ul className="list-disc list-inside text-gray-600 space-y-2">
                        <li>Favor direct evidence and clear observation in decision-making</li>
                        <li>Be cautious of unverified claims; apply healthy skepticism</li>
                        <li>Prioritize well-being and practical outcomes in ethics</li>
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
                            <p className="text-sm font-medium text-text">Lokayata: A Study in Ancient Indian Materialism</p>
                            <p className="text-sm text-gray-500">by Debiprasad Chattopadhyaya</p>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-text mb-4">External Resources</h3>
                        <div className="space-y-2">
                          <a href="#" className="text-sm text-accent-teal hover:underline block">Charvaka Overview →</a>
                          <a href="#" className="text-sm text-accent-teal hover:underline block">Indian Materialism →</a>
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
              <Link href="/heterodox/ajivika" className="text-accent-teal hover:text-accent-teal/80 font-medium transition-colors duration-200">
                Next: Ajivika →
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
