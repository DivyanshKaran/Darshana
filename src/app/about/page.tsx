import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="pt-20">
        {/* Header */}
        <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-text mb-6">
                About Darshana
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Your beginner-friendly gateway to the profound wisdom of Indian philosophy
              </p>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="prose prose-lg max-w-none">
              
              {/* About Darshana */}
              <div className="mb-16">
                <h2 className="text-3xl font-bold text-text mb-6">About Darshana</h2>
                
                <div className="space-y-6 text-gray-600">
                  <div>
                    <h3 className="text-xl font-semibold text-text mb-3">Meaning of Darshana</h3>
                    <p>
                      The word "Darshana" comes from the Sanskrit root "dṛś," meaning "to see" or "to perceive." 
                      In Indian philosophy, darshana refers to a "viewpoint" or "vision" of reality. Each 
                      philosophical school offers its own darshana—a unique way of seeing and understanding 
                      the nature of existence, consciousness, and the purpose of life.
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-text mb-3">Purpose of This Website</h3>
                    <p>
                      Darshana was created to make Indian philosophy accessible to modern seekers who are 
                      curious about these ancient traditions but may find academic texts intimidating or 
                      overly complex. Our goal is to present these profound teachings in clear, engaging 
                      language while maintaining philosophical accuracy and respect for the traditions.
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-text mb-3">Target Audience</h3>
                    <p>
                      This site is designed for beginners—people who are new to Indian philosophy but 
                      eager to learn. Whether you're a student, a spiritual seeker, or simply curious 
                      about different ways of understanding reality, Darshana provides an accessible 
                      entry point into these rich philosophical traditions.
                    </p>
                  </div>
                </div>
              </div>

              {/* Why Indian Philosophy */}
              <div className="mb-16">
                <h2 className="text-3xl font-bold text-text mb-6">Why Indian Philosophy?</h2>
                
                <div className="space-y-6 text-gray-600">
                  <div>
                    <h3 className="text-xl font-semibold text-text mb-3">Brief History</h3>
                    <p>
                      Indian philosophy has a rich history spanning over 3,000 years, from the ancient 
                      Vedic period to modern times. These traditions have influenced thinkers worldwide 
                      and continue to provide valuable insights into fundamental questions about existence, 
                      consciousness, knowledge, and the purpose of life.
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-text mb-3">Relevance Today</h3>
                    <p>
                      Despite their ancient origins, Indian philosophical traditions offer timeless wisdom 
                      that remains highly relevant today. They provide frameworks for understanding consciousness, 
                      developing ethical reasoning, managing stress and suffering, and finding meaning in 
                      modern life. Many contemporary practices in psychology, mindfulness, and personal 
                      development draw from these ancient insights.
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-text mb-3">What You'll Learn</h3>
                    <p>
                      Through exploring these traditions, you'll discover different approaches to understanding 
                      reality, consciousness, and human nature. You'll learn practical methods for spiritual 
                      development, ethical living, and personal growth. Most importantly, you'll gain access 
                      to profound wisdom that can enrich your life and expand your understanding of what it 
                      means to be human.
                    </p>
                  </div>
                </div>
              </div>

              {/* How to Use This Site */}
              <div className="mb-16">
                <h2 className="text-3xl font-bold text-text mb-6">How to Use This Site</h2>
                
                <div className="space-y-6 text-gray-600">
                  <div>
                    <h3 className="text-xl font-semibold text-text mb-3">Browse by Category</h3>
                    <p>
                      The philosophies are organized into three main categories: Orthodox schools (which 
                      accept Vedic authority), Heterodox schools (which reject Vedic authority), and 
                      Devotional movements (which emphasize love and devotion). This organization helps 
                      you understand the relationships between different traditions.
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-text mb-3">Start with Recommended Philosophies</h3>
                    <p>
                      If you're new to Indian philosophy, we recommend starting with Yoga, Buddhism, or 
                      Vedanta. These traditions are particularly accessible to beginners and offer clear 
                      practical applications for modern life. Each philosophy page includes practical 
                      exercises you can try immediately.
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-text mb-3">Take Your Time</h3>
                    <p>
                      Philosophy is meant to be contemplated, not rushed through. Take time to reflect 
                      on what you read, try the practical exercises, and see how the teachings resonate 
                      with your own experience. The goal is not to memorize facts but to develop deeper 
                      understanding and wisdom.
                    </p>
                  </div>
                </div>
              </div>

              {/* Sources & Further Reading */}
              <div className="mb-16">
                <h2 className="text-3xl font-bold text-text mb-6">Sources & Further Reading</h2>
                
                <div className="space-y-6 text-gray-600">
                  <div>
                    <h3 className="text-xl font-semibold text-text mb-3">Academic Sources</h3>
                    <ul className="list-disc list-inside space-y-2">
                      <li>Stanford Encyclopedia of Philosophy</li>
                      <li>Internet Encyclopedia of Philosophy</li>
                      <li>Journal of Indian Philosophy</li>
                      <li>Philosophy East and West</li>
                      <li>Various university philosophy departments</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-text mb-3">Recommended Books</h3>
                    <ul className="list-disc list-inside space-y-2">
                      <li><strong>Indian Philosophy:</strong> A Very Short Introduction by Sue Hamilton</li>
                      <li><strong>The Heart of Yoga:</strong> Developing a Personal Practice by T.K.V. Desikachar</li>
                      <li><strong>What the Buddha Taught:</strong> by Walpola Rahula</li>
                      <li><strong>Advaita Vedanta:</strong> An Introduction by Arvind Sharma</li>
                      <li><strong>Classical Indian Philosophy:</strong> A Reader by Jonardon Ganeri</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-text mb-3">External Websites</h3>
                    <ul className="list-disc list-inside space-y-2">
                      <li>Stanford Encyclopedia of Philosophy - Indian Philosophy sections</li>
                      <li>Internet Encyclopedia of Philosophy - Asian Philosophy</li>
                      <li>Various university philosophy department resources</li>
                      <li>Authentic spiritual teacher websites and organizations</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* About the Creator */}
              <div className="mb-16">
                <h2 className="text-3xl font-bold text-text mb-6">About the Creator</h2>
                
                <div className="bg-gray-50 rounded-xl p-6">
                  <p className="text-gray-600 mb-4">
                    Darshana was created by someone passionate about making ancient wisdom accessible 
                    to modern seekers. The goal is to bridge the gap between academic philosophy and 
                    practical spiritual guidance, offering a resource that respects both scholarly 
                    accuracy and spiritual depth.
                  </p>
                  <p className="text-gray-600">
                    This project is a labor of love, created with deep respect for the philosophical 
                    traditions it represents and a genuine desire to help others discover the profound 
                    wisdom these traditions offer.
                  </p>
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