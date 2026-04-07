import React from 'react';
import { motion } from 'motion/react';
import { ExternalLink, CheckCircle, Info } from 'lucide-react';

export default function Apply() {
  return (
    <div className="pt-24">
      <section className="py-20 px-6 bg-maroon-900 text-white">
        <div className="max-w-7xl mx-auto">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl font-black mb-6">Apply to GAFIN</motion.h1>
          <p className="text-xl text-maroon-100 max-w-2xl">Take the first step towards transforming your idea into a global solution.</p>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
          <div className="md:col-span-1 space-y-8">
            <div className="bg-maroon-50 p-8 rounded-3xl border border-maroon-100">
              <h3 className="text-xl font-bold text-maroon-900 mb-4 flex items-center gap-2">
                <Info size={20} /> Requirements
              </h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="flex gap-2"><CheckCircle size={16} className="text-maroon-600 shrink-0 mt-0.5" /> Aged 18–32 years</li>
                <li className="flex gap-2"><CheckCircle size={16} className="text-maroon-600 shrink-0 mt-0.5" /> Early-stage innovation or startup</li>
                <li className="flex gap-2"><CheckCircle size={16} className="text-maroon-600 shrink-0 mt-0.5" /> Scalable business model</li>
                <li className="flex gap-2"><CheckCircle size={16} className="text-maroon-600 shrink-0 mt-0.5" /> Commitment to 2-month cohort</li>
              </ul>
            </div>
            
            <div className="bg-gold-50 p-8 rounded-3xl border border-gold-100">
              <h3 className="text-xl font-bold text-maroon-900 mb-4">Deadlines</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-maroon-800 font-bold">Cohort 2026-A</p>
                  <p className="text-lg font-bold text-maroon-900">May 15, 2026</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-maroon-800 font-bold">Cohort 2026-B</p>
                  <p className="text-lg font-bold text-maroon-900">Oct 30, 2026</p>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-2">
            <div className="bg-white border border-gray-100 rounded-3xl shadow-2xl overflow-hidden min-h-[800px] flex flex-col items-center justify-center p-12 text-center">
              <div className="w-20 h-20 bg-maroon-100 rounded-full flex items-center justify-center text-maroon-800 mb-6">
                <ExternalLink size={40} />
              </div>
              <h2 className="text-3xl font-bold text-maroon-900 mb-4">Application Form</h2>
              <p className="text-gray-600 mb-8 max-w-md">
                We use Jotform for our application process to ensure a smooth and accessible experience for all candidates.
              </p>
              <a 
                href="https://form.jotform.com/260956269527066" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-maroon-800 text-white px-12 py-5 rounded-full font-bold text-xl hover:bg-maroon-700 transition-all shadow-xl hover:shadow-maroon-200 flex items-center gap-3"
              >
                Open Application Form <ExternalLink size={20} />
              </a>
              <p className="mt-8 text-sm text-gray-400 italic">
                * Please ensure you have your pitch deck and basic financial projections ready before starting.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
