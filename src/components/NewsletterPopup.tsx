import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Send, Rocket } from 'lucide-react';

export default function NewsletterPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const location = useLocation();

  useEffect(() => {
    // Check if user is already subscribed
    const isSubscribed = localStorage.getItem('gafin_subscribed') === 'true';
    if (isSubscribed) return;

    // Reset visibility on every page transition
    setIsVisible(false);
    
    // Show popup after a short delay on each page transition
    const timer = setTimeout(() => {
      setIsVisible(true);
      setStatus('idle');
    }, 1500); // 1.5 second delay

    return () => clearTimeout(timer);
  }, [location.pathname]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => {
      setStatus('sent');
      // Persist subscription status
      localStorage.setItem('gafin_subscribed', 'true');
      setTimeout(() => setIsVisible(false), 2000);
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-6 pointer-events-none">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-maroon-900/40 backdrop-blur-sm pointer-events-auto"
            onClick={() => setIsVisible(false)}
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl overflow-hidden pointer-events-auto"
          >
            {/* Close Button */}
            <button 
              onClick={() => setIsVisible(false)}
              className="absolute top-6 right-6 text-gray-400 hover:text-maroon-800 transition-colors z-10"
            >
              <X size={24} />
            </button>

            {/* Content */}
            <div className="relative">
              {/* Background Pattern */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-maroon-800/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl" />

              <div className="p-10 md:p-12 text-center">
                <div className="w-16 h-16 bg-maroon-50 rounded-2xl flex items-center justify-center text-maroon-800 mx-auto mb-6">
                  <Rocket size={32} />
                </div>
                
                <h2 className="text-3xl font-black text-maroon-900 mb-4 leading-tight">
                  Join the Movement
                </h2>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  Get the latest innovation trends, mentorship opportunities, and global impact stories delivered to your inbox.
                </p>

                {status === 'sent' ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-green-50 text-green-700 p-6 rounded-2xl"
                  >
                    <p className="font-bold text-lg mb-1">Welcome Aboard!</p>
                    <p className="text-sm">You've successfully joined the GAFIN community.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                      <input 
                        type="email" 
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email address"
                        className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-maroon-500 outline-none transition-all"
                      />
                    </div>
                    <button 
                      type="submit"
                      disabled={status === 'sending'}
                      className="w-full bg-maroon-800 text-white py-4 rounded-2xl font-bold text-lg hover:bg-maroon-700 transition-all shadow-xl shadow-maroon-900/20 flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50"
                    >
                      {status === 'sending' ? 'Joining...' : (
                        <><Send size={20} /> Subscribe Now</>
                      )}
                    </button>
                  </form>
                )}

                <p className="mt-8 text-[10px] text-gray-400 uppercase font-bold tracking-widest">
                  No spam. Just pure innovation.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
