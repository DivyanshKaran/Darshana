import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function VedantaPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="pt-20">
        {/* Header */}
        <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-text mb-6">
                Vedanta
              </h1>
              <p className="text-xl text-gray-600 mb-4">
                The philosophical foundation of Hinduism
              </p>
              <span className="inline-block bg-accent-gold text-white px-4 py-2 rounded-full text-sm font-medium">
                Orthodox School
              </span>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="prose prose-lg max-w-none">
              <h2 className="text-2xl font-bold text-text mb-6">Overview</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Vedanta, meaning "end of the Vedas," is one of the most influential schools of 
                Indian philosophy. It represents the philosophical culmination of the Vedic tradition 
                and forms the foundation of modern Hinduism.
              </p>
              
              <h2 className="text-2xl font-bold text-text mb-6">Key Concepts</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-text mb-3">Brahman</h3>
                  <p className="text-gray-600 text-sm">
                    The ultimate reality, the ground of all existence, which is infinite, 
                    eternal, and beyond all attributes.
                  </p>
                </div>
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-text mb-3">Atman</h3>
                  <p className="text-gray-600 text-sm">
                    The true self, the innermost essence of every being, which is identical 
                    with Brahman.
                  </p>
                </div>
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-text mb-3">Maya</h3>
                  <p className="text-gray-600 text-sm">
                    The cosmic illusion that makes the one reality appear as many, 
                    creating the world of multiplicity.
                  </p>
                </div>
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-text mb-3">Moksha</h3>
                  <p className="text-gray-600 text-sm">
                    Liberation from the cycle of birth and death, achieved through 
                    the realization of one's true nature.
                  </p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-text mb-6">Major Subschools</h2>
              <div className="space-y-4 mb-8">
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="text-lg font-semibold text-text">Advaita Vedanta</h3>
                  <p className="text-gray-600 text-sm">
                    Non-dualistic school founded by Adi Shankara, emphasizing the identity 
                    of Atman and Brahman.
                  </p>
                </div>
                <div className="border-l-4 border-secondary pl-4">
                  <h3 className="text-lg font-semibold text-text">Vishishtadvaita</h3>
                  <p className="text-gray-600 text-sm">
                    Qualified non-dualism by Ramanuja, maintaining distinction between 
                    the individual soul and Brahman.
                  </p>
                </div>
                <div className="border-l-4 border-accent-teal pl-4">
                  <h3 className="text-lg font-semibold text-text">Dvaita Vedanta</h3>
                  <p className="text-gray-600 text-sm">
                    Dualistic school by Madhva, emphasizing the eternal distinction 
                    between the soul and God.
                  </p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-text mb-6">Why Study Vedanta?</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Vedanta offers profound insights into the nature of consciousness, reality, 
                and the human condition. It provides a comprehensive framework for understanding 
                the relationship between the individual and the universal, the finite and the infinite.
              </p>
              <p className="text-gray-600 leading-relaxed">
                The teachings of Vedanta continue to influence modern philosophy, psychology, 
                and spirituality, making it essential for anyone interested in understanding 
                the philosophical foundations of Indian thought.
              </p>
            </div>
          </div>
        </section>

        {/* Navigation */}
        <section className="py-8 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center">
              <Link 
                href="/philosophies" 
                className="text-primary hover:text-primary/80 font-medium transition-colors duration-200"
              >
                ← Back to All Philosophies
              </Link>
              <Link 
                href="/orthodox/yoga" 
                className="text-primary hover:text-primary/80 font-medium transition-colors duration-200"
              >
                Next: Yoga →
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
