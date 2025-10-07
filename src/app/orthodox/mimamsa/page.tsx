import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function MimamsaPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-12 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-text mb-4">
                Mimamsa
              </h1>
              <p className="text-xl text-gray-600 mb-6">
                मीमांसा (Mīmāṁsā)
              </p>
              <span className="inline-block bg-primary text-white px-4 py-2 rounded-full text-sm font-medium">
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
                        <p className="text-sm text-text">Sage Jaimini</p>
                      </div>
                      
                      <div>
                        <span className="text-sm font-medium text-gray-500">Focus:</span>
                        <p className="text-sm text-text">Vedic interpretation and ritual</p>
                      </div>
                      
                      <div>
                        <span className="text-sm font-medium text-gray-500">Key Text:</span>
                        <p className="text-sm text-text">Mimamsa Sutras</p>
                      </div>
                      
                      <div>
                        <span className="text-sm font-medium text-gray-500">Related:</span>
                        <div className="space-y-1 mt-2">
                          <Link href="/orthodox/vedanta" className="text-sm text-primary hover:underline block">
                            Vedanta →
                          </Link>
                          <Link href="/orthodox/nyaya" className="text-sm text-primary hover:underline block">
                            Nyaya →
                          </Link>
                          <Link href="/orthodox/vaisheshika" className="text-sm text-primary hover:underline block">
                            Vaisheshika →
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
                    <h2 className="text-3xl font-bold text-text mb-6">What is Mimamsa?</h2>
                    <div className="space-y-4 text-gray-600">
                      <p>
                        Mimamsa is the school of Indian philosophy that focuses on the interpretation of Vedic texts 
                        and the proper performance of rituals. Founded by Sage Jaimini, it provides a systematic 
                        method for understanding and applying Vedic teachings in daily life.
                      </p>
                      <p>
                        The word "Mimamsa" means "investigation" or "inquiry," reflecting the school's emphasis on 
                        careful analysis and interpretation of sacred texts. Mimamsa teaches that the Vedas are 
                        eternal, infallible, and contain the ultimate truth about dharma (righteous duty) and 
                        the proper way to live.
                      </p>
                      <p>
                        This philosophy emphasizes the importance of duty, ritual, and righteous action as the 
                        path to liberation. It provides a practical framework for understanding moral obligations 
                        and the consequences of actions, making it highly relevant for ethical living and 
                        understanding the relationship between action and results.
                      </p>
                    </div>
                  </div>

                  {/* B. Core Teachings */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">Core Teachings</h2>
                    <div className="space-y-4">
                      <div className="teaching-card bg-gray-50 rounded-xl p-6">
                        <h3 className="text-xl font-semibold text-text mb-3">Dharma and Righteous Action</h3>
                        <p className="text-gray-600">
                          Mimamsa teaches that dharma (righteous duty) is the highest goal of human life. 
                          Proper performance of Vedic rituals and adherence to moral principles leads to 
                          positive results and ultimately to liberation from the cycle of rebirth.
                        </p>
                      </div>
                      
                      <div className="teaching-card bg-gray-50 rounded-xl p-6">
                        <h3 className="text-xl font-semibold text-text mb-3">Apurva and Karma</h3>
                        <p className="text-gray-600">
                          Every action creates an unseen result (apurva) that determines future consequences. 
                          Proper ritual performance generates positive apurva, while improper actions create 
                          negative consequences. This system explains the law of karma and moral responsibility.
                        </p>
                      </div>
                      
                      <div className="teaching-card bg-gray-50 rounded-xl p-6">
                        <h3 className="text-xl font-semibold text-text mb-3">Vedic Authority</h3>
                        <p className="text-gray-600">
                          The Vedas are eternal, authorless, and infallible sources of knowledge about dharma. 
                          Mimamsa develops sophisticated methods for interpreting Vedic texts, distinguishing 
                          between different types of statements and their proper applications.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* C. Key Concepts */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">Key Concepts</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Dharma</h3>
                        <p className="text-sm text-gray-500 mb-2">Righteous Duty</p>
                        <p className="text-gray-600 text-sm">
                          The moral and ethical principles that govern right conduct. Dharma is the 
                          foundation of Mimamsa philosophy and the key to achieving liberation.
                        </p>
                      </div>
                      
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Apurva</h3>
                        <p className="text-sm text-gray-500 mb-2">Unseen Result</p>
                        <p className="text-gray-600 text-sm">
                          The invisible consequence of ritual actions that determines future results. 
                          Apurva explains how proper rituals lead to positive outcomes.
                        </p>
                      </div>
                      
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Karma</h3>
                        <p className="text-sm text-gray-500 mb-2">Action</p>
                        <p className="text-gray-600 text-sm">
                          Actions performed according to Vedic prescriptions. Proper karma leads to 
                          positive results and ultimately to liberation from suffering.
                        </p>
                      </div>
                      
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Vidhi</h3>
                        <p className="text-sm text-gray-500 mb-2">Injunction</p>
                        <p className="text-gray-600 text-sm">
                          Vedic commands that prescribe specific actions or rituals. Understanding 
                          and following vidhis is essential for proper dharma practice.
                        </p>
                      </div>
                      
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Moksha</h3>
                        <p className="text-sm text-gray-500 mb-2">Liberation</p>
                        <p className="text-gray-600 text-sm">
                          Freedom from the cycle of rebirth achieved through proper performance of 
                          dharma and understanding of Vedic teachings.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* D. Historical Context */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">Historical Context</h2>
                    <div className="space-y-6">
                      <div className="timeline-item">
                        <h3 className="text-lg font-semibold text-text mb-2">Ancient Origins (400 BCE)</h3>
                        <p className="text-gray-600 text-sm">
                          Sage Jaimini compiles the Mimamsa Sutras, establishing the foundational 
                          principles of Vedic interpretation and ritual performance.
                        </p>
                      </div>
                      
                      <div className="timeline-item">
                        <h3 className="text-lg font-semibold text-text mb-2">Classical Period (200-600 CE)</h3>
                        <p className="text-gray-600 text-sm">
                          Commentators like Shabara develop detailed methods for interpreting Vedic texts 
                          and understanding the relationship between ritual and results.
                        </p>
                      </div>
                      
                      <div className="timeline-item">
                        <h3 className="text-lg font-semibold text-text mb-2">Kumarila and Prabhakara (600-800 CE)</h3>
                        <p className="text-gray-600 text-sm">
                          Two major schools emerge: Kumarila's school emphasizes the importance of 
                          knowledge, while Prabhakara's school focuses on action and ritual.
                        </p>
                      </div>
                      
                      <div className="timeline-item">
                        <h3 className="text-lg font-semibold text-text mb-2">Modern Influence (800 CE - Present)</h3>
                        <p className="text-gray-600 text-sm">
                          Mimamsa principles influence Hindu ritual practice, legal systems, and 
                          ethical frameworks, providing guidance for righteous living.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* E. Practical Application */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">How to Apply Today</h2>
                    <div className="space-y-4 mb-6">
                      <p className="text-gray-600">
                        Mimamsa philosophy provides practical guidance for ethical living, understanding duty, 
                        and recognizing the relationship between actions and consequences that remains highly 
                        relevant for modern moral and ethical decision-making.
                      </p>
                      <ul className="list-disc list-inside text-gray-600 space-y-2">
                        <li>Understand the importance of duty and righteous action in daily life</li>
                        <li>Recognize the relationship between actions and their consequences</li>
                        <li>Develop systematic approaches to ethical decision-making</li>
                        <li>Practice mindfulness about the moral implications of choices</li>
                        <li>Apply principles of dharma to modern ethical dilemmas</li>
                      </ul>
                    </div>
                    
                    <div className="bg-orange-100 border border-orange-200 rounded-xl p-6">
                      <h3 className="text-lg font-semibold text-text mb-3">Try This: Dharma Reflection</h3>
                      <p className="text-gray-600 text-sm mb-3">
                        Before making important decisions, ask: What is my duty in this situation? What are the 
                        likely consequences of my actions? How can I act in accordance with moral principles? 
                        This Mimamsa approach helps develop ethical awareness and responsible action.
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
                            <p className="text-sm font-medium text-text">Mimamsa Sutras</p>
                            <p className="text-sm text-gray-500">by Jaimini (translated by various scholars)</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-text">Mimamsa Philosophy</p>
                            <p className="text-sm text-gray-500">by Ganganatha Jha</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-text">The Mimamsa System</p>
                            <p className="text-sm text-gray-500">by Arthur Berriedale Keith</p>
                          </div>
                        </div>
                      </div>
                      
                      <div>
                        <h3 className="text-lg font-semibold text-text mb-4">External Resources</h3>
                        <div className="space-y-2">
                          <a href="#" className="text-sm text-primary hover:underline block">
                            Stanford Encyclopedia of Philosophy →
                          </a>
                          <a href="#" className="text-sm text-primary hover:underline block">
                            Internet Encyclopedia of Philosophy →
                          </a>
                          <a href="#" className="text-sm text-primary hover:underline block">
                            Hindu Philosophy Resources →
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
                href="/orthodox/vaisheshika" 
                className="text-primary hover:text-primary/80 font-medium transition-colors duration-200"
              >
                ← Previous Philosophy
              </Link>
              
              <Link 
                href="/philosophies" 
                className="text-primary hover:text-primary/80 font-medium transition-colors duration-200"
              >
                Back to All Philosophies
              </Link>
              
              <Link 
                href="/orthodox/vedanta" 
                className="text-primary hover:text-primary/80 font-medium transition-colors duration-200"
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
