'use client';

import { Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';

interface RatingStarsProps {
  rating: number;
  onRatingSelect: (rating: number) => void;
}

export default function RatingStars({ rating, onRatingSelect }: RatingStarsProps) {
  const [hoverRating, setHoverRating] = useState(0);

  return (
    <div className="flex justify-center gap-2 my-6" onMouseLeave={() => setHoverRating(0)}>
      {[1, 2, 3, 4, 5].map((star) => (
        <motion.button
          key={star}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => onRatingSelect(star)}
          onMouseEnter={() => setHoverRating(star)}
          className="p-2 focus:outline-none focus:ring-4 focus:ring-blue-100 rounded-full transition-shadow touch-manipulation"
          aria-label={`Rate ${star} stars`}
        >
          <Star
            size={48}
            className={`transition-colors duration-200 ${
              star <= (hoverRating || rating)
                ? 'fill-yellow-400 text-yellow-400'
                : 'fill-slate-100 text-slate-300'
            }`}
          />
        </motion.button>
      ))}
    </div>
  );
}
