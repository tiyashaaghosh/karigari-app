
import React from 'react';
import { ArrowLeft, Trash2, Plus, Minus, Gift, CheckCircle2, ShieldCheck, ShoppingCart as CartIcon } from 'lucide-react';
import { CartItem } from '../types';

interface CartProps {
  onBack: () => void;
  onCheckout: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemove: (productId: string) => void;
}

const Cart: React.FC<CartProps> = ({ onBack, onCheckout, cartItems, onUpdateQuantity, onRemove }) => {
  const subtotal = cartItems.reduce((acc, item) => acc + (item.currentPrice * item.quantity), 0);
  const shipping = cartItems.length > 0 ? 250 : 0;
  const total = subtotal + shipping;

  return (
    <div className="bg-[#fdfcf8] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-start gap-8 mb-12">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mt-2"
          >
            <ArrowLeft size={20} />
            <span className="font-medium">Back</span>
          </button>
          
          <div>
            <h1 className="text-4xl font-serif font-bold text-[#D97706] mb-1">Shopping Cart</h1>
            <p className="text-gray-500 text-lg">{cartItems.length} handcrafted items in your cart</p>
          </div>
        </div>

        {cartItems.length === 0 ? (
          <div className="py-24 text-center bg-white rounded-[3rem] border border-stone-100 shadow-sm">
            <CartIcon size={64} className="text-stone-200 mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-gray-400">Your cart is empty</h2>
            <button onClick={onBack} className="mt-8 text-amber-600 font-bold border-b border-amber-600 pb-1">Start Exploring Crafts</button>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-12">
            <div className="flex-1 space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="bg-white rounded-2xl p-6 flex items-start gap-6 border border-stone-100 shadow-sm">
                  <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-xl overflow-hidden flex-shrink-0 bg-stone-200">
                    <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-1">{item.name}</h3>
                        <p className="text-gray-400 text-sm mb-2">by {item.artisanName}</p>
                        <div className="inline-block px-2 py-0.5 bg-stone-100 rounded-md text-[10px] font-bold text-stone-600 uppercase tracking-wider mb-4">
                          {item.category}
                        </div>
                      </div>
                      <button 
                        onClick={() => onRemove(item.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                    <div className="flex justify-between items-end mt-4">
                      <div className="flex items-center bg-stone-50 border border-stone-100 rounded-lg p-1">
                        <button 
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-900"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-10 text-center font-bold text-gray-900">{item.quantity}</span>
                        <button 
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-900"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <div className="text-2xl font-bold text-[#312E81]">₹{(item.currentPrice * item.quantity).toLocaleString()}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:w-96">
              <div className="bg-white rounded-[2.5rem] p-8 border border-stone-100 shadow-xl sticky top-32">
                <h2 className="text-2xl font-bold text-gray-900 mb-8">Order Summary</h2>
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-gray-600"><span>Subtotal</span> <span className="font-bold text-gray-900">₹{subtotal.toLocaleString()}</span></div>
                  <div className="flex justify-between text-gray-600"><span>Shipping</span> <span className="font-bold text-gray-900">₹{shipping.toLocaleString()}</span></div>
                </div>
                <div className="pt-6 border-t border-stone-100 mb-10">
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold text-gray-900">Total</span>
                    <span className="text-2xl font-bold text-[#312E81]">₹{total.toLocaleString()}</span>
                  </div>
                </div>
                <button 
                  onClick={onCheckout}
                  className="w-full py-5 bg-gradient-to-r from-[#D97706] to-[#EAB308] text-white rounded-xl font-bold text-lg shadow-xl shadow-amber-200 hover:from-[#B45309] transition-all"
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
