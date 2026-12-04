
import React, { useState } from 'react';
import { MapPin, Award, CheckCircle, MessageCircle, ExternalLink, Star, Phone, Mail, X } from 'lucide-react';
import { ARTISANS, ALL_PRODUCTS } from '../constants';
import { Artisan, Product } from '../types';
import { motion, AnimatePresence } from 'motion/react';

const Artisans: React.FC = () => {
  const [selectedArtisan, setSelectedArtisan] = useState<Artisan | null>(null);
  const [modalType, setModalType] = useState<'connect' | 'work' | null>(null);

  const handleConnect = (artisan: Artisan) => {
    setSelectedArtisan(artisan);
    setModalType('connect');
  };

  const handleViewWork = (artisan: Artisan) => {
    setSelectedArtisan(artisan);
    setModalType('work');
  };

  const closeModals = () => {
    setSelectedArtisan(null);
    setModalType(null);
  };

  const artisanProducts = selectedArtisan 
    ? ALL_PRODUCTS.filter(p => p.artisanId === selectedArtisan.id)
    : [];

  return (
    <section id="artisans-section" className="py-24 bg-[#FDFCF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
            Meet Our <span className="text-[#D97706]">Master Artisans</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Each artisan brings generations of knowledge, passion, and cultural heritage to every handcrafted piece
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ARTISANS.map((artisan) => (
            <div key={artisan.id} className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 group hover:shadow-xl transition-all duration-300">
              <div className="relative rounded-2xl overflow-hidden mb-6 aspect-video">
                <img 
                  src={artisan.imageUrl} 
                  alt={artisan.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 flex flex-col gap-2">
                  <div className="bg-amber-400/90 text-white px-2 py-1 rounded-lg text-xs font-bold flex items-center gap-1 shadow-sm">
                    <Star size={12} fill="currentColor" /> {artisan.rating}
                  </div>
                  <div className="bg-green-600/90 text-white px-2 py-1 rounded-lg text-xs font-bold flex items-center gap-1 shadow-sm">
                    <CheckCircle size={12} /> Verified
                  </div>
                </div>
              </div>

              <div className="px-2">
                <h3 className="text-xl font-serif font-bold text-[#312E81] mb-2">{artisan.name}</h3>
                <div className="flex items-center gap-2 text-gray-500 text-sm mb-4">
                  <MapPin size={14} className="text-orange-500" />
                  {artisan.location}
                </div>
                
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-sm">
                    <Award size={14} className="text-amber-600" />
                    <span className="font-semibold text-orange-700">{artisan.experience} • {artisan.specialty}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-green-700 font-medium">
                    <CheckCircle size={14} />
                    Verified by {artisan.verifiedBy}
                  </div>
                </div>

                <p className="text-gray-600 text-sm leading-relaxed mb-8">
                  {artisan.bio}
                </p>

                <div className="flex gap-3">
                  <button 
                    onClick={() => handleConnect(artisan)}
                    className="flex-1 py-3 bg-[#312E81] text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#252362] transition-colors"
                  >
                    <MessageCircle size={18} /> Connect
                  </button>
                  <button 
                    onClick={() => handleViewWork(artisan)}
                    className="flex-1 py-3 bg-stone-100 text-stone-700 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-stone-200 transition-colors"
                  >
                    <ExternalLink size={18} /> View Work
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="px-10 py-4 bg-[#D97706] text-white rounded-xl font-bold hover:bg-[#B45309] transition-all shadow-lg">
            Explore All Artisans
          </button>
        </div>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {selectedArtisan && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModals}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm" 
            />
            
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative bg-white rounded-[2rem] shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden"
            >
              <button 
                onClick={closeModals}
                className="absolute top-6 right-6 p-2 bg-stone-100 rounded-full text-stone-600 hover:bg-stone-200 transition-colors z-10"
              >
                <X size={20} />
              </button>

              {modalType === 'connect' && (
                <div className="p-8 md:p-12">
                  <div className="flex items-center gap-4 mb-8">
                    <img 
                      src={selectedArtisan.imageUrl} 
                      alt={selectedArtisan.name} 
                      className="w-20 h-20 rounded-2xl object-cover"
                    />
                    <div>
                      <h3 className="text-2xl font-serif font-bold text-[#312E81]">{selectedArtisan.name}</h3>
                      <p className="text-amber-600 font-medium">{selectedArtisan.specialty} Specialist</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-stone-100 rounded-xl text-stone-600 mt-1">
                        <MapPin size={20} />
                      </div>
                      <div>
                        <p className="text-stone-400 text-xs font-bold uppercase tracking-wider mb-1">Workshop Address</p>
                        <p className="text-gray-800 font-medium leading-relaxed">{selectedArtisan.address || selectedArtisan.location}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-stone-100 rounded-xl text-stone-600 mt-1">
                        <Phone size={20} />
                      </div>
                      <div>
                        <p className="text-stone-400 text-xs font-bold uppercase tracking-wider mb-1">Phone Number</p>
                        <p className="text-gray-800 font-medium">{selectedArtisan.phone || "Verified Contact Link Attached"}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-stone-100 rounded-xl text-stone-600 mt-1">
                        <Mail size={20} />
                      </div>
                      <div>
                        <p className="text-stone-400 text-xs font-bold uppercase tracking-wider mb-1">Email Address</p>
                        <p className="text-gray-800 font-medium">{selectedArtisan.email || "Registered via Karigari"}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-12">
                    <button className="w-full py-4 bg-[#312E81] text-white rounded-2xl font-bold hover:bg-[#252362] transition-all shadow-xl shadow-indigo-100 flex items-center justify-center gap-2">
                      <MessageCircle size={20} />
                      Send Private Message
                    </button>
                    <p className="text-center text-gray-400 text-xs mt-4">
                      Karigari ensures safe and fair communication between artisans and collectors.
                    </p>
                  </div>
                </div>
              )}

              {modalType === 'work' && (
                <div className="flex flex-col h-full max-h-[90vh]">
                  <div className="p-8 border-b border-stone-100">
                    <h3 className="text-2xl font-serif font-bold text-[#312E81] mb-1">{selectedArtisan.name}'s Collection</h3>
                    <p className="text-stone-500">{selectedArtisan.specialty} • Handcrafted in {selectedArtisan.location.split(',')[0]}</p>
                  </div>
                  
                  <div className="flex-1 overflow-y-auto p-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {artisanProducts.length > 0 ? (
                      artisanProducts.map(product => (
                        <div key={product.id} className="group cursor-pointer">
                          <div className="aspect-square rounded-2xl overflow-hidden mb-3 bg-stone-50">
                            <img 
                              src={product.imageUrl} 
                              alt={product.name} 
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                          </div>
                          <h4 className="font-bold text-gray-800 mb-1 group-hover:text-[#D97706] transition-colors">{product.name}</h4>
                          <p className="text-[#D97706] font-bold">₹{product.currentPrice.toLocaleString('en-IN')}</p>
                        </div>
                      ))
                    ) : (
                      <div className="col-span-full py-12 text-center text-stone-400">
                        No additional works listed in the digital showroom yet.
                      </div>
                    )}
                  </div>

                  <div className="p-8 bg-stone-50 border-t border-stone-100">
                    <button className="w-full py-4 bg-[#D97706] text-white rounded-2xl font-bold hover:bg-[#B45309] transition-all">
                      Visit Full Artisan Store
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Artisans;
