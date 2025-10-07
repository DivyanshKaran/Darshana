import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function NyayaPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-12 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-text mb-4">
                Nyaya
              </h1>
              <p className="text-xl text-gray-600 mb-6">
                न्याय (Nyāya)
              </p>
              <span className="inline-block bg-accent-teal text-white px-4 py-2 rounded-full text-sm font-medium">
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
                        <p className="text-sm text-text">Sage Gautama (not Buddha)</p>
                      </div>
                      
                      <div>
                        <span className="text-sm font-medium text-gray-500">Focus:</span>
                        <p className="text-sm text-text">Logic, reasoning, and epistemology</p>
                      </div>
                      
                      <div>
                        <span className="text-sm font-medium text-gray-500">Key Text:</span>
                        <p className="text-sm text-text">Nyaya Sutras</p>
                      </div>
                      
                      <div>
                        <span className="text-sm font-medium text-gray-500">Related:</span>
                        <div className="space-y-1 mt-2">
                          <Link href="/orthodox/vaisheshika" className="text-sm text-accent-teal hover:underline block">
                            Vaisheshika →
                          </Link>
                          <Link href="/orthodox/samkhya" className="text-sm text-accent-teal hover:underline block">
                            Samkhya →
                          </Link>
                          <Link href="/orthodox/mimamsa" className="text-sm text-accent-teal hover:underline block">
                            Mimamsa →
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
                    <h2 className="text-3xl font-bold text-text mb-6">What is Nyaya?</h2>
                    <div className="space-y-4 text-gray-600">
                      <p>
                        Nyaya is the school of Indian philosophy that focuses on logic, reasoning, and epistemology. 
                        Founded by Sage Gautama (not to be confused with the Buddha), Nyaya provides a systematic 
                        method for acquiring valid knowledge through proper reasoning and logical analysis.
                      </p>
                      <p>
                        The word "Nyaya" means "method" or "rule," reflecting the school's emphasis on systematic 
                        reasoning and logical procedures. Nyaya philosophy teaches that valid knowledge can be 
                        obtained through four reliable means (pramanas) and that logical reasoning is essential 
                        for understanding reality and achieving liberation.
                      </p>
                      <p>
                        This school has significantly influenced Indian philosophical thought and continues to be 
                        relevant for developing critical thinking skills, logical argumentation, and systematic 
                        approaches to problem-solving in both philosophical and practical contexts.
                      </p>
                    </div>
                  </div>

                  {/* B. Core Teachings */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">Core Teachings</h2>
                    <div className="space-y-4">
                      <div className="teaching-card bg-gray-50 rounded-xl p-6">
                        <h3 className="text-xl font-semibold text-text mb-3">The Four Pramanas</h3>
                        <p className="text-gray-600">
                          Nyaya recognizes four valid means of knowledge: perception (pratyaksha), inference (anumana), 
                          comparison (upamana), and testimony (shabda). Each pramana has specific conditions for validity, 
                          and together they provide a comprehensive framework for acquiring reliable knowledge.
                        </p>
                      </div>
                      
                      <div className="teaching-card bg-gray-50 rounded-xl p-6">
                        <h3 className="text-xl font-semibold text-text mb-3">Logical Reasoning</h3>
                        <p className="text-gray-600">
                          Nyaya develops a sophisticated system of logical reasoning with five-member syllogisms 
                          that include proposition, reason, example, application, and conclusion. This systematic 
                          approach ensures sound logical arguments and helps identify fallacious reasoning.
                        </p>
                      </div>
                      
                      <div className="teaching-card bg-gray-50 rounded-xl p-6">
                        <h3 className="text-xl font-semibold text-text mb-3">Liberation Through Knowledge</h3>
                        <p className="text-gray-600">
                          Nyaya teaches that liberation (moksha) comes through correct knowledge of reality, 
                          particularly understanding the distinction between the self (atman) and the body. 
                          This knowledge eliminates ignorance and leads to freedom from suffering.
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
                          Direct knowledge gained through the senses. Valid perception must be clear, 
                          distinct, and free from defects in the sense organs or conditions.
                        </p>
                      </div>
                      
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Anumana</h3>
                        <p className="text-sm text-gray-500 mb-2">Inference</p>
                        <p className="text-gray-600 text-sm">
                          Knowledge gained through logical reasoning from observed facts. Requires 
                          a valid reason (hetu) that is present in the subject and invariably 
                          connected to the conclusion.
                        </p>
                      </div>
                      
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Upamana</h3>
                        <p className="text-sm text-gray-500 mb-2">Comparison</p>
                        <p className="text-gray-600 text-sm">
                          Knowledge gained through analogy or comparison. When we learn about 
                          something unknown by comparing it to something known through similarity.
                        </p>
                      </div>
                      
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Shabda</h3>
                        <p className="text-sm text-gray-500 mb-2">Testimony</p>
                        <p className="text-gray-600 text-sm">
                          Knowledge gained through reliable testimony from trustworthy sources, 
                          such as experts or authoritative texts. Requires the speaker to be 
                          competent and truthful.
                        </p>
                      </div>
                      
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Hetvabhasa</h3>
                        <p className="text-sm text-gray-500 mb-2">Logical Fallacies</p>
                        <p className="text-gray-600 text-sm">
                          Invalid reasons or logical fallacies that lead to incorrect conclusions. 
                          Nyaya identifies various types of fallacious reasoning to avoid errors.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* D. Historical Context */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">Historical Context</h2>
                    <div className="space-y-6">
                      <div className="timeline-item">
                        <h3 className="text-lg font-semibold text-text mb-2">Ancient Origins (500 BCE)</h3>
                        <p className="text-gray-600 text-sm">
                          Sage Gautama compiles the Nyaya Sutras, establishing the foundational 
                          principles of logical reasoning and epistemology.
                        </p>
                      </div>
                      
                      <div className="timeline-item">
                        <h3 className="text-lg font-semibold text-text mb-2">Classical Period (200-600 CE)</h3>
                        <p className="text-gray-600 text-sm">
                          Commentators like Vatsyayana develop and systematize Nyaya philosophy, 
                          creating detailed logical frameworks and argumentation methods.
                        </p>
                      </div>
                      
                      <div className="timeline-item">
                        <h3 className="text-lg font-semibold text-text mb-2">Navya-Nyaya Period (1000-1500 CE)</h3>
                        <p className="text-gray-600 text-sm">
                          Gangesha Upadhyaya creates "New Logic" (Navya-Nyaya), refining logical 
                          analysis and developing sophisticated techniques for philosophical debate.
                        </p>
                      </div>
                      
                      <div className="timeline-item">
                        <h3 className="text-lg font-semibold text-text mb-2">Modern Influence (1500 CE - Present)</h3>
                        <p className="text-gray-600 text-sm">
                          Nyaya logic influences modern Indian philosophy, Western logic, and 
                          provides tools for critical thinking and systematic analysis.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* E. Practical Application */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">How to Apply Today</h2>
                    <div className="space-y-4 mb-6">
                      <p className="text-gray-600">
                        Nyaya philosophy provides practical tools for critical thinking, logical reasoning, 
                        and systematic analysis that are essential for navigating complex information and 
                        making sound decisions in modern life.
                      </p>
                      <ul className="list-disc list-inside text-gray-600 space-y-2">
                        <li>Develop critical thinking skills through systematic reasoning</li>
                        <li>Learn to identify logical fallacies and invalid arguments</li>
                        <li>Practice evaluating sources and testimony for reliability</li>
                        <li>Use inference to draw valid conclusions from evidence</li>
                        <li>Apply systematic analysis to complex problems and decisions</li>
                      </ul>
                    </div>
                    
                    <div className="bg-teal-100 border border-teal-200 rounded-xl p-6">
                      <h3 className="text-lg font-semibold text-text mb-3">Try This: Logical Analysis</h3>
                      <p className="text-gray-600 text-sm mb-3">
                        When evaluating any claim or argument, ask: What evidence supports this? Is the reasoning 
                        sound? Are there any logical fallacies? What are the assumptions? This systematic approach 
                        helps develop critical thinking skills based on Nyaya principles.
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
                            <p className="text-sm font-medium text-text">Nyaya Sutras</p>
                            <p className="text-sm text-gray-500">by Gautama (translated by various scholars)</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-text">Indian Logic</p>
                            <p className="text-sm text-gray-500">by Bimal Krishna Matilal</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-text">The Navya-Nyaya Doctrine</p>
                            <p className="text-sm text-gray-500">by Daniel H.H. Ingalls</p>
                          </div>
                        </div>
                      </div>
                      
                      <div>
                        <h3 className="text-lg font-semibold text-text mb-4">External Resources</h3>
                        <div className="space-y-2">
                          <a href="#" className="text-sm text-accent-teal hover:underline block">
                            Stanford Encyclopedia of Philosophy →
                          </a>
                          <a href="#" className="text-sm text-accent-teal hover:underline block">
                            Internet Encyclopedia of Philosophy →
                          </a>
                          <a href="#" className="text-sm text-accent-teal hover:underline block">
                            Critical Thinking Resources →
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
                href="/orthodox/samkhya" 
                className="text-accent-teal hover:text-accent-teal/80 font-medium transition-colors duration-200"
              >
                ← Previous Philosophy
              </Link>
              
              <Link 
                href="/philosophies" 
                className="text-accent-teal hover:text-accent-teal/80 font-medium transition-colors duration-200"
              >
                Back to All Philosophies
              </Link>
              
              <Link 
                href="/orthodox/vaisheshika" 
                className="text-accent-teal hover:text-accent-teal/80 font-medium transition-colors duration-200"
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
