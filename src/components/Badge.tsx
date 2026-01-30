import { CATEGORY_LABELS } from '@/backend/config/constants';

interface BadgeProps {
  variant: 'category' | 'tag';
  value: string;
  className?: string;
}

export default function Badge({ variant, value, className = '' }: BadgeProps) {
  if (variant === 'category') {
    const categoryLabel = CATEGORY_LABELS[value] || value;
    const colors: Record<string, string> = {
      itinerary: 'bg-purple-100 text-purple-800',
      cafe: 'bg-amber-100 text-amber-800',
      restaurant: 'bg-red-100 text-red-800',
      place: 'bg-blue-100 text-blue-800',
      'hidden-gem': 'bg-emerald-100 text-emerald-800',
      seasonal: 'bg-orange-100 text-orange-800',
    };

    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${colors[value] || 'bg-gray-100 text-gray-800'} ${className}`}>
        {categoryLabel}
      </span>
    );
  }

  // Tag variant
  return (
    <span className={`px-2 py-1 rounded text-xs font-medium bg-gray-200 text-gray-800 ${className}`}>
      #{value}
    </span>
  );
}
