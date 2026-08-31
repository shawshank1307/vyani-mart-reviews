'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, ExternalLink, Check } from 'lucide-react';
import { trackEvent } from '@/utils/analytics';
import { config } from '@/config';

interface GoogleReviewButtonProps {
  draft: string;
}

export default function GoogleReviewButton({ draft }: GoogleReviewButtonProps) {
  const [copied, setCopied] = useState(false);
  const [clicked, setClicked] = useState(false);

  const handleCopyAndRedirect = async () => {
    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
      setClicked(true);
      
      trackEvent('review_copied');
      trackEvent('google_maps_clicked');
      
      setTimeout(() => {
        window.open(config.googleReviewUrl, '_blank');
      }, 1500); // Give them time to read the success message
      
      setTimeout(() => setCopied(false), 4000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <div className="w-full mt-6">
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleCopyAndRedirect}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all flex flex-col items-center justify-center gap-2 focus:ring-4 focus:ring-blue-300 focus:outline-none"
      >
        <div className="flex items-center gap-2 text-lg">
          {copied ? <Check size={22} /> : <Copy size={22} />}
          <span>{copied ? 'Copied!' : 'Copy review and open Google Maps'}</span>
        </div>
        {!copied && (
          <span className="text-blue-100 text-sm flex items-center gap-1 font-normal">
            Opens in a new tab <ExternalLink size={12} />
          </span>
        )}
      </motion.button>
      
      {clicked && (
        <motion.p 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center text-sm text-slate-600 mt-4 px-2"
        >
          Your draft was copied. Paste it into Google Maps, check it is accurate, and submit when ready.
        </motion.p>
      )}
    </div>
  );
}
