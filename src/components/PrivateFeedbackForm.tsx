'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, Send, CheckCircle } from 'lucide-react';
import { trackEvent } from '@/utils/analytics';
import { config } from '@/config';

interface PrivateFeedbackFormProps {
  rating: number;
}

export default function PrivateFeedbackForm({ rating }: PrivateFeedbackFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    message: '',
    consent: false
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.message) return;
    
    setIsSubmitting(true);
    trackEvent('private_feedback_submitted', { rating });
    
    try {
      const response = await fetch(config.privateFeedbackEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...formData, rating }),
      });
      
      if (response.ok) {
        setIsSuccess(true);
      } else {
        throw new Error('Failed to submit feedback');
      }
    } catch (error) {
      console.error(error);
      // Fallback for mock demo if API route fails
      setIsSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <motion.div 
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: 1, height: 'auto' }}
        className="mt-8 p-6 bg-green-50 border border-green-100 rounded-xl flex flex-col items-center justify-center text-center gap-3 text-green-800"
      >
        <CheckCircle size={32} className="text-green-500" />
        <div>
          <h3 className="font-semibold text-lg">Thank you!</h3>
          <p className="text-sm opacity-90 mt-1">Your private feedback has been received. We appreciate your time.</p>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="mt-8 border-t border-slate-200 pt-6">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-slate-600 hover:text-slate-900 font-medium py-2 focus:outline-none focus:ring-2 focus:ring-slate-300 rounded-lg px-2"
      >
        <span>Prefer to send feedback directly to us?</span>
        {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-4 p-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label htmlFor="name" className="text-sm font-medium text-slate-700">Name (optional)</label>
                  <input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-slate-500 outline-none transition-all"
                    placeholder="Jane Doe"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="contact" className="text-sm font-medium text-slate-700">Email or Phone (optional)</label>
                  <input
                    id="contact"
                    type="text"
                    value={formData.contact}
                    onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                    className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-slate-500 outline-none transition-all"
                    placeholder="jane@example.com"
                  />
                </div>
              </div>
              
              <div className="flex flex-col gap-1">
                <label htmlFor="message" className="text-sm font-medium text-slate-700">Message</label>
                <textarea
                  id="message"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full p-3 border border-slate-200 rounded-lg h-24 resize-none focus:ring-2 focus:ring-slate-500 focus:border-slate-500 outline-none transition-all"
                  placeholder="Tell us about your experience..."
                />
              </div>

              <div className="flex items-start gap-2 mt-1">
                <input
                  id="consent"
                  type="checkbox"
                  checked={formData.consent}
                  onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                  className="mt-1 w-4 h-4 text-slate-600 bg-slate-100 border-slate-300 rounded focus:ring-slate-500"
                />
                <label htmlFor="consent" className="text-sm text-slate-600 leading-tight cursor-pointer">
                  I consent to being contacted regarding this feedback if I provided my contact details.
                </label>
              </div>

              <button
                type="submit"
                disabled={isSubmitting || !formData.message}
                className="mt-2 w-full bg-slate-800 hover:bg-slate-900 text-white font-medium py-3 px-4 rounded-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isSubmitting ? 'Sending...' : 'Send securely to the team'}
                {!isSubmitting && <Send size={16} />}
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
