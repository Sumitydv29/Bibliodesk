import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  max?: number;
  showValue?: boolean;
  size?: 'sm' | 'md';
  suffix?: string;
}

export function StarRating({
  rating,
  max = 5,
  showValue = false,
  size = 'sm',
  suffix,
}: StarRatingProps) {
  const iconSize = size === 'md' ? 'w-4 h-4' : 'w-3.5 h-3.5';

  return (
    <div
      className="inline-flex items-center gap-1 tabular-nums"
      aria-label={`${rating} out of ${max} stars`}
    >
      <div className="inline-flex items-center gap-0.5">
        {Array.from({ length: max }, (_, idx) => {
          const filled = idx + 1 <= Math.round(rating);
          return (
            <Star
              key={idx}
              className={`${iconSize} ${
                filled
                  ? 'fill-rating text-rating'
                  : 'fill-transparent text-border'
              }`}
              aria-hidden="true"
            />
          );
        })}
      </div>
      {showValue && (
        <span className="text-xs font-semibold text-on-surface ml-0.5">
          {rating.toFixed(1)} / {max}
        </span>
      )}
      {suffix && <span className="text-xs text-text-secondary">{suffix}</span>}
    </div>
  );
}
