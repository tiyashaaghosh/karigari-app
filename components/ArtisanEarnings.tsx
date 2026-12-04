
import React, { useState, useEffect } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, PieChart, Pie, Cell 
} from 'recharts';
import { TrendingUp, ShoppingBag, Users, DollarSign, ArrowUpRight, Calendar, Download, Clock } from 'lucide-react';
import { db, auth, handleFirestoreError, OperationType } from '../firebase';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { Order, DailyEarning } from '../types';

const COLORS = ['#312E81', '#4F46E5', '#818CF8', '#C7D2FE'];

interface ArtisanEarningsProps {
  isDemoMode?: boolean;
}

const ArtisanEarnings: React.FC<ArtisanEarningsProps> = ({ isDemoMode }) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [chartData, setChartData] = useState<DailyEarning[]>([]);

  const artisanId = isDemoMode ? 'demo-artisan-id' : auth.currentUser?.uid;

  useEffect(() => {
    if (!artisanId && !isDemoMode) return;

    const q = query(
      collection(db, 'orders'),
      where('artisanIds', 'array-contains', artisanId)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const ordersData = snapshot.docs.map(doc => ({
        ...doc.data(),
        id: doc.id
      })) as Order[];
      setOrders(ordersData);
      
      // Process chart data (last 7 days)
      const last7Days: Record<string, DailyEarning> = {};
      const now = new Date();
      for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(now.getDate() - i);
        const dateStr = d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
        last7Days[dateStr] = { date: dateStr, amount: 0, orderCount: 0 };
      }

      ordersData.forEach(order => {
        // Robust date parsing
        let date: Date;
        if (order.createdAt?.seconds) {
          date = new Date(order.createdAt.seconds * 1000);
        } else if (order.createdAt instanceof Date) {
          date = order.createdAt;
        } else if (typeof order.createdAt === 'string') {
          date = new Date(order.createdAt);
        } else {
          return;
        }

        const dateStr = date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
        
        if (last7Days[dateStr]) {
          const artisanEarnings = order.items
            .filter(item => item.artisanId === artisanId)
            .reduce((sum, item) => sum + (item.currentPrice * item.quantity), 0);
          
          last7Days[dateStr].amount += artisanEarnings;
          last7Days[dateStr].orderCount += 1;
        }
      });

      // Add demo data if empty and in demo mode
      if (isDemoMode && ordersData.length === 0) {
        Object.keys(last7Days).forEach((key, idx) => {
          last7Days[key].amount = 5000 + (Math.random() * 15000);
          last7Days[key].orderCount = Math.floor(Math.random() * 5) + 1;
        });
      }

      setChartData(Object.values(last7Days));
      setLoading(false);
    }, (error) => {
      console.error("Firestore onSnapshot error (Earnings):", error);
      handleFirestoreError(error, OperationType.GET, 'orders');
      setLoading(false);
    });

    return () => unsubscribe();
  }, [artisanId]);

  const totalRevenue = isDemoMode && orders.length === 0 ? 145000 : orders.reduce((sum, order) => {
    return sum + order.items
      .filter(item => item.artisanId === artisanId)
      .reduce((s, i) => s + (i.currentPrice * i.quantity), 0);
  }, 0);

  const pendingRevenue = isDemoMode && orders.length === 0 ? 24500 : orders
    .filter(o => o.status !== 'delivered')
    .reduce((sum, order) => {
      return sum + order.items
        .filter(item => item.artisanId === artisanId)
        .reduce((s, i) => s + (i.currentPrice * i.quantity), 0);
    }, 0);

  const totalSales = isDemoMode && orders.length === 0 ? 42 : orders.reduce((sum, order) => {
    return sum + order.items
      .filter(item => item.artisanId === artisanId)
      .reduce((s, i) => s + i.quantity, 0);
  }, 0);

  const activeCollectors = isDemoMode && orders.length === 0 ? 12 : orders.length;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-serif font-bold text-[#312E81]">Financial Overview</h2>
          <p className="text-gray-500">Intelligent insights for your artisan business growth.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-white border border-stone-100 rounded-2xl text-sm font-bold text-gray-700 shadow-sm hover:shadow-md transition-all">
          <Download size={18} /> Export Report
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Revenue', value: `₹${totalRevenue.toLocaleString()}`, trend: '+12%', icon: DollarSign, color: 'emerald' },
          { label: 'Total Sales', value: totalSales, trend: '+5%', icon: ShoppingBag, color: 'indigo' },
          { label: 'Pending Payouts', value: `₹${pendingRevenue.toLocaleString()}`, trend: 'Processing', icon: Clock, color: 'amber' },
          { label: 'Active Collectors', value: activeCollectors, trend: '+2', icon: Users, color: 'blue' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-stone-100 shadow-sm hover:shadow-md transition-all group">
            <div className={`w-12 h-12 rounded-2xl mb-6 flex items-center justify-center bg-${stat.color}-50 text-${stat.color}-600 group-hover:scale-110 transition-transform`}>
              <stat.icon size={24} />
            </div>
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">{stat.label}</p>
            <div className="flex items-end justify-between">
              <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
              <span className={`text-[10px] font-bold px-2 py-1 rounded-lg ${stat.color === 'amber' ? 'bg-amber-50 text-amber-600' : 'bg-emerald-50 text-emerald-600'}`}>
                {stat.trend}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Revenue Chart */}
        <div className="lg:col-span-2 bg-white p-10 rounded-[3rem] border border-stone-100 shadow-sm">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h3 className="text-lg font-bold text-gray-900">Revenue Trends</h3>
              <p className="text-xs text-gray-400">Daily performance over the last 7 days</p>
            </div>
            <div className="flex items-center gap-2 bg-stone-50 p-1.5 rounded-xl border border-stone-100">
               <button className="px-3 py-1.5 bg-white shadow-sm rounded-lg text-[10px] font-black uppercase tracking-wider text-indigo-600">Daily</button>
               <button className="px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider text-gray-400">Weekly</button>
            </div>
          </div>
          
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4F46E5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                <XAxis 
                  dataKey="date" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#9CA3AF', fontSize: 10, fontWeight: 700}}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#9CA3AF', fontSize: 10, fontWeight: 700}}
                  tickFormatter={(val) => `₹${val/1000}k`}
                />
                <Tooltip 
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', padding: '12px'}}
                  cursor={{stroke: '#4F46E5', strokeWidth: 2}}
                />
                <Area 
                  type="monotone" 
                  dataKey="amount" 
                  stroke="#4F46E5" 
                  strokeWidth={4} 
                  fillOpacity={1} 
                  fill="url(#colorAmount)" 
                  name="Earnings (₹)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Breakdown or Payout Card */}
        <div className="bg-[#312E81] p-10 rounded-[3rem] shadow-xl text-white relative overflow-hidden flex flex-col justify-between">
           <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
           
           <div>
             <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-8 border border-white/20 backdrop-blur-sm">
                <TrendingUp size={28} className="text-amber-400" />
             </div>
             <h3 className="text-2xl font-serif font-bold mb-2">Heritage Payouts</h3>
             <p className="text-indigo-200 text-xs leading-relaxed mb-10 max-w-[200px]">
               Direct settlements to your verified bank account occur every 24 hours.
             </p>

             <div className="space-y-6">
                <div>
                   <p className="text-[10px] font-black uppercase tracking-widest text-indigo-300 mb-1">Available for Payout</p>
                   <p className="text-4xl font-bold">₹{totalRevenue.toLocaleString()}</p>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
                  <ArrowUpRight size={14} /> ₹2,100 collected today
                </div>
             </div>
           </div>

           <button className="w-full py-5 bg-white text-[#312E81] rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-stone-50 transition-all shadow-lg active:scale-95 mt-10">
              Initiate Fast Payout
           </button>
        </div>
      </div>
    </div>
  );
};

export default ArtisanEarnings;
