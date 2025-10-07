import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CategoryCard } from '@/components/CategoryCard';
import { PhilosophyCard } from '@/components/PhilosophyCard';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="pt-20 pb-16 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold text-text mb-6">
                Explore Indian Philosophy
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                Your beginner-friendly guide to ancient wisdom
              </p>
              <div className="flex justify-center mb-12">
                <div className="text-8xl opacity-20">🕉️</div>
              </div>
              <Link 
                href="/philosophies"
                className="inline-block bg-primary text-white px-8 py-3 rounded-xl font-semibold hover-scale transition-all duration-200 focus-ring"
              >
                Start Learning
              </Link>
            </div>
          </div>
        </section>

        {/* Quick Introduction */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold text-text mb-6">What is Darshana?</h2>
                <p className="text-lg text-gray-700 leading-relaxed mb-4">
                  Darshana means "vision" or "way of seeing" in Sanskrit. It refers to the six orthodox schools of Hindu philosophy that provide different perspectives on reality, consciousness, and the path to liberation.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  These ancient systems of thought offer profound insights into the nature of existence, the mind, and our place in the universe.
                </p>
              </div>
              <div>
                <h2 className="text-3xl font-bold text-text mb-6">Why Study Indian Philosophy?</h2>
                <p className="text-lg text-gray-700 leading-relaxed mb-4">
                  Indian philosophy offers timeless wisdom that can help you understand yourself better, find inner peace, and navigate life's challenges with greater clarity and purpose.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Whether you're interested in meditation, logic, ethics, or metaphysics, these traditions provide practical tools for personal growth and spiritual development.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Three Main Categories */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-text mb-4">Explore by Category</h2>
              <p className="text-lg text-gray-600">Choose your path based on your interests</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <CategoryCard
                title="Orthodox Schools"
                description="The six classical systems that accept the authority of the Vedas. These include Samkhya, Yoga, Nyaya, Vaisheshika, Mimamsa, and Vedanta."
                count={6}
                icon="📚"
                href="/philosophies#orthodox"
                color="secondary"
              />
              <CategoryCard
                title="Heterodox Schools"
                description="Philosophical traditions that don't accept Vedic authority. These include Buddhism, Jainism, Charvaka, and Ajivika."
                count={4}
                icon="🌿"
                href="/philosophies#heterodox"
                color="accent-teal"
              />
              <CategoryCard
                title="Devotional Movements"
                description="Paths focused on devotion and personal relationship with the divine. These include Bhakti, Tantra, and Kashmir Shaivism."
                count={3}
                icon="💝"
                href="/philosophies#devotional"
                color="primary"
              />
            </div>
          </div>
        </section>

        {/* New to Indian Philosophy Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-text mb-4">New to Indian Philosophy? Start Here</h2>
              <p className="text-lg text-gray-600">These three philosophies are perfect for beginners</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 hover-lift transition-all duration-200">
                <div className="text-4xl mb-4">🧘</div>
                <h3 className="text-xl font-semibold text-text mb-2">Yoga</h3>
                <p className="text-gray-600 mb-4">Practical path of mental discipline and meditation. Perfect for those interested in mindfulness and inner peace.</p>
                <Link href="/orthodox/yoga" className="text-primary font-medium hover:underline">
                  Learn More →
                </Link>
              </div>
              <div className="bg-gradient-to-br from-teal-50 to-teal-100 rounded-xl p-6 hover-lift transition-all duration-200">
                <div className="text-4xl mb-4">☸️</div>
                <h3 className="text-xl font-semibold text-text mb-2">Buddhism</h3>
                <p className="text-gray-600 mb-4">The Middle Way to end suffering. Clear, logical teachings that are accessible to modern minds.</p>
                <Link href="/heterodox/buddhism" className="text-primary font-medium hover:underline">
                  Learn More →
                </Link>
              </div>
              <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-xl p-6 hover-lift transition-all duration-200">
                <div className="text-4xl mb-4">🕉️</div>
                <h3 className="text-xl font-semibold text-text mb-2">Vedanta</h3>
                <p className="text-gray-600 mb-4">The philosophy of non-duality. Profound yet approachable teachings about the nature of reality and consciousness.</p>
                <Link href="/orthodox/vedanta" className="text-primary font-medium hover:underline">
                  Learn More →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Philosophy Section */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-text mb-4">Featured Philosophies</h2>
              <p className="text-lg text-gray-600">Discover these fascinating traditions</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <PhilosophyCard
                name="Samkhya"
                description="The oldest systematic philosophy, exploring the dualism of consciousness (Purusha) and matter (Prakriti)."
                href="/orthodox/samkhya"
                category="Orthodox"
              />
              <PhilosophyCard
                name="Bhakti Movement"
                description="The path of loving devotion, emphasizing personal relationship with the divine through emotion and service."
                href="/devotional/bhakti"
                category="Devotional"
              />
              <PhilosophyCard
                name="Nyaya"
                description="The school of logic and reasoning, providing systematic methods for acquiring valid knowledge."
                href="/orthodox/nyaya"
                category="Orthodox"
              />
            </div>
          </div>
        </section>

        {/* Simple Timeline */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-text mb-4">Timeline of Indian Philosophy</h2>
              <p className="text-lg text-gray-600">Major periods in the development of philosophical thought</p>
            </div>
            <div className="max-w-4xl mx-auto">
              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent-gold"></div>
                
                {/* Timeline items */}
                <div className="space-y-12">
                  <div className="relative flex items-start">
                    <div className="flex-shrink-0 w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white font-bold text-sm z-10">
                      V
                    </div>
                    <div className="ml-8 flex-1">
                      <div className="bg-gray-50 rounded-xl p-6 hover-lift transition-all duration-200">
                        <h3 className="text-xl font-semibold text-text mb-2">Vedic Period (1500-500 BCE)</h3>
                        <p className="text-gray-600 mb-3">Foundational texts and early philosophical concepts</p>
                        <div className="flex flex-wrap gap-2">
                          <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">Vedas</span>
                          <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">Upanishads</span>
                          <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">Early Concepts</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="relative flex items-start">
                    <div className="flex-shrink-0 w-16 h-16 bg-secondary rounded-full flex items-center justify-center text-white font-bold text-sm z-10">
                      C
                    </div>
                    <div className="ml-8 flex-1">
                      <div className="bg-gray-50 rounded-xl p-6 hover-lift transition-all duration-200">
                        <h3 className="text-xl font-semibold text-text mb-2">Classical Period (500 BCE-500 CE)</h3>
                        <p className="text-gray-600 mb-3">Systematic development of the six orthodox schools</p>
                        <div className="flex flex-wrap gap-2">
                          <span className="text-xs bg-secondary/10 text-secondary px-2 py-1 rounded-full">Samkhya</span>
                          <span className="text-xs bg-secondary/10 text-secondary px-2 py-1 rounded-full">Yoga</span>
                          <span className="text-xs bg-secondary/10 text-secondary px-2 py-1 rounded-full">Nyaya</span>
                          <span className="text-xs bg-secondary/10 text-secondary px-2 py-1 rounded-full">Vedanta</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="relative flex items-start">
                    <div className="flex-shrink-0 w-16 h-16 bg-accent-teal rounded-full flex items-center justify-center text-white font-bold text-sm z-10">
                      M
                    </div>
                    <div className="ml-8 flex-1">
                      <div className="bg-gray-50 rounded-xl p-6 hover-lift transition-all duration-200">
                        <h3 className="text-xl font-semibold text-text mb-2">Medieval Period (500-1500 CE)</h3>
                        <p className="text-gray-600 mb-3">Advancement of Vedanta and emergence of devotional movements</p>
                        <div className="flex flex-wrap gap-2">
                          <span className="text-xs bg-accent-teal/10 text-accent-teal px-2 py-1 rounded-full">Advaita</span>
                          <span className="text-xs bg-accent-teal/10 text-accent-teal px-2 py-1 rounded-full">Bhakti</span>
                          <span className="text-xs bg-accent-teal/10 text-accent-teal px-2 py-1 rounded-full">Tantra</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="relative flex items-start">
                    <div className="flex-shrink-0 w-16 h-16 bg-accent-gold rounded-full flex items-center justify-center text-white font-bold text-sm z-10">
                      N
                    </div>
                    <div className="ml-8 flex-1">
                      <div className="bg-gray-50 rounded-xl p-6 hover-lift transition-all duration-200">
                        <h3 className="text-xl font-semibold text-text mb-2">Modern Period (1500 CE-present)</h3>
                        <p className="text-gray-600 mb-3">Global spread and contemporary interpretations</p>
                        <div className="flex flex-wrap gap-2">
                          <span className="text-xs bg-accent-gold/10 text-accent-gold px-2 py-1 rounded-full">Global Yoga</span>
                          <span className="text-xs bg-accent-gold/10 text-accent-gold px-2 py-1 rounded-full">Modern Teachers</span>
                          <span className="text-xs bg-accent-gold/10 text-accent-gold px-2 py-1 rounded-full">Contemporary</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}