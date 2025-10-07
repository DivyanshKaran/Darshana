import Link from 'next/link';

interface CategoryCardProps {
  title: string;
  description: string;
  count: number;
  icon: string;
  href: string;
  color: 'primary' | 'secondary' | 'accent-gold' | 'accent-teal';
}

export function CategoryCard({ title, description, count, icon, href, color }: CategoryCardProps) {
  const colorClasses = {
    primary: 'border-primary hover:border-primary/50',
    secondary: 'border-secondary hover:border-secondary/50',
    'accent-gold': 'border-accent-gold hover:border-accent-gold/50',
    'accent-teal': 'border-accent-teal hover:border-accent-teal/50',
  };

  return (
    <Link href={href} className="block">
      <div className={`bg-white rounded-xl p-6 border-2 border-transparent hover-lift transition-all duration-200 ${colorClasses[color]}`}>
        <div className="text-4xl mb-4">{icon}</div>
        <h3 className="text-xl font-semibold text-text mb-2">{title}</h3>
        <p className="text-gray-600 mb-4 text-sm leading-relaxed">{description}</p>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500">{count} philosophies</span>
          <span className="text-primary font-medium text-sm">Explore →</span>
        </div>
      </div>
    </Link>
  );
}
