import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';

export default function YogaPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="pt-20">
        <Breadcrumbs 
          items={[
            { name: 'Home', href: '/' },
            { name: 'Orthodox', href: '/philosophies#orthodox' },
            { name: 'Yoga' }
          ]} 
        />
        {/* Hero Section */}
        <section className="py-12 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-text mb-4">
                Yoga
              </h1>
              <p className="text-xl text-gray-600 mb-6">
                योग (Yoga)
              </p>
              <span className="inline-block bg-secondary text-white px-4 py-2 rounded-full text-sm font-medium">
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
                        <p className="text-sm text-text">Patanjali (circa 400 CE)</p>
                      </div>
                      
                      <div>
                        <span className="text-sm font-medium text-gray-500">Focus:</span>
                        <p className="text-sm text-text">Mental discipline and meditation</p>
                      </div>
                      
                      <div>
                        <span className="text-sm font-medium text-gray-500">Key Text:</span>
                        <p className="text-sm text-text">Yoga Sutras</p>
                      </div>
                      
                      <div>
                        <span className="text-sm font-medium text-gray-500">Related:</span>
                        <div className="space-y-1 mt-2">
                          <Link href="/orthodox/samkhya" className="text-sm text-primary hover:underline block">
                            Samkhya →
                          </Link>
                          <Link href="/orthodox/vedanta" className="text-sm text-primary hover:underline block">
                            Vedanta →
                          </Link>
                          <Link href="/devotional/bhakti" className="text-sm text-primary hover:underline block">
                            Bhakti →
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
                    <h2 className="text-3xl font-bold text-text mb-6">What is Yoga?</h2>
                    <div className="space-y-4 text-gray-600">
                      <p>
                        Yoga is one of the six orthodox schools of Indian philosophy, founded by the sage Patanjali. 
                        While modern Western understanding often focuses on physical postures (asanas), classical 
                        Yoga is primarily a system of mental discipline and meditation designed to achieve spiritual 
                        liberation.
                      </p>
                      <p>
                        The word "yoga" comes from the Sanskrit root "yuj," meaning "to yoke" or "to unite." 
                        Yoga philosophy teaches that through disciplined practice, we can unite our individual 
                        consciousness with universal consciousness, achieving a state of perfect peace and freedom.
                      </p>
                      <p>
                        Patanjali's Yoga Sutras provide a systematic approach to this goal through the Eight Limbs 
                        of Yoga, offering a practical roadmap for spiritual development that remains relevant 
                        for modern practitioners.
                      </p>
                    </div>
                  </div>

                  {/* B. Core Teachings */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">Core Teachings</h2>
                    <div className="space-y-4">
                      <div className="teaching-card bg-gray-50 rounded-xl p-6">
                        <h3 className="text-xl font-semibold text-text mb-3">The Eight Limbs of Yoga (Ashtanga)</h3>
                        <p className="text-gray-600">
                          Patanjali outlined eight progressive steps for spiritual development: ethical guidelines (Yamas), 
                          personal observances (Niyamas), physical postures (Asanas), breath control (Pranayama), 
                          sense withdrawal (Pratyahara), concentration (Dharana), meditation (Dhyana), and 
                          absorption (Samadhi).
                        </p>
                      </div>
                      
                      <div className="teaching-card bg-gray-50 rounded-xl p-6">
                        <h3 className="text-xl font-semibold text-text mb-3">The Five Mental Fluctuations</h3>
                        <p className="text-gray-600">
                          Yoga identifies five types of mental activities that disturb inner peace: correct knowledge, 
                          incorrect knowledge, imagination, sleep, and memory. The goal is to still these fluctuations 
                          through disciplined practice, leading to a state of pure awareness.
                        </p>
                      </div>
                      
                      <div className="teaching-card bg-gray-50 rounded-xl p-6">
                        <h3 className="text-xl font-semibold text-text mb-3">The Path to Liberation</h3>
                        <p className="text-gray-600">
                          Yoga teaches that liberation (kaivalya) comes through the realization that our true nature 
                          (purusha) is separate from matter (prakriti). Through meditation and self-discipline, 
                          we can transcend the limitations of the material world and experience our essential freedom.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* C. Key Concepts */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">Key Concepts</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Asana</h3>
                        <p className="text-sm text-gray-500 mb-2">Physical Posture</p>
                        <p className="text-gray-600 text-sm">
                          Steady and comfortable physical positions that prepare the body for meditation and 
                          develop physical strength and flexibility.
                        </p>
                      </div>
                      
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Pranayama</h3>
                        <p className="text-sm text-gray-500 mb-2">Breath Control</p>
                        <p className="text-gray-600 text-sm">
                          Conscious regulation of breathing to calm the mind, increase vital energy, 
                          and prepare for deeper states of meditation.
                        </p>
                      </div>
                      
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Dharana</h3>
                        <p className="text-sm text-gray-500 mb-2">Concentration</p>
                        <p className="text-gray-600 text-sm">
                          The ability to focus the mind on a single point or object, developing 
                          mental discipline and preparing for meditation.
                        </p>
                      </div>
                      
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Dhyana</h3>
                        <p className="text-sm text-gray-500 mb-2">Meditation</p>
                        <p className="text-gray-600 text-sm">
                          Sustained concentration that leads to a state of deep absorption, 
                          where the meditator and the object of meditation become one.
                        </p>
                      </div>
                      
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Samadhi</h3>
                        <p className="text-sm text-gray-500 mb-2">Absorption</p>
                        <p className="text-gray-600 text-sm">
                          The ultimate state of yoga where individual consciousness merges with 
                          universal consciousness, achieving complete liberation and peace.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* D. Historical Context */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">Historical Context</h2>
                    <div className="space-y-6">
                      <div className="timeline-item">
                        <h3 className="text-lg font-semibold text-text mb-2">Pre-Classical Period (3000-500 BCE)</h3>
                        <p className="text-gray-600 text-sm">
                          Early references to yoga practices in the Vedas and Upanishads, 
                          focusing on meditation and spiritual discipline.
                        </p>
                      </div>
                      
                      <div className="timeline-item">
                        <h3 className="text-lg font-semibold text-text mb-2">Classical Period (500 BCE - 500 CE)</h3>
                        <p className="text-gray-600 text-sm">
                          Patanjali compiles the Yoga Sutras, systematizing yoga philosophy 
                          and establishing the Eight Limbs framework.
                        </p>
                      </div>
                      
                      <div className="timeline-item">
                        <h3 className="text-lg font-semibold text-text mb-2">Post-Classical Period (500-1500 CE)</h3>
                        <p className="text-gray-600 text-sm">
                          Development of Hatha Yoga traditions, emphasizing physical practices 
                          and the integration of body and mind.
                        </p>
                      </div>
                      
                      <div className="timeline-item">
                        <h3 className="text-lg font-semibold text-text mb-2">Modern Period (1500 CE - Present)</h3>
                        <p className="text-gray-600 text-sm">
                          Global spread of yoga practices, with emphasis on physical postures 
                          and integration with modern wellness approaches.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* E. Practical Application */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">How to Apply Today</h2>
                    <div className="space-y-4 mb-6">
                      <p className="text-gray-600">
                        Yoga philosophy offers practical tools for modern life, helping us develop mental clarity, 
                        emotional balance, and spiritual awareness. The Eight Limbs provide a comprehensive framework 
                        for personal development that goes far beyond physical exercise.
                      </p>
                      <ul className="list-disc list-inside text-gray-600 space-y-2">
                        <li>Practice ethical living through the Yamas and Niyamas</li>
                        <li>Develop physical health and mental focus through Asana and Pranayama</li>
                        <li>Cultivate concentration and meditation skills for stress reduction</li>
                        <li>Apply mindfulness principles to daily activities and relationships</li>
                        <li>Seek deeper meaning and purpose through spiritual practice</li>
                      </ul>
                    </div>
                    
                    <div className="bg-primary/10 border border-primary/20 rounded-xl p-6">
                      <h3 className="text-lg font-semibold text-text mb-3">Try This: Basic Meditation Practice</h3>
                      <p className="text-gray-600 text-sm mb-3">
                        Start with 5-10 minutes daily. Sit comfortably, close your eyes, and focus on your breath. 
                        When your mind wanders, gently return attention to breathing. This simple practice develops 
                        concentration and inner peace.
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
                            <p className="text-sm font-medium text-text">The Yoga Sutras of Patanjali</p>
                            <p className="text-sm text-gray-500">by Patanjali (translated by various scholars)</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-text">Light on Yoga</p>
                            <p className="text-sm text-gray-500">by B.K.S. Iyengar</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-text">The Heart of Yoga</p>
                            <p className="text-sm text-gray-500">by T.K.V. Desikachar</p>
                          </div>
                        </div>
                      </div>
                      
                      <div>
                        <h3 className="text-lg font-semibold text-text mb-4">External Resources</h3>
                        <div className="space-y-2">
                          <a href="#" className="text-sm text-primary hover:underline block">
                            Yoga Journal →
                          </a>
                          <a href="#" className="text-sm text-primary hover:underline block">
                            International Association of Yoga Therapists →
                          </a>
                          <a href="#" className="text-sm text-primary hover:underline block">
                            Yoga Alliance →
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
