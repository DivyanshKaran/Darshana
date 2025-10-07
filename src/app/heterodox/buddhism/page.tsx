import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function BuddhismPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-12 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-text mb-4">
                Buddhism
              </h1>
              <p className="text-xl text-gray-600 mb-6">
                बौद्ध धर्म (Bauddha Dharma)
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
                        <p className="text-sm text-text">Siddhartha Gautama (6th century BCE)</p>
                      </div>
                      
                      <div>
                        <span className="text-sm font-medium text-gray-500">Focus:</span>
                        <p className="text-sm text-text">Ending suffering through the Middle Way</p>
                      </div>
                      
                      <div>
                        <span className="text-sm font-medium text-gray-500">Key Text:</span>
                        <p className="text-sm text-text">Dhammapada; Pali Canon</p>
                      </div>
                      
                      <div>
                        <span className="text-sm font-medium text-gray-500">Related:</span>
                        <div className="space-y-1 mt-2">
                          <Link href="/heterodox/jainism" className="text-sm text-accent-teal hover:underline block">
                            Jainism →
                          </Link>
                          <Link href="/orthodox/yoga" className="text-sm text-accent-teal hover:underline block">
                            Yoga →
                          </Link>
                          <Link href="/orthodox/vedanta" className="text-sm text-accent-teal hover:underline block">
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
                    <h2 className="text-3xl font-bold text-text mb-6">What is Buddhism?</h2>
                    <div className="space-y-4 text-gray-600">
                      <p>
                        Buddhism is a philosophical and spiritual tradition founded by Siddhartha Gautama (the Buddha) 
                        in ancient India. It offers a practical path to end suffering through understanding the nature 
                        of reality, developing wisdom, and cultivating compassion.
                      </p>
                      <p>
                        At its core, Buddhism teaches the Four Noble Truths and the Eightfold Path as a systematic 
                        approach to liberation from the cycle of suffering (samsara) and achieving enlightenment (nirvana).
                      </p>
                    </div>
                  </div>

                  {/* B. Core Teachings */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">Core Teachings</h2>
                    <div className="space-y-4">
                      <div className="teaching-card bg-gray-50 rounded-xl p-6">
                        <h3 className="text-xl font-semibold text-text mb-3">Four Noble Truths</h3>
                        <p className="text-gray-600">
                          The foundation of Buddhist philosophy: suffering exists, suffering has a cause, 
                          suffering can end, and there is a path to end suffering.
                        </p>
                      </div>
                      <div className="teaching-card bg-gray-50 rounded-xl p-6">
                        <h3 className="text-xl font-semibold text-text mb-3">Eightfold Path</h3>
                        <p className="text-gray-600">
                          The practical guide to liberation: Right View, Right Intention, Right Speech, 
                          Right Action, Right Livelihood, Right Effort, Right Mindfulness, and Right Concentration.
                        </p>
                      </div>
                      <div className="teaching-card bg-gray-50 rounded-xl p-6">
                        <h3 className="text-xl font-semibold text-text mb-3">Middle Way</h3>
                        <p className="text-gray-600">
                          Avoiding extremes of self-indulgence and self-mortification. Finding balance 
                          in all aspects of life through mindful awareness.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* C. Key Concepts */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">Key Concepts</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Dukkha</h3>
                        <p className="text-sm text-gray-500 mb-2">Suffering / Unsatisfactoriness</p>
                        <p className="text-gray-600 text-sm">
                          The fundamental condition of existence: physical pain, mental anguish, and the 
                          unsatisfactory nature of all conditioned phenomena.
                        </p>
                      </div>
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Anicca</h3>
                        <p className="text-sm text-gray-500 mb-2">Impermanence</p>
                        <p className="text-gray-600 text-sm">
                          All phenomena are in constant flux. Understanding impermanence reduces attachment 
                          and suffering.
                        </p>
                      </div>
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Anatta</h3>
                        <p className="text-sm text-gray-500 mb-2">Non-Self</p>
                        <p className="text-gray-600 text-sm">
                          The doctrine that there is no permanent, unchanging self. The "self" is a 
                          collection of changing processes.
                        </p>
                      </div>
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Karma</h3>
                        <p className="text-sm text-gray-500 mb-2">Action and Consequence</p>
                        <p className="text-gray-600 text-sm">
                          The law of cause and effect. Intentional actions create consequences that shape 
                          future experiences.
                        </p>
                      </div>
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Nirvana</h3>
                        <p className="text-sm text-gray-500 mb-2">Liberation</p>
                        <p className="text-gray-600 text-sm">
                          The ultimate goal: freedom from suffering, the end of the cycle of rebirth, 
                          and the realization of ultimate truth.
                        </p>
                      </div>
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Sangha</h3>
                        <p className="text-sm text-gray-500 mb-2">Community</p>
                        <p className="text-gray-600 text-sm">
                          The community of practitioners who support each other on the path to enlightenment.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* D. Historical Context */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">Historical Context</h2>
                    <div className="space-y-6">
                      <div className="timeline-item">
                        <h3 className="text-lg font-semibold text-text mb-2">Life of the Buddha (6th century BCE)</h3>
                        <p className="text-gray-600 text-sm">
                          Siddhartha Gautama's journey from prince to enlightened teacher, including his 
                          renunciation, meditation, and first teachings.
                        </p>
                      </div>
                      <div className="timeline-item">
                        <h3 className="text-lg font-semibold text-text mb-2">Early Buddhist Councils</h3>
                        <p className="text-gray-600 text-sm">
                          Compilation and preservation of Buddhist teachings through oral tradition and 
                          later written texts.
                        </p>
                      </div>
                      <div className="timeline-item">
                        <h3 className="text-lg font-semibold text-text mb-2">Spread and Development</h3>
                        <p className="text-gray-600 text-sm">
                          Buddhism's expansion across Asia, development of different schools (Theravada, 
                          Mahayana, Vajrayana), and adaptation to various cultures.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* E. Practical Application */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">How to Apply Today</h2>
                    <div className="space-y-4 mb-6">
                      <ul className="list-disc list-inside text-gray-600 space-y-2">
                        <li>Practice mindfulness meditation to develop awareness of the present moment</li>
                        <li>Cultivate compassion through loving-kindness practices</li>
                        <li>Apply the Eightfold Path in daily decision-making</li>
                        <li>Develop equanimity in the face of life's ups and downs</li>
                        <li>Practice ethical conduct through the Five Precepts</li>
                      </ul>
                    </div>
                    
                    {/* Try This Box */}
                    <div className="bg-accent-teal/10 border border-accent-teal/20 rounded-xl p-6">
                      <h4 className="text-lg font-semibold text-accent-teal mb-3">Try This: Basic Mindfulness</h4>
                      <p className="text-gray-600 text-sm mb-3">
                        Sit comfortably and focus on your breath. When your mind wanders, gently return 
                        attention to breathing. Start with 5-10 minutes daily.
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
                            <p className="text-sm font-medium text-text">What the Buddha Taught</p>
                            <p className="text-sm text-gray-500">by Walpola Rahula</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-text">The Heart of the Buddha's Teaching</p>
                            <p className="text-sm text-gray-500">by Thich Nhat Hanh</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-text">Dhammapada</p>
                            <p className="text-sm text-gray-500">translated by various scholars</p>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-text mb-4">External Resources</h3>
                        <div className="space-y-2">
                          <a href="#" className="text-sm text-accent-teal hover:underline block">Buddhist Philosophy Overview →</a>
                          <a href="#" className="text-sm text-accent-teal hover:underline block">Meditation Instructions →</a>
                          <a href="#" className="text-sm text-accent-teal hover:underline block">Four Noble Truths →</a>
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
              <Link href="/heterodox/jainism" className="text-accent-teal hover:text-accent-teal/80 font-medium transition-colors duration-200">
                Next: Jainism →
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
