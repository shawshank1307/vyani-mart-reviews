'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import RatingStars from '@/components/RatingStars';
import ReviewDraftEditor from '@/components/ReviewDraftEditor';
import GoogleReviewButton from '@/components/GoogleReviewButton';
import PrivateFeedbackForm from '@/components/PrivateFeedbackForm';
import { config } from '@/config';
import { trackEvent } from '@/utils/analytics';

export default function Home() {
  const [rating, setRating] = useState<number>(0);
  const [draft, setDraft] = useState('');
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    trackEvent('page_viewed');
  }, []);

  const handleRatingSelect = (selectedRating: number) => {
    setRating(selectedRating);
    setHasInteracted(true);
    trackEvent('rating_selected', { rating: selectedRating });
  };

  return (
    <main className="min-h-screen py-10 px-4 sm:px-6 md:px-8 max-w-md mx-auto flex flex-col font-sans">
      
      {/* Header / Logo Area */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center pt-8 pb-6"
      >
        <div className="mb-8 select-none text-center">
          <span className="text-4xl font-extrabold tracking-tight text-slate-900">
            Vyani
          </span>
          <span className="text-4xl font-extrabold tracking-tight text-blue-600 ml-2">
            Mart
          </span>
          <div className="h-1.5 w-12 bg-gradient-to-r from-blue-600 to-blue-400 rounded-full mt-2.5 mx-auto" />
        </div>
      </motion.div>

      {/* Main Content Card */}
      <motion.div 
        layout
        className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 overflow-hidden"
      >
        <div className="p-6 sm:p-8">
          <motion.div layout className="text-center">
            <motion.h1 layout className="text-2xl font-bold text-slate-800 mb-2">
              How was your visit?
            </motion.h1>
            <motion.p layout className="text-slate-500 text-sm mb-6">
              Your honest feedback helps us improve.
            </motion.p>
            
            <RatingStars rating={rating} onRatingSelect={handleRatingSelect} />
          </motion.div>

          <AnimatePresence mode="wait">
            {rating > 0 && (
              <motion.div
                key="editor-section"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="mt-6 pt-6 border-t border-slate-100">
                  <ReviewDraftEditor 
                    rating={rating} 
                    draft={draft} 
                    setDraft={setDraft} 
                  />
                  
                  <GoogleReviewButton draft={draft} />
                  
                  <PrivateFeedbackForm rating={rating} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Footer */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-auto pt-10 pb-4 text-center text-xs text-slate-400"
      >
        &copy; {new Date().getFullYear()} {config.storeName}. All rights reserved.
      </motion.div>

    </main>
  );
}
