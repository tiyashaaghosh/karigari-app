
import React from 'react';
import { ArrowLeft, Trash2, Star, ShoppingBag, Bell } from 'lucide-react';
import { Product } from '../types';

interface WishlistProps {
  onBack: () => void;
  wishlistItems: Product[];
  onRemove: (productId: string) => void;
  onAddToCart: (product: Product) => void;
}

const Wishlist: React.FC<WishlistProps> = ({ onBack, wishlistItems, onRemove, onAddToCart }) => {
  return (
    <div className="bg-[#fdfcf8] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-start gap-8 mb-12">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mt-2"
          >
            <ArrowLeft size={20} />
            <span className="font-medium">Back</span>
          </button>
          
          <div>
            <h1 className="text-4xl font-serif font-bold text-[#D97706] mb-1">My Wishlist</h1>
            <p className="text-gray-500 text-lg">{wishlistItems.length} handcrafted treasures saved for later</p>
          </div>
        </div>

        {/* Grid */}
        {wishlistItems.length === 0 ? (
          <div className="py-24 text-center bg-white rounded-[3rem] border border-stone-100 shadow-sm">
            <Star size={64} className="text-stone-200 mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-gray-400">Your wishlist is empty</h2>
            <button onClick={onBack} className="mt-8 text-amber-600 font-bold border-b border-amber-600 pb-1">Discover Unique Crafts</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {wishlistItems.map((item) => (
              <div key={item.id} className="bg-white rounded-[2rem] overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow group">
                {/* Image Container */}
                <div className="relative aspect-[4/3]">
                  <img 
                    src={item.imageUrl} 
                    alt={item.name} 
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Out of Stock Badge */}
                  {!item.inStock && (
                    <div className="absolute top-4 left-4 bg-[#EF4444] text-white px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider">
                      Out of Stock
                    </div>
                  )}

                  {/* Trash Icon */}
                  <button 
                    onClick={() => onRemove(item.id)}
                    className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-md rounded-lg text-white hover:bg-[#EF4444] transition-colors shadow-sm"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                {/* Content */}
                <div className="p-8">
                  <h3 className="text-2xl font-serif font-bold text-gray-900 mb-1">{item.name}</h3>
                  <p className="text-gray-400 mb-4">by {item.artisanName}</p>
                  
                  <div className="inline-block px-3 py-1 bg-stone-50 border border-stone-100 rounded-full text-xs font-medium text-stone-600 mb-6">
                    {item.category}
                  </div>

                  <div className="flex items-center gap-1 text-amber-500 mb-4">
                    <Star size={16} fill="currentColor" />
                    <span className="text-gray-900 font-bold ml-1">{item.rating}</span>
                  </div>

                  <div className="flex items-baseline gap-3 mb-8">
                    <span className="text-2xl font-bold text-[#312E81]">₹{item.currentPrice.toLocaleString()}</span>
                    {item.originalPrice && item.originalPrice > item.currentPrice && (
                      <span className="text-gray-400 line-through text-lg">₹{item.originalPrice.toLocaleString()}</span>
                    )}
                  </div>

                  {/* Button */}
                  <button 
                    onClick={() => item.inStock && onAddToCart(item)}
                    className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg ${
                      item.inStock 
                        ? 'bg-gradient-to-r from-[#D97706] to-[#EAB308] text-white hover:from-[#B45309] hover:to-[#D97706] shadow-amber-200' 
                        : 'bg-[#F3E0B5] text-[#D97706] cursor-default'
                    }`}
                  >
                    {item.inStock ? (
                      <>
                        <ShoppingBag size={20} />
                        Add to Cart
                      </>
                    ) : (
                      <>
                        <Bell size={20} />
                        Notify When Available
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
