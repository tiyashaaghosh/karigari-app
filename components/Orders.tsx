
import React from 'react';
import { Package, ChevronRight, Clock, CheckCircle, ArrowLeft } from 'lucide-react';

interface OrdersProps {
  onBack: () => void;
}

const Orders: React.FC<OrdersProps> = ({ onBack }) => {
  // Mock orders for demo
  const orders = [
    {
      id: 'ORD-2024-001',
      date: 'April 20, 2024',
      status: 'Delivered',
      total: 4500,
      items: [
        { name: 'Kashmiri Silk Saree', price: 4500, image: 'https://images.unsplash.com/photo-1583391733956-6c782764b7e4?auto=format&fit=crop&q=80&w=200' }
      ]
    },
    {
      id: 'ORD-2024-002',
      date: 'April 25, 2024',
      status: 'Processing',
      total: 1200,
      items: [
        { name: 'Blue Pottery Vase', price: 1200, image: 'https://images.unsplash.com/photo-1612196808214-b9e1d614e380?auto=format&fit=crop&q=80&w=200' }
      ]
    }
  ];

  return (
    <div className="bg-[#fdfcf8] min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors mb-8 group"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          <span className="font-medium">Continue Shopping</span>
        </button>

        <div className="flex items-center gap-3 mb-10">
          <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center text-amber-600">
            <Package size={24} />
          </div>
          <h1 className="text-3xl font-serif font-bold text-gray-900">My Orders</h1>
        </div>

        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order.id} className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Order ID</p>
                  <p className="font-bold text-[#312E81]">{order.id}</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Date</p>
                  <p className="font-bold text-gray-700">{order.date}</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Status</p>
                  <div className={`flex items-center gap-1.5 font-bold text-sm ${order.status === 'Delivered' ? 'text-green-600' : 'text-amber-600'}`}>
                    {order.status === 'Delivered' ? <CheckCircle size={16} /> : <Clock size={16} />}
                    {order.status}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Total Amount</p>
                  <p className="font-bold text-gray-900 text-lg">₹{order.total.toLocaleString()}</p>
                </div>
              </div>

              <div className="border-t border-gray-50 pt-6">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-16 h-16 rounded-xl object-cover border border-gray-100"
                    />
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900">{item.name}</h3>
                      <p className="text-sm text-gray-500">Premium Handcrafted Piece</p>
                    </div>
                    <button className="p-2 text-gray-400 hover:text-[#D97706] transition-colors rounded-full hover:bg-amber-50">
                      <ChevronRight size={20} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {orders.length === 0 && (
          <div className="text-center py-20 bg-white rounded-[3rem] border-2 border-dashed border-gray-100">
            <Package size={48} className="mx-auto text-gray-200 mb-4" />
            <p className="text-gray-400 font-medium">You haven't placed any orders yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
