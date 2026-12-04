
import React, { useState } from 'react';
import { ArrowLeft, ShieldCheck, Truck, CreditCard, CheckCircle2, Loader2, Landmark } from 'lucide-react';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import { collection, addDoc, serverTimestamp, doc, updateDoc, increment, setDoc } from 'firebase/firestore';
import { CartItem } from '../types';

interface CheckoutProps {
  onBack: () => void;
  onComplete: () => void;
  cartItems: CartItem[];
  totalAmount: number;
  isDemoMode?: boolean;
}

const Checkout: React.FC<CheckoutProps> = ({ onBack, onComplete, cartItems, totalAmount, isDemoMode }) => {
  const [step, setStep] = useState<'shipping' | 'payment' | 'success'>('shipping');
  const [loading, setLoading] = useState(false);

  const handleNext = async () => {
    if (step === 'shipping') setStep('payment');
    else if (step === 'payment') {
      setLoading(true);
      try {
        if (!isDemoMode && !auth.currentUser) throw new Error('Must be logged in to checkout');

        const artisanIds = Array.from(new Set(cartItems.map(item => item.artisanId)));
        const userId = isDemoMode ? 'demo-user-id' : auth.currentUser?.uid;

        // Pre-generate order ID
        const ordersRef = collection(db, 'orders');
        const newOrderRef = doc(ordersRef);
        const orderId = newOrderRef.id;
        
        const orderData = {
          id: orderId,
          userId: userId,
          items: cartItems,
          totalAmount,
          status: 'pending',
          createdAt: serverTimestamp(),
          artisanIds
        };

        await setDoc(newOrderRef, orderData);

        // Update inventory for each product
        for (const item of cartItems) {
          const productRef = doc(db, 'products', item.id);
          await updateDoc(productRef, {
            stockQuantity: increment(-item.quantity),
            inStock: item.stockQuantity - item.quantity > 0
          });
        }

        setStep('success');
      } catch (error) {
        console.error("Order creation failed:", error);
        handleFirestoreError(error, OperationType.WRITE, 'orders');
      } finally {
        setLoading(false);
      }
    }
  };

  if (step === 'success') {
    return (
      <div className="min-h-screen bg-[#FDFCF8] flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center animate-in zoom-in duration-500">
          <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg">
            <CheckCircle2 size={64} />
          </div>
          <h1 className="text-4xl font-serif font-bold text-[#312E81] mb-4">Order Placed!</h1>
          <p className="text-gray-500 mb-10 leading-relaxed">
            Your support helps preserve Indian heritage. The artisan has been notified and will begin preparing your treasure.
          </p>
          <button 
            onClick={onComplete}
            className="w-full py-5 bg-[#D97706] text-white rounded-2xl font-bold text-lg shadow-xl shadow-amber-200 hover:bg-[#B45309] transition-all"
          >
            Continue Discovery
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFCF8] py-12 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-12"
        >
          <ArrowLeft size={18} /> <span className="text-sm font-medium">Back to Cart</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Main Form */}
          <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-xl border border-stone-100">
            <div className="flex items-center gap-3 mb-10">
               {step === 'shipping' ? <Truck size={24} className="text-amber-500" /> : <CreditCard size={24} className="text-amber-500" />}
               <h2 className="text-2xl font-bold text-gray-900 capitalize">{step} Details</h2>
            </div>

            <div className="space-y-6">
              {step === 'shipping' ? (
                <>
                  <input type="text" placeholder="Full Name" className="w-full px-4 py-4 bg-stone-50 rounded-xl outline-none border border-stone-100" />
                  <input type="text" placeholder="Shipping Address" className="w-full px-4 py-4 bg-stone-50 rounded-xl outline-none border border-stone-100" />
                  <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="City" className="w-full px-4 py-4 bg-stone-50 rounded-xl outline-none border border-stone-100" />
                    <input type="text" placeholder="PIN Code" className="w-full px-4 py-4 bg-stone-50 rounded-xl outline-none border border-stone-100" />
                  </div>
                </>
              ) : (
                <>
                  <div className="p-4 bg-stone-50 rounded-xl border border-stone-100 flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <CreditCard size={20} className="text-gray-400" />
                      <span className="text-sm font-bold text-gray-700">Credit / Debit Card</span>
                    </div>
                    <div className="w-4 h-4 rounded-full border-4 border-amber-500"></div>
                  </div>
                  <input type="text" placeholder="Card Number" className="w-full px-4 py-4 bg-stone-50 rounded-xl outline-none border border-stone-100" />
                  <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="MM/YY" className="w-full px-4 py-4 bg-stone-50 rounded-xl outline-none border border-stone-100" />
                    <input type="password" placeholder="CVV" className="w-full px-4 py-4 bg-stone-50 rounded-xl outline-none border border-stone-100" />
                  </div>
                </>
              )}

              <button 
                onClick={handleNext}
                disabled={loading}
                className="w-full py-5 bg-[#312E81] text-white rounded-2xl font-bold text-lg mt-8 flex items-center justify-center gap-2"
              >
                {loading ? <Loader2 className="animate-spin" /> : (step === 'shipping' ? 'Next: Payment' : 'Complete Purchase')}
              </button>
            </div>
          </div>

          {/* Side Summary */}
          <div className="space-y-8">
            <div className="bg-[#FAF9F6] p-8 rounded-[2rem] border border-stone-100">
               <h3 className="text-lg font-bold text-gray-900 mb-6">Order Summary</h3>
               <div className="space-y-4 text-sm font-medium text-gray-500">
                  <div className="flex justify-between"><span>Subtotal</span> <span className="text-gray-900">₹{totalAmount.toLocaleString()}</span></div>
                  <div className="flex justify-between"><span>Shipping</span> <span className="text-emerald-600">Free</span></div>
                  <div className="pt-4 border-t border-stone-200 flex justify-between text-lg font-bold text-[#312E81]">
                    <span>Total</span> <span>₹{totalAmount.toLocaleString()}</span>
                  </div>
               </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-emerald-50 rounded-2xl border border-emerald-100 text-emerald-700">
              <ShieldCheck className="flex-shrink-0" size={24} />
              <div>
                <p className="text-sm font-bold">100% Secure Payment</p>
                <p className="text-xs">Your data is encrypted and processed via secure gateways.</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 text-stone-400 text-xs px-2">
              <Landmark size={14} /> Artisan authenticity guaranteed for every order.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
