
import React from 'react';
// Added Heart to the lucide-react imports
import { Sparkles, ArrowRight, UserPlus, Heart } from 'lucide-react';

interface HeroProps {
  onDiscoverClick: () => void;
  onJoinClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onDiscoverClick, onJoinClick }) => {
  return (
    <section className="relative overflow-hidden min-h-[90vh] flex items-center tile-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/80 border border-indigo-100 text-indigo-700 text-xs font-semibold mb-6 shadow-sm">
            <Sparkles size={14} className="text-indigo-600" />
            AI-Powered Marketplace
          </div>
          <h1 className="text-6xl md:text-7xl font-serif font-bold leading-tight mb-8">
            <span className="text-[#D97706]">Karigari</span><br />
            <span className="text-gray-900">Where Heritage</span><br />
            <span className="text-[#312E81] italic">Meets Innovation</span>
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed mb-10 max-w-lg">
            Connect with skilled Indian artisans and discover authentic handcrafted treasures. 
            Our AI-powered platform bridges traditional craftsmanship with modern commerce, 
            empowering artisans with digital storytelling and global reach.
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            <button 
              onClick={onDiscoverClick}
              className="px-8 py-4 bg-[#D97706] text-white rounded-xl font-bold flex items-center gap-2 hover:bg-[#B45309] transition-all shadow-xl shadow-amber-200 group"
            >
              <Heart size={20} className="group-hover:scale-110 transition-transform" />
              Discover Artisans
            </button>
            <button 
              onClick={onJoinClick}
              className="px-8 py-4 bg-[#312E81] text-white rounded-xl font-bold flex items-center gap-2 hover:bg-[#252362] transition-all shadow-xl shadow-indigo-200 group"
            >
              <UserPlus size={20} className="group-hover:scale-110 transition-transform" />
              Join as Artisan
            </button>
          </div>

          <div className="flex items-center gap-8 border-t border-gray-100 pt-8">
            <div className="flex flex-col">
              <div className="flex text-amber-500 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Sparkles key={i} size={14} fill="currentColor" />
                ))}
              </div>
              <span className="text-sm font-semibold text-gray-900">500+ <span className="text-gray-500 font-normal">Artisans</span></span>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold text-[#312E81]">10,000+</span>
              <span className="text-xs text-gray-500 uppercase tracking-wider">Authentic Products</span>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold text-orange-600">50+</span>
              <span className="text-xs text-gray-500 uppercase tracking-wider">Craft Traditions</span>
            </div>
          </div>
        </div>

        {/* Right Content - Hero Image */}
        <div className="relative">
          <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl aspect-[4/5] md:aspect-[5/4] lg:aspect-square">
            <img 
              src="https://picsum.photos/id/445/1200/1200" 
              alt="Artisans at work" 
              className="w-full h-full object-cover"
            />
            {/* Overlay badge */}
            <div className="absolute top-6 right-6 p-3 bg-amber-500 rounded-full text-white shadow-lg">
              <Sparkles size={24} />
            </div>
            {/* Story badge */}
            <div className="absolute bottom-6 left-6 right-6 p-6 bg-orange-600/90 backdrop-blur-sm text-white rounded-2xl">
              <div className="text-xs uppercase tracking-widest font-bold mb-1">AI-Crafted Stories</div>
              <div className="text-xl font-serif italic">For every artisan</div>
            </div>
          </div>
          {/* Background decorative element */}
          <div className="absolute -z-10 -bottom-10 -right-10 w-full h-full border-2 border-amber-200 rounded-[2.5rem]"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
