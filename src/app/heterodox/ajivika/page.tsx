import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function AjivikaPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-12 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-text mb-4">
                Ajivika
              </h1>
              <p className="text-xl text-gray-600 mb-6">
                आजीवक (Ājīvika)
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
                        <p className="text-sm text-text">Ancient; Makkhali Gosala</p>
                      </div>
                      
                      <div>
                        <span className="text-sm font-medium text-gray-500">Focus:</span>
                        <p className="text-sm text-text">Determinism and fate</p>
                      </div>
                      
                      <div>
                        <span className="text-sm font-medium text-gray-500">Key Idea:</span>
                        <p className="text-sm text-text">Niyati (cosmic determinism)</p>
                      </div>
                      
                      <div>
                        <span className="text-sm font-medium text-gray-500">Related:</span>
                        <div className="space-y-1 mt-2">
                          <Link href="/heterodox/charvaka" className="text-sm text-accent-teal hover:underline block">
                            Charvaka →
                          </Link>
                          <Link href="/heterodox/buddhism" className="text-sm text-accent-teal hover:underline block">
                            Buddhism →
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
                    <h2 className="text-3xl font-bold text-text mb-6">What is Ajivika?</h2>
                    <div className="space-y-4 text-gray-600">
                      <p>
                        Ajivika is an ancient Indian philosophical tradition known for its doctrine of determinism 
                        (niyati), which teaches that all events are preordained by cosmic laws and that individual 
                        effort cannot alter one's destined course.
                      </p>
                      <p>
                        Although much of its literature is lost, Ajivika thought is known through interactions with 
                        Buddhist and Jain traditions. It presents an austere worldview emphasizing acceptance of the 
                        cosmic order.
                      </p>
                    </div>
                  </div>

                  {/* B. Core Teachings */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">Core Teachings</h2>
                    <div className="space-y-4">
                      <div className="teaching-card bg-gray-50 rounded-xl p-6">
                        <h3 className="text-xl font-semibold text-text mb-3">Niyati (Determinism)</h3>
                        <p className="text-gray-600">
                          Ajivikas teach that everything unfolds according to a fixed cosmic order. 
                          Freedom lies in recognizing and aligning with this inevitability rather than resisting it.
                        </p>
                      </div>
                      <div className="teaching-card bg-gray-50 rounded-xl p-6">
                        <h3 className="text-xl font-semibold text-text mb-3">Austerity and Discipline</h3>
                        <p className="text-gray-600">
                          Despite determinism, Ajivika ascetics practiced rigorous disciplines, emphasizing endurance, 
                          simplicity, and acceptance.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* C. Key Concepts */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">Key Concepts</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Niyati</h3>
                        <p className="text-sm text-gray-500 mb-2">Cosmic Determinism</p>
                        <p className="text-gray-600 text-sm">
                          The belief that all events are predestined by cosmic law; personal agency does not alter outcomes.
                        </p>
                      </div>
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Ascetic Practice</h3>
                        <p className="text-sm text-gray-500 mb-2">Austerity</p>
                        <p className="text-gray-600 text-sm">
                          Endurance and discipline as spiritual practices aligned with acceptance of fate.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* D. Practical Application */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">How to Apply Today</h2>
                    <div className="space-y-4 mb-6">
                      <ul className="list-disc list-inside text-gray-600 space-y-2">
                        <li>Accept what you cannot control; focus on attitude and response</li>
                        <li>Practice simplicity and reduce unnecessary striving</li>
                        <li>Develop inner resilience through disciplined routines</li>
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
                            <p className="text-sm font-medium text-text">Studies in Ajivikas</p>
                            <p className="text-sm text-gray-500">(various scholars; reconstructed sources)</p>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-text mb-4">External Resources</h3>
                        <div className="space-y-2">
                          <a href="#" className="text-sm text-accent-teal hover:underline block">Ajivika Overview →</a>
                          <a href="#" className="text-sm text-accent-teal hover:underline block">Determinism in Indian Thought →</a>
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
              <Link href="/philosophies" className="text-accent-teal hover:text-accent-teal/80 font-medium transition-colors duration-200">
                All Philosophies →
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
