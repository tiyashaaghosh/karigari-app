
import React, { useState, useEffect } from 'react';
import { ShoppingCart, Package, ExternalLink, Clock, CheckCircle2, ChevronRight, Filter } from 'lucide-react';
import { db, auth, handleFirestoreError, OperationType } from '../firebase';
import { collection, query, where, onSnapshot, orderBy, doc, updateDoc } from 'firebase/firestore';
import { Order } from '../types';

interface ArtisanOrdersProps {
  isDemoMode?: boolean;
}

const ArtisanOrders: React.FC<ArtisanOrdersProps> = ({ isDemoMode }) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'pending' | 'shipped' | 'delivered'>('all');

  const artisanId = isDemoMode ? 'demo-artisan-id' : auth.currentUser?.uid;

  useEffect(() => {
    if (!artisanId && !isDemoMode) return;

    const q = query(
      collection(db, 'orders'),
      where('artisanIds', 'array-contains', artisanId),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const ordersData = snapshot.docs.map(doc => ({
        ...doc.data(),
        id: doc.id
      })) as Order[];
      setOrders(ordersData);
      setLoading(false);
    }, (error) => {
      console.error("Firestore onSnapshot error (Orders):", error);
      handleFirestoreError(error, OperationType.GET, 'orders');
      setLoading(false);
    });

    return () => unsubscribe();
  }, [artisanId]);

  const updateOrderStatus = async (orderId: string, newStatus: Order['status']) => {
    try {
      await updateDoc(doc(db, 'orders', orderId), { status: newStatus });
    } catch (err) {
      console.error(err);
    }
  };

  const filteredOrders = orders.filter(o => {
    if (filter === 'all') return true;
    return o.status === filter;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-stone-100 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Order Management</h2>
          <p className="text-sm text-gray-500">Track and fulfill your heritage masterpieces.</p>
        </div>
        
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
          {(['all', 'pending', 'shipped', 'delivered'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-xl text-xs font-bold capitalize transition-all border ${
                filter === f 
                ? 'bg-[#312E81] text-white border-[#312E81]' 
                : 'bg-white text-gray-500 border-gray-100 hover:border-indigo-200'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="bg-white rounded-[2.5rem] border border-stone-100 p-16 text-center shadow-sm">
          <div className="w-20 h-20 bg-stone-50 rounded-full flex items-center justify-center mx-auto mb-6 text-stone-300">
            <ShoppingCart size={40} />
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">No orders found</h3>
          <p className="text-gray-500 max-w-xs mx-auto italic">Keep sharing your story. New collectors will discover your craft soon.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {filteredOrders.map((order) => (
            <div key={order.id} className="bg-white rounded-[2.5rem] border border-stone-100 p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex flex-col lg:flex-row justify-between gap-8">
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-6">
                    <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border border-indigo-100">
                      #{order.id.slice(-6).toUpperCase()}
                    </span>
                    <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border ${
                      order.status === 'delivered' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                      order.status === 'shipped' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                      'bg-amber-50 text-amber-700 border-amber-100'
                    }`}>
                      {order.status}
                    </span>
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest flex items-center gap-1">
                      <Clock size={12} /> {new Date(order.createdAt?.seconds * 1000).toLocaleDateString()}
                    </span>
                  </div>

                  <div className="space-y-4">
                    {order.items.filter(item => item.artisanId === artisanId).map((item, idx) => (
                      <div key={idx} className="flex items-center gap-4 group">
                        <div className="w-16 h-16 rounded-2xl overflow-hidden bg-stone-100 border border-stone-50 flex-shrink-0">
                          <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                        </div>
                        <div>
                          <p className="font-bold text-gray-900 leading-tight mb-1">{item.name}</p>
                          <p className="text-xs text-gray-500">Qty: {item.quantity} × ₹{item.currentPrice.toLocaleString()}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:w-64 border-t lg:border-t-0 lg:border-l border-stone-100 pt-6 lg:pt-0 lg:pl-10 flex flex-col justify-between">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Total Earnings</p>
                    <p className="text-3xl font-bold text-[#312E81]">
                      ₹{order.items
                        .filter(item => item.artisanId === artisanId)
                        .reduce((sum, item) => sum + (item.currentPrice * item.quantity), 0)
                        .toLocaleString()}
                    </p>
                  </div>

                  <div className="mt-8 space-y-2">
                    {order.status === 'pending' && (
                      <button 
                        onClick={() => updateOrderStatus(order.id, 'shipped')}
                        className="w-full py-4 bg-[#312E81] text-white rounded-2xl text-xs font-bold shadow-lg hover:bg-[#252362] transition-all flex items-center justify-center gap-2"
                      >
                        <Package size={16} /> Mark as Shipped
                      </button>
                    )}
                    {order.status === 'shipped' && (
                      <button 
                        onClick={() => updateOrderStatus(order.id, 'delivered')}
                        className="w-full py-4 bg-emerald-600 text-white rounded-2xl text-xs font-bold shadow-lg hover:bg-emerald-700 transition-all flex items-center justify-center gap-2"
                      >
                        <CheckCircle2 size={16} /> Confirm Delivery
                      </button>
                    )}
                    <button className="w-full py-4 bg-stone-50 text-gray-500 rounded-2xl text-xs font-bold border border-stone-100 hover:bg-stone-100 transition-all">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ArtisanOrders;
