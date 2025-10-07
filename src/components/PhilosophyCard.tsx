import Link from 'next/link';

interface PhilosophyCardProps {
  name: string;
  description: string;
  href: string;
  category: string;
}

export function PhilosophyCard({ name, description, href, category }: PhilosophyCardProps) {
  return (
    <div className="bg-white rounded-xl p-6 hover-lift transition-all duration-200">
      <div className="mb-4">
        <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
          {category}
        </span>
      </div>
      <h3 className="text-lg font-semibold text-text mb-3">{name}</h3>
      <p className="text-gray-600 text-sm leading-relaxed mb-4">{description}</p>
      <Link 
        href={href}
        className="inline-flex items-center text-primary hover:text-primary/80 font-medium text-sm transition-colors duration-200"
      >
        Read More
        <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </Link>
    </div>
  );
}
