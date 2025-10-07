import Link from 'next/link';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          {/* Left */}
          <div className="text-center md:text-left">
            <p className="text-gray-600 text-sm">
              Darshana © {currentYear} | A beginner's guide to Indian Philosophy
            </p>
          </div>
          
          {/* Center */}
          <div className="flex space-x-6">
            <Link 
              href="/" 
              className="text-gray-600 hover:text-primary text-sm transition-colors duration-200 link-underline"
            >
              Home
            </Link>
            <Link 
              href="/philosophies" 
              className="text-gray-600 hover:text-primary text-sm transition-colors duration-200 link-underline"
            >
              Philosophies
            </Link>
            <Link 
              href="/about" 
              className="text-gray-600 hover:text-primary text-sm transition-colors duration-200 link-underline"
            >
              About
            </Link>
          </div>
          
          {/* Right */}
          <div className="text-center md:text-right">
            <p className="text-gray-600 text-sm">
              Made with 🕉️ for seekers of wisdom
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}