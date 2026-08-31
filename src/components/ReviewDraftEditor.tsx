'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw, CheckCircle2 } from 'lucide-react';
import { generateDrafts } from '@/utils/draftGenerator';
import { trackEvent } from '@/utils/analytics';

interface ReviewDraftEditorProps {
  rating: number;
  draft: string;
  setDraft: (draft: string) => void;
}

export default function ReviewDraftEditor({ rating, draft, setDraft }: ReviewDraftEditorProps) {
  const [draftOptions, setDraftOptions] = useState<string[]>([]);
  const [currentDraftIndex, setCurrentDraftIndex] = useState(0);

  useEffect(() => {
    // Generate initial drafts when rating changes
    const options = generateDrafts(rating);
    setDraftOptions(options);
    setDraft(options[0]);
    setCurrentDraftIndex(0);
  }, [rating, setDraft]);

  const handleNextDraft = () => {
    trackEvent('draft_regenerated', { rating });
    const nextIndex = (currentDraftIndex + 1) % draftOptions.length;
    setCurrentDraftIndex(nextIndex);
    setDraft(draftOptions[nextIndex]);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full flex flex-col gap-4 mt-6"
    >
      <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 flex gap-3 text-blue-800 text-sm">
        <CheckCircle2 className="shrink-0 mt-0.5 text-blue-500" size={18} />
        <p>
          <strong>This is a suggested draft.</strong> Please edit it so it reflects your real experience.
        </p>
      </div>

      <div className="relative group">
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          className="w-full h-40 p-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none text-slate-700 bg-white shadow-sm transition-all"
          placeholder="Write your review here..."
        />
        
        {draftOptions.length > 1 && (
          <button
            onClick={handleNextDraft}
            className="absolute bottom-4 right-4 bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors focus:ring-2 focus:ring-blue-500 focus:outline-none shadow-sm"
          >
            <RefreshCw size={14} />
            Try another suggestion
          </button>
        )}
      </div>
    </motion.div>
  );
}
