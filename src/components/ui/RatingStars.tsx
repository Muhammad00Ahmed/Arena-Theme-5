import { Star } from 'lucide-react';

interface RatingStarsProps {
  rating: number;
  count?: number;
  size?: number;
}

export default function RatingStars({ rating, count, size = 14 }: RatingStarsProps) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map(star => (
          <Star
            key={star}
            size={size}
            className={
              star <= Math.round(rating)
                ? 'fill-arena-gold text-arena-gold'
                : 'fill-none text-arena-beige'
            }
          />
        ))}
      </div>
      {count !== undefined && (
        <span className="text-body-sm text-arena-stone">({count})</span>
      )}
    </div>
  );
}
