import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function VaisheshikaPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-12 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-text mb-4">
                Vaisheshika
              </h1>
              <p className="text-xl text-gray-600 mb-6">
                वैशेषिक (Vaiśeṣika)
              </p>
              <span className="inline-block bg-green-600 text-white px-4 py-2 rounded-full text-sm font-medium">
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
                        <p className="text-sm text-text">Sage Kanada (ancient)</p>
                      </div>
                      
                      <div>
                        <span className="text-sm font-medium text-gray-500">Focus:</span>
                        <p className="text-sm text-text">Atomism and categories of reality</p>
                      </div>
                      
                      <div>
                        <span className="text-sm font-medium text-gray-500">Key Text:</span>
                        <p className="text-sm text-text">Vaisheshika Sutras</p>
                      </div>
                      
                      <div>
                        <span className="text-sm font-medium text-gray-500">Related:</span>
                        <div className="space-y-1 mt-2">
                          <Link href="/orthodox/nyaya" className="text-sm text-green-600 hover:underline block">
                            Nyaya →
                          </Link>
                          <Link href="/orthodox/samkhya" className="text-sm text-green-600 hover:underline block">
                            Samkhya →
                          </Link>
                          <Link href="/orthodox/mimamsa" className="text-sm text-green-600 hover:underline block">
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
                    <h2 className="text-3xl font-bold text-text mb-6">What is Vaisheshika?</h2>
                    <div className="space-y-4 text-gray-600">
                      <p>
                        Vaisheshika is the school of Indian philosophy that focuses on atomism and the systematic 
                        categorization of reality. Founded by Sage Kanada, it provides a detailed analysis of the 
                        physical world through the lens of atomic theory and categorical classification.
                      </p>
                      <p>
                        The word "Vaisheshika" comes from "vishesha," meaning "particularity" or "distinction," 
                        reflecting the school's emphasis on understanding the specific characteristics and 
                        differences that make each entity unique. Vaisheshika teaches that the universe is 
                        composed of eternal, indestructible atoms that combine to form all material objects.
                      </p>
                      <p>
                        This philosophy offers a scientific approach to understanding physical reality, 
                        providing insights into the nature of matter, space, time, and causation that remain 
                        relevant for modern physics and systematic thinking about the material world.
                      </p>
                    </div>
                  </div>

                  {/* B. Core Teachings */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">Core Teachings</h2>
                    <div className="space-y-4">
                      <div className="teaching-card bg-gray-50 rounded-xl p-6">
                        <h3 className="text-xl font-semibold text-text mb-3">Atomic Theory</h3>
                        <p className="text-gray-600">
                          The universe is composed of eternal, indestructible atoms (paramanu) that combine 
                          to form all material objects. These atoms are the smallest units of matter and 
                          exist in four types corresponding to the four elements: earth, water, fire, and air.
                        </p>
                      </div>
                      
                      <div className="teaching-card bg-gray-50 rounded-xl p-6">
                        <h3 className="text-xl font-semibold text-text mb-3">Six Categories of Reality</h3>
                        <p className="text-gray-600">
                          Vaisheshika categorizes all existence into six fundamental categories: substance (dravya), 
                          quality (guna), action (karma), universal (samanya), particularity (vishesha), and 
                          inherence (samavaya). This systematic classification helps understand the structure of reality.
                        </p>
                      </div>
                      
                      <div className="teaching-card bg-gray-50 rounded-xl p-6">
                        <h3 className="text-xl font-semibold text-text mb-3">Liberation Through Knowledge</h3>
                        <p className="text-gray-600">
                          Liberation (moksha) is achieved through correct knowledge of the true nature of reality, 
                          particularly understanding the distinction between the self and matter. This knowledge 
                          eliminates ignorance and leads to freedom from suffering and rebirth.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* C. Key Concepts */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">Key Concepts</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Paramanu</h3>
                        <p className="text-sm text-gray-500 mb-2">Atoms</p>
                        <p className="text-gray-600 text-sm">
                          The smallest, indivisible units of matter that are eternal and indestructible. 
                          They combine to form all material objects and exist in four types.
                        </p>
                      </div>
                      
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Dravya</h3>
                        <p className="text-sm text-gray-500 mb-2">Substance</p>
                        <p className="text-gray-600 text-sm">
                          The substratum in which qualities and actions inhere. Nine types of substances 
                          include the five elements, space, time, direction, and self.
                        </p>
                      </div>
                      
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Guna</h3>
                        <p className="text-sm text-gray-500 mb-2">Quality</p>
                        <p className="text-gray-600 text-sm">
                          Properties that exist in substances, such as color, taste, smell, touch, 
                          number, size, and consciousness. Qualities cannot exist independently.
                        </p>
                      </div>
                      
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Karma</h3>
                        <p className="text-sm text-gray-500 mb-2">Action</p>
                        <p className="text-gray-600 text-sm">
                          Motion or activity that exists in substances. Actions are temporary and 
                          cause changes in the position or state of objects.
                        </p>
                      </div>
                      
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Samavaya</h3>
                        <p className="text-sm text-gray-500 mb-2">Inherence</p>
                        <p className="text-gray-600 text-sm">
                          The permanent relationship between substances and their qualities, 
                          or between wholes and their parts. It is an eternal, inseparable connection.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* D. Historical Context */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">Historical Context</h2>
                    <div className="space-y-6">
                      <div className="timeline-item">
                        <h3 className="text-lg font-semibold text-text mb-2">Ancient Origins (600 BCE)</h3>
                        <p className="text-gray-600 text-sm">
                          Sage Kanada compiles the Vaisheshika Sutras, establishing the foundational 
                          principles of atomic theory and categorical analysis.
                        </p>
                      </div>
                      
                      <div className="timeline-item">
                        <h3 className="text-lg font-semibold text-text mb-2">Classical Period (200-600 CE)</h3>
                        <p className="text-gray-600 text-sm">
                          Commentators like Prashastapada develop and systematize Vaisheshika philosophy, 
                          creating detailed analyses of atomic theory and categories.
                        </p>
                      </div>
                      
                      <div className="timeline-item">
                        <h3 className="text-lg font-semibold text-text mb-2">Integration with Nyaya (600-1000 CE)</h3>
                        <p className="text-gray-600 text-sm">
                          Vaisheshika merges with Nyaya philosophy, combining atomic theory with 
                          logical reasoning to create a comprehensive philosophical system.
                        </p>
                      </div>
                      
                      <div className="timeline-item">
                        <h3 className="text-lg font-semibold text-text mb-2">Modern Relevance (1000 CE - Present)</h3>
                        <p className="text-gray-600 text-sm">
                          Vaisheshika atomic theory influences modern physics and provides insights 
                          into systematic thinking about the material world and scientific methodology.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* E. Practical Application */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">How to Apply Today</h2>
                    <div className="space-y-4 mb-6">
                      <p className="text-gray-600">
                        Vaisheshika philosophy provides practical tools for systematic analysis, scientific thinking, 
                        and understanding the material world that are valuable for modern scientific inquiry and 
                        systematic problem-solving.
                      </p>
                      <ul className="list-disc list-inside text-gray-600 space-y-2">
                        <li>Develop systematic approaches to analyzing complex phenomena</li>
                        <li>Practice categorical thinking to organize information effectively</li>
                        <li>Understand the relationship between parts and wholes in systems</li>
                        <li>Apply atomic thinking to break down complex problems</li>
                        <li>Use scientific methodology for investigating material reality</li>
                      </ul>
                    </div>
                    
                    <div className="bg-green-100 border border-green-200 rounded-xl p-6">
                      <h3 className="text-lg font-semibold text-text mb-3">Try This: Systematic Analysis</h3>
                      <p className="text-gray-600 text-sm mb-3">
                        When studying any complex system or problem, break it down into its fundamental components 
                        (like atoms), identify the relationships between parts (like inherence), and categorize 
                        different aspects systematically. This Vaisheshika approach helps understand complex realities.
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
                            <p className="text-sm font-medium text-text">Vaisheshika Sutras</p>
                            <p className="text-sm text-gray-500">by Kanada (translated by various scholars)</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-text">Indian Atomism</p>
                            <p className="text-sm text-gray-500">by Debiprasad Chattopadhyaya</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-text">The Vaisheshika Philosophy</p>
                            <p className="text-sm text-gray-500">by Arthur Berriedale Keith</p>
                          </div>
                        </div>
                      </div>
                      
                      <div>
                        <h3 className="text-lg font-semibold text-text mb-4">External Resources</h3>
                        <div className="space-y-2">
                          <a href="#" className="text-sm text-green-600 hover:underline block">
                            Stanford Encyclopedia of Philosophy →
                          </a>
                          <a href="#" className="text-sm text-green-600 hover:underline block">
                            Internet Encyclopedia of Philosophy →
                          </a>
                          <a href="#" className="text-sm text-green-600 hover:underline block">
                            History of Science Resources →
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
                href="/orthodox/nyaya" 
                className="text-green-600 hover:text-green-800 font-medium transition-colors duration-200"
              >
                ← Previous Philosophy
              </Link>
              
              <Link 
                href="/philosophies" 
                className="text-green-600 hover:text-green-800 font-medium transition-colors duration-200"
              >
                Back to All Philosophies
              </Link>
              
              <Link 
                href="/orthodox/mimamsa" 
                className="text-green-600 hover:text-green-800 font-medium transition-colors duration-200"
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
