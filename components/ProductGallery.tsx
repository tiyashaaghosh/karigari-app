
import React from 'react';
import { ShoppingBag, Star, Heart, ArrowRight, Eye } from 'lucide-react';
import { Product } from '../types';

interface ProductGalleryProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onAddToWishlist: (product: Product) => void;
}

const ProductGallery: React.FC<ProductGalleryProps> = ({ products, onAddToCart, onAddToWishlist }) => {
  return (
    <section id="public-gallery" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-amber-50 rounded-full blur-3xl opacity-50"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-block px-3 py-1 bg-[#312E81]/5 text-[#312E81] text-[10px] font-black uppercase tracking-[0.3em] rounded-md mb-4">
              Curated Masterpieces
            </div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900">
              Heritage <span className="text-[#D97706]">Storefront</span>
            </h2>
          </div>
          <p className="text-gray-500 max-w-md text-sm leading-relaxed font-medium italic border-l-2 border-amber-200 pl-6">
            Explore the latest creations from across the Indian sub-continent. Every purchase directly empowers an artisan community.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product) => (
            <div 
              key={product.id} 
              className="group bg-white rounded-[2rem] border border-stone-100 hover:border-amber-200 hover:shadow-2xl hover:shadow-amber-100/20 transition-all duration-500 overflow-hidden flex flex-col"
            >
              {/* Product Image Area */}
              <div className="relative aspect-[4/5] overflow-hidden bg-stone-50">
                <img 
                  src={product.imageUrl} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                
                {/* Overlay Controls */}
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                  <button 
                    onClick={() => onAddToWishlist(product)}
                    className="p-3 bg-white text-gray-900 rounded-full shadow-lg hover:bg-amber-500 hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-300"
                  >
                    <Heart size={20} />
                  </button>
                  <button className="p-3 bg-white text-gray-900 rounded-full shadow-lg hover:bg-amber-500 hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-500">
                    <Eye size={20} />
                  </button>
                </div>

                {/* Stock Badge */}
                {!product.inStock && (
                  <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest">
                    Sold Out
                  </div>
                )}
                
                {product.artisanName === 'Verified Master' && (
                  <div className="absolute top-4 right-4 bg-emerald-500 text-white px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest flex items-center gap-1 shadow-md">
                    <Star size={10} fill="currentColor" /> New Listing
                  </div>
                )}
              </div>

              {/* Product Info */}
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-black uppercase tracking-widest text-stone-400">{product.category}</span>
                  <div className="flex items-center gap-1 text-amber-500 text-xs font-bold">
                    <Star size={12} fill="currentColor" /> {product.rating}
                  </div>
                </div>
                
                <h3 className="text-lg font-bold text-[#312E81] mb-1 group-hover:text-[#D97706] transition-colors">{product.name}</h3>
                <p className="text-xs text-stone-500 font-medium italic mb-6">by {product.artisanName}</p>
                
                <div className="mt-auto flex items-center justify-between pt-4 border-t border-stone-50">
                  <div className="flex flex-col">
                    <span className="text-xl font-bold text-gray-900">₹{product.currentPrice.toLocaleString()}</span>
                    {product.originalPrice > product.currentPrice && (
                      <span className="text-xs text-stone-300 line-through font-medium">₹{product.originalPrice.toLocaleString()}</span>
                    )}
                  </div>
                  
                  <button 
                    onClick={() => onAddToCart(product)}
                    disabled={!product.inStock}
                    className={`p-4 rounded-2xl transition-all flex items-center justify-center ${
                      product.inStock 
                      ? 'bg-[#312E81] text-white hover:bg-amber-600 shadow-lg shadow-indigo-100' 
                      : 'bg-stone-100 text-stone-300 cursor-not-allowed'
                    }`}
                  >
                    <ShoppingBag size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <button className="px-10 py-5 bg-white border-2 border-stone-100 text-[#312E81] rounded-2xl font-bold text-sm uppercase tracking-[0.2em] hover:border-amber-500 hover:text-amber-500 transition-all flex items-center gap-3 mx-auto group">
            Browse Entire Collection <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductGallery;
