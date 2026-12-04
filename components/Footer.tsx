
import React from 'react';
import { Facebook, Instagram, Twitter, Youtube, Send, MapPin, Phone, Mail, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="relative bg-[#312E81] text-white pt-24 pb-12 overflow-hidden">
      {/* Newsletter Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-24">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl font-serif font-bold mb-4">Stay Connected with Heritage</h2>
          <p className="text-indigo-200 text-lg mb-10">
            Get the latest stories from our artisan community, new product launches, and exclusive AI-powered insights
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto bg-white/10 p-2 rounded-2xl backdrop-blur-md">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 bg-transparent px-6 py-4 outline-none placeholder:text-indigo-200 text-white"
            />
            <button className="px-8 py-4 bg-[#D97706] text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#B45309] transition-colors shadow-lg">
              <Send size={18} /> Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/10 pt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
        {/* Brand Column */}
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-[#D97706] rounded-2xl flex items-center justify-center text-white text-2xl font-serif font-bold">K</div>
            <span className="text-3xl font-serif font-bold tracking-tight">Karigari</span>
          </div>
          <p className="text-indigo-100 mb-10 max-w-sm leading-relaxed">
            Bridging the gap between traditional Indian craftsmanship and modern commerce through AI-powered storytelling and global connectivity.
          </p>
          <div className="space-y-4 text-sm text-indigo-200">
            <div className="flex items-center gap-3">
              <MapPin size={18} className="text-amber-500" />
              Mumbai, Maharashtra, India
            </div>
            <div className="flex items-center gap-3">
              <Phone size={18} className="text-amber-500" />
              +91 98765 43210
            </div>
            <div className="flex items-center gap-3">
              <Mail size={18} className="text-amber-500" />
              hello@karigari.com
            </div>
          </div>
        </div>

        {/* Links Columns */}
        <div>
          <h4 className="font-bold text-white mb-8 text-lg">Discover</h4>
          <ul className="space-y-4 text-indigo-200 text-sm">
            <li><a href="#" className="hover:text-amber-400 transition-colors">Browse Artisans</a></li>
            <li><a href="#" className="hover:text-amber-400 transition-colors">Craft Categories</a></li>
            <li><a href="#" className="hover:text-amber-400 transition-colors">New Arrivals</a></li>
            <li><a href="#" className="hover:text-amber-400 transition-colors">Featured Stories</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-white mb-8 text-lg">For Artisans</h4>
          <ul className="space-y-4 text-indigo-200 text-sm">
            <li><a href="#" className="hover:text-amber-400 transition-colors">Join Marketplace</a></li>
            <li><a href="#" className="hover:text-amber-400 transition-colors">AI Tools</a></li>
            <li><a href="#" className="hover:text-amber-400 transition-colors">Success Stories</a></li>
            <li><a href="#" className="hover:text-amber-400 transition-colors">Resources</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-white mb-8 text-lg">Company</h4>
          <ul className="space-y-4 text-indigo-200 text-sm">
            <li><a href="#" className="hover:text-amber-400 transition-colors">About Karigari</a></li>
            <li><a href="#" className="hover:text-amber-400 transition-colors">Our Mission</a></li>
            <li><a href="#" className="hover:text-amber-400 transition-colors">Careers</a></li>
            <li><a href="#" className="hover:text-amber-400 transition-colors">Press</a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-6 text-indigo-300 text-xs uppercase tracking-widest font-bold">
          <span>Made with <Heart size={14} className="inline text-rose-500 mx-1" /> for Indian artisans</span>
          <span className="hidden sm:block">•</span>
          <span>500+ Artisans</span>
          <span className="hidden sm:block">•</span>
          <span>50+ Traditions</span>
        </div>
        
        <div className="flex items-center gap-8">
          <div className="flex gap-4">
            <a href="#" className="p-2 bg-white/5 rounded-lg hover:bg-white/10 text-white transition-all"><Facebook size={18} /></a>
            <a href="#" className="p-2 bg-white/5 rounded-lg hover:bg-white/10 text-white transition-all"><Instagram size={18} /></a>
            <a href="#" className="p-2 bg-white/5 rounded-lg hover:bg-white/10 text-white transition-all"><Twitter size={18} /></a>
            <a href="#" className="p-2 bg-white/5 rounded-lg hover:bg-white/10 text-white transition-all"><Youtube size={18} /></a>
          </div>
          <span className="text-indigo-400 text-sm">© 2024 Karigari. All rights reserved.</span>
        </div>
      </div>

      {/* Background Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-[500px] -z-10 bg-gradient-to-t from-orange-900/40 to-transparent"></div>
    </footer>
  );
};

export default Footer;
