import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function BhaktiPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-12 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-text mb-4">
                Bhakti Movement
              </h1>
              <p className="text-xl text-gray-600 mb-6">
                भक्ति (Bhakti)
              </p>
              <span className="inline-block bg-pink-500 text-white px-4 py-2 rounded-full text-sm font-medium">
                Devotional Movement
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
                        <span className="text-sm font-medium text-gray-500">Period:</span>
                        <p className="text-sm text-text">7th-17th century CE (continues today)</p>
                      </div>
                      
                      <div>
                        <span className="text-sm font-medium text-gray-500">Focus:</span>
                        <p className="text-sm text-text">Loving devotion to personal deity</p>
                      </div>
                      
                      <div>
                        <span className="text-sm font-medium text-gray-500">Key Text:</span>
                        <p className="text-sm text-text">Bhagavata Purana, Gita Govinda</p>
                      </div>
                      
                      <div>
                        <span className="text-sm font-medium text-gray-500">Related:</span>
                        <div className="space-y-1 mt-2">
                          <Link href="/devotional/tantra" className="text-sm text-pink-500 hover:underline block">
                            Tantra →
                          </Link>
                          <Link href="/devotional/kashmir-shaivism" className="text-sm text-pink-500 hover:underline block">
                            Kashmir Shaivism →
                          </Link>
                          <Link href="/orthodox/vedanta" className="text-sm text-pink-500 hover:underline block">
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
                    <h2 className="text-3xl font-bold text-text mb-6">What is the Bhakti Movement?</h2>
                    <div className="space-y-4 text-gray-600">
                      <p>
                        The Bhakti Movement represents one of the most significant spiritual revolutions in Indian history, 
                        emphasizing loving devotion to a personal deity as the primary path to spiritual realization. 
                        Emerging in medieval India, it democratized spirituality by making divine connection accessible 
                        to all people, regardless of caste, gender, or social status.
                      </p>
                      <p>
                        The word "bhakti" means "devotion" or "love," reflecting the movement's emphasis on emotional 
                        connection with the divine. Unlike traditional ritual-based approaches, bhakti focuses on 
                        the heart's relationship with God, using music, poetry, and personal expression as vehicles 
                        for spiritual transformation.
                      </p>
                      <p>
                        This movement continues to influence millions of people today, offering a path of love, 
                        devotion, and personal relationship with the divine that transcends religious boundaries 
                        and speaks to the universal human longing for connection with something greater than ourselves.
                      </p>
                    </div>
                  </div>

                  {/* B. Core Teachings */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">Core Teachings</h2>
                    <div className="space-y-4">
                      <div className="teaching-card bg-gray-50 rounded-xl p-6">
                        <h3 className="text-xl font-semibold text-text mb-3">Devotion Transcends Ritual and Caste</h3>
                        <p className="text-gray-600">
                          Bhakti teaches that sincere devotion is more powerful than elaborate rituals or social status. 
                          A humble devotee's love for God is considered superior to the most sophisticated religious 
                          practices performed without genuine feeling. This democratized spirituality, making it accessible to all.
                        </p>
                      </div>
                      
                      <div className="teaching-card bg-gray-50 rounded-xl p-6">
                        <h3 className="text-xl font-semibold text-text mb-3">Direct Personal Relationship with God</h3>
                        <p className="text-gray-600">
                          Bhakti emphasizes a direct, personal relationship with the divine, often described as 
                          the relationship between lover and beloved, parent and child, or friend and friend. 
                          This intimate connection bypasses complex philosophical systems and ritual intermediaries.
                        </p>
                      </div>
                      
                      <div className="teaching-card bg-gray-50 rounded-xl p-6">
                        <h3 className="text-xl font-semibold text-text mb-3">Music, Poetry, and Emotion as Paths</h3>
                        <p className="text-gray-600">
                          The Bhakti Movement uses artistic expression as a primary spiritual practice. Devotional 
                          songs (bhajans), poetry, and emotional expression become vehicles for divine connection, 
                          transforming ordinary human emotions into spiritual tools for awakening and transformation.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* C. Key Concepts */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">Key Concepts</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Bhakti</h3>
                        <p className="text-sm text-gray-500 mb-2">Devotion</p>
                        <p className="text-gray-600 text-sm">
                          Pure, selfless love and devotion directed toward the divine. It involves complete 
                          surrender of the ego and absorption in love for God.
                        </p>
                      </div>
                      
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Prema</h3>
                        <p className="text-sm text-gray-500 mb-2">Divine Love</p>
                        <p className="text-gray-600 text-sm">
                          The highest form of love, characterized by selflessness, purity, and complete 
                          absorption in the beloved. It transcends ordinary human emotions.
                        </p>
                      </div>
                      
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Seva</h3>
                        <p className="text-sm text-gray-500 mb-2">Selfless Service</p>
                        <p className="text-gray-600 text-sm">
                          Service performed without expectation of reward, seeing God in all beings 
                          and serving others as an expression of devotion.
                        </p>
                      </div>
                      
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Japa</h3>
                        <p className="text-sm text-gray-500 mb-2">Mantra Repetition</p>
                        <p className="text-gray-600 text-sm">
                          The practice of repeating divine names or mantras as a form of devotion, 
                          helping to focus the mind and cultivate divine connection.
                        </p>
                      </div>
                      
                      <div className="concept-card bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-text mb-2">Satsang</h3>
                        <p className="text-sm text-gray-500 mb-2">Company of Truth</p>
                        <p className="text-gray-600 text-sm">
                          Gathering with other devotees to sing, share, and practice devotion together, 
                          creating a supportive spiritual community.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* D. Historical Context */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">Historical Context</h2>
                    <div className="space-y-6">
                      <div className="timeline-item">
                        <h3 className="text-lg font-semibold text-text mb-2">Early Bhakti (7th-9th century CE)</h3>
                        <p className="text-gray-600 text-sm">
                          The Alvars (South India) and Nayanars begin the bhakti tradition, composing devotional 
                          poetry and emphasizing personal relationship with Vishnu and Shiva.
                        </p>
                      </div>
                      
                      <div className="timeline-item">
                        <h3 className="text-lg font-semibold text-text mb-2">Medieval Expansion (10th-14th century CE)</h3>
                        <p className="text-gray-600 text-sm">
                          Bhakti spreads across India with figures like Ramanuja, Madhva, and various regional 
                          saints developing distinct traditions and practices.
                        </p>
                      </div>
                      
                      <div className="timeline-item">
                        <h3 className="text-lg font-semibold text-text mb-2">Golden Age (15th-17th century CE)</h3>
                        <p className="text-gray-600 text-sm">
                          Mirabai, Kabir, Tulsidas, and Chaitanya create some of the most beloved devotional 
                          literature and establish lasting traditions.
                        </p>
                      </div>
                      
                      <div className="timeline-item">
                        <h3 className="text-lg font-semibold text-text mb-2">Modern Continuation (18th century - Present)</h3>
                        <p className="text-gray-600 text-sm">
                          Bhakti traditions continue to thrive globally, influencing modern spirituality, 
                          music, and interfaith dialogue.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* E. Practical Application */}
                  <div className="mb-12">
                    <h2 className="text-3xl font-bold text-text mb-6">How to Apply Today</h2>
                    <div className="space-y-4 mb-6">
                      <p className="text-gray-600">
                        The Bhakti Movement offers practical approaches to spirituality that emphasize love, 
                        devotion, and personal relationship with the divine. These practices remain highly 
                        relevant for modern seekers looking for heartfelt spiritual connection.
                      </p>
                      <ul className="list-disc list-inside text-gray-600 space-y-2">
                        <li>Practice devotional singing (bhajan) or listen to sacred music</li>
                        <li>Engage in mantra repetition (japa) with devotion</li>
                        <li>Serve others selflessly (seva) as an expression of love</li>
                        <li>Develop personal relationship with the divine through prayer</li>
                        <li>Join spiritual communities (satsang) for shared devotion</li>
                      </ul>
                    </div>
                    
                    <div className="bg-pink-100 border border-pink-200 rounded-xl p-6">
                      <h3 className="text-lg font-semibold text-text mb-3">Try This: Devotional Practice</h3>
                      <p className="text-gray-600 text-sm mb-3">
                        Choose a simple mantra or divine name that resonates with you. Repeat it with love and 
                        devotion for 10-15 minutes daily. Feel the love in your heart as you chant, allowing 
                        it to deepen your connection with the divine. This practice cultivates bhakti and 
                        transforms ordinary repetition into sacred devotion.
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
                            <p className="text-sm font-medium text-text">The Love of God</p>
                            <p className="text-sm text-gray-500">by Swami Prabhavananda</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-text">Bhakti Yoga</p>
                            <p className="text-sm text-gray-500">by Swami Vivekananda</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-text">Mirabai: Ecstatic Poems</p>
                            <p className="text-sm text-gray-500">translated by Robert Bly</p>
                          </div>
                        </div>
                      </div>
                      
                      <div>
                        <h3 className="text-lg font-semibold text-text mb-4">External Resources</h3>
                        <div className="space-y-2">
                          <a href="#" className="text-sm text-pink-500 hover:underline block">
                            Bhakti Movement History →
                          </a>
                          <a href="#" className="text-sm text-pink-500 hover:underline block">
                            Devotional Music Resources →
                          </a>
                          <a href="#" className="text-sm text-pink-500 hover:underline block">
                            Modern Bhakti Communities →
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
                href="/philosophies" 
                className="text-pink-500 hover:text-pink-700 font-medium transition-colors duration-200"
              >
                ← Back to All Philosophies
              </Link>
              
              <Link 
                href="/philosophies" 
                className="text-pink-500 hover:text-pink-700 font-medium transition-colors duration-200"
              >
                Back to All Philosophies
              </Link>
              
              <Link 
                href="/devotional/tantra" 
                className="text-pink-500 hover:text-pink-700 font-medium transition-colors duration-200"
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
