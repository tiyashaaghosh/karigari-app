
import React from 'react';
import { Sparkles, Play } from 'lucide-react';

interface CTAProps {
  onStartClick: () => void;
  onWatchDemoClick: () => void;
}

const CTA: React.FC<CTAProps> = ({ onStartClick, onWatchDemoClick }) => {
  return (
    <section className="py-24 bg-white px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl" 
           style={{ background: 'linear-gradient(135deg, #F97316 0%, #D97706 50%, #B45309 100%)' }}>
        
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-300/20 rounded-full translate-x-1/4 translate-y-1/4 blur-3xl"></div>

        <div className="relative z-10">
          <div className="inline-flex items-center justify-center p-3 bg-white/20 rounded-2xl mb-8">
            <Sparkles className="text-white" size={32} />
          </div>
          
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
            Ready to Transform Your Craft Business?
          </h2>
          <p className="text-amber-50 text-xl max-w-2xl mx-auto mb-12">
            Join hundreds of artisans already using AI to tell their stories and grow their reach globally.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6">
            <button 
              onClick={onStartClick}
              className="px-10 py-5 bg-white text-[#D97706] rounded-2xl font-bold text-lg hover:shadow-xl hover:-translate-y-1 transition-all flex items-center gap-2"
            >
              <span className="bg-amber-100 p-1.5 rounded-full"><Sparkles size={16} /></span>
              Start Free Trial
            </button>
            <button 
              onClick={onWatchDemoClick}
              className="px-10 py-5 bg-transparent border-2 border-white/40 text-white rounded-2xl font-bold text-lg hover:bg-white/10 transition-all flex items-center gap-2"
            >
              <Play size={20} fill="white" />
              Watch Demo
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
