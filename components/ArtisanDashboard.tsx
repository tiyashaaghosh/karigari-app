
import React from 'react';
import { 
  Plus, ShoppingCart, TrendingUp, Users, Package, 
  ArrowRight, Star, Clock, AlertCircle, LayoutGrid, Globe, Trash2, Edit, Loader2
} from 'lucide-react';
import { Product } from '../types';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { doc, deleteDoc } from 'firebase/firestore';

interface ArtisanDashboardProps {
  onBack: () => void;
  onAddProduct: () => void;
  onViewOrders: () => void;
  onViewEarnings: () => void;
  products: Product[];
}

const ArtisanDashboard: React.FC<ArtisanDashboardProps> = ({ onAddProduct, onViewOrders, onViewEarnings, products }) => {
  const [deletingId, setDeletingId] = React.useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = React.useState<string | null>(null);

  const handleDelete = async (productId: string) => {
    setDeletingId(productId);
    try {
      await deleteDoc(doc(db, 'products', productId));
      setConfirmDeleteId(null);
    } catch (error) {
      console.error("Deletion failed:", error);
      handleFirestoreError(error, OperationType.DELETE, `products/${productId}`);
    } finally {
      setDeletingId(null);
    }
  };

  const stats = [
    { label: 'Total Sales', value: '₹42,500', icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Active Orders', value: '12', icon: ShoppingCart, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { label: 'In Inventory', value: products.reduce((sum, p) => sum + (p.stockQuantity || 0), 0), icon: Users, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Total Products', value: products.length, icon: Package, color: 'text-rose-600', bg: 'bg-rose-50' },
  ];

  return (
    <div className="min-h-screen bg-[#FDFCF8] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-serif font-bold text-[#312E81] mb-2">Artisan Console</h1>
            <p className="text-gray-500">Manage your heritage business and connect with global connoisseurs.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={onAddProduct}
              className="px-6 py-4 bg-[#D97706] text-white rounded-2xl font-bold flex items-center gap-2 shadow-xl shadow-amber-200 hover:bg-[#B45309] transition-all"
            >
              <Plus size={20} /> List Masterpiece
            </button>
            <button 
              onClick={onViewOrders}
              className="px-6 py-4 bg-indigo-50 text-[#312E81] border border-indigo-100 rounded-2xl font-bold flex items-center gap-2 hover:bg-indigo-100 transition-all"
            >
              <ShoppingCart size={20} /> Orders
            </button>
            <button 
              onClick={onViewEarnings}
              className="px-6 py-4 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-2xl font-bold flex items-center gap-2 hover:bg-emerald-100 transition-all"
            >
              <TrendingUp size={20} /> Financials
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-[2rem] border border-stone-100 shadow-sm flex items-center gap-5">
              <div className={`w-14 h-14 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center`}>
                <stat.icon size={28} />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main List */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-[2.5rem] border border-stone-100 p-8 shadow-sm">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                  <LayoutGrid size={24} className="text-amber-500" />
                  Live Marketplace Listings
                </h2>
                <div className="flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black uppercase tracking-wider">
                  <Globe size={12} /> Publicly Visible
                </div>
              </div>

              {products.length === 0 ? (
                <div className="py-24 text-center flex flex-col items-center">
                  <div className="w-20 h-20 bg-stone-50 rounded-full flex items-center justify-center text-stone-300 mb-6 border border-stone-100">
                    <Package size={40} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">No active listings</h3>
                  <p className="text-gray-400 font-medium max-w-xs mx-auto mb-10 text-sm">
                    Your collection is currently empty. Start your journey by showcasing your first creation.
                  </p>
                  <button 
                    onClick={onAddProduct}
                    className="px-8 py-3 bg-amber-100 text-amber-700 rounded-xl font-bold hover:bg-amber-200 transition-all"
                  >
                    Upload My First Masterpiece
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {products.map((p) => (
                    <div key={p.id} className="flex items-center gap-6 p-5 rounded-3xl hover:bg-stone-50 transition-all border border-transparent hover:border-stone-100 group">
                      <div className="w-24 h-24 rounded-2xl overflow-hidden shadow-sm border border-stone-100">
                        <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-lg font-bold text-[#312E81]">{p.name}</h3>
                          {p.artisanName === 'Verified Master' && (
                            <span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-[8px] font-black uppercase rounded">Live Now</span>
                          )}
                        </div>
                        <div className="flex items-center gap-4 text-xs font-medium text-gray-500">
                          <span className="flex items-center gap-1"><Star size={12} className="text-amber-400 fill-amber-400" /> {p.rating}</span>
                          <span className="w-1 h-1 bg-stone-200 rounded-full"></span>
                          <span>{p.category}</span>
                          <span className="w-1 h-1 bg-stone-200 rounded-full"></span>
                          <span className={`font-bold ${p.stockQuantity > 0 ? 'text-gray-900' : 'text-red-500'}`}>Stock: {p.stockQuantity}</span>
                          <span className="w-1 h-1 bg-stone-200 rounded-full"></span>
                          <span className="text-emerald-600 font-bold">₹{p.currentPrice.toLocaleString()}</span>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <button className="px-5 py-2.5 bg-[#312E81] text-white rounded-xl text-xs font-bold hover:bg-indigo-900 transition-all opacity-0 group-hover:opacity-100">Analytics</button>
                        <div className="flex gap-2">
                          {confirmDeleteId === p.id ? (
                            <div className="flex gap-1 animate-in fade-in slide-in-from-right-2">
                              <button 
                                onClick={() => handleDelete(p.id)}
                                disabled={deletingId === p.id}
                                className="px-3 py-2.5 bg-rose-500 text-white rounded-xl text-[10px] font-black uppercase hover:bg-rose-600 transition-all flex items-center gap-1"
                              >
                                {deletingId === p.id ? <Loader2 className="animate-spin" size={12} /> : 'Confirm'}
                              </button>
                              <button 
                                onClick={() => setConfirmDeleteId(null)}
                                className="px-3 py-2.5 bg-stone-100 text-stone-600 rounded-xl text-[10px] font-black uppercase hover:bg-stone-200"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <>
                              <button className="flex-1 px-3 py-2.5 bg-white border border-stone-200 rounded-xl text-xs font-bold hover:bg-stone-50 transition-all flex items-center justify-center gap-1">
                                <Edit size={14} /> Edit
                              </button>
                              <button 
                                onClick={() => setConfirmDeleteId(p.id)}
                                className="px-3 py-2.5 border border-stone-100 text-rose-500 hover:bg-rose-50 rounded-xl transition-all flex items-center justify-center"
                                title="Delete Piece"
                              >
                                <Trash2 size={16} />
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Activity Sidebar */}
          <div className="space-y-8">
            <div className="bg-white rounded-[2.5rem] p-8 border border-stone-100 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 mb-8 flex items-center justify-between">
                <span className="flex items-center gap-2"><Clock size={20} className="text-indigo-600" /> Recent Sales</span>
                <span className="text-emerald-600 text-xs">+12%</span>
              </h3>
              <div className="space-y-8">
                {[1, 2, 3].map((_, i) => (
                  <div key={i} className="flex gap-4 relative">
                    {i !== 2 && <div className="absolute left-5 top-10 bottom-[-24px] w-px bg-stone-100"></div>}
                    <div className="w-10 h-10 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 font-black text-[10px] z-10">
                      {['RK', 'AS', 'MD'][i]}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold text-gray-800">New acquisition by {['Rajesh K.', 'Amit S.', 'Meena D.'][i]}</p>
                      <p className="text-xs text-gray-400 font-medium">Verified Payment • {i + 1} hr{i > 0 ? 's' : ''} ago</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-amber-50 p-8 rounded-[2.5rem] border border-amber-100 relative overflow-hidden group">
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-amber-200/20 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-700"></div>
              <h3 className="text-sm font-black uppercase tracking-[0.2em] text-amber-900 mb-6 flex items-center gap-2">
                <AlertCircle size={18} className="text-amber-600" /> Intelligence
              </h3>
              <p className="text-sm text-amber-800 leading-relaxed italic mb-8 relative z-10">
                "Connoisseurs in <strong>Japan</strong> and <strong>Italy</strong> are actively searching for organic indigo dyes. We suggest tagging your next listing with 'Sustainable Indigo'."
              </p>
              <button className="w-full py-4 bg-white text-amber-600 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-amber-200 hover:bg-amber-100 transition-all shadow-sm">
                Market Sentiment Report
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArtisanDashboard;
