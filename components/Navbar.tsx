
import React from 'react';
import { Search, Heart, ShoppingBag, User, LogOut, LayoutDashboard, Settings } from 'lucide-react';

interface NavbarProps {
  onWishlistClick: () => void;
  onCartClick: () => void;
  onSignInClick: () => void;
  onJoinClick: () => void;
  onAiToolsClick: () => void;
  onDashboardClick: () => void;
  onEditProfileClick: () => void;
  onLogout: () => void;
  onExploreArtisansClick: () => void;
  onProductsClick: () => void;
  onOrdersClick: () => void;
  onEarningsClick: () => void;
  onAddProductClick: () => void;
  currentView: string;
  isLoggedIn: boolean;
  userRole: 'user' | 'artisan' | 'admin' | null;
  cartCount: number;
}

const Navbar: React.FC<NavbarProps> = ({ 
  onWishlistClick, onCartClick, onSignInClick, onJoinClick, onAiToolsClick, 
  onDashboardClick, onEditProfileClick, onLogout, 
  onExploreArtisansClick, onProductsClick, onOrdersClick, onEarningsClick, onAddProductClick,
  currentView, isLoggedIn, userRole, cartCount 
}) => {
  return (
    <nav className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.location.reload()}>
            <div className="w-10 h-10 bg-[#D97706] rounded-full flex items-center justify-center text-white">
              <span className="font-serif font-bold text-xl">K</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-serif font-bold text-[#D97706] tracking-tight">Karigari</span>
              <span className="text-[10px] uppercase tracking-widest text-gray-500 bg-gray-100 px-1 rounded self-start">
                {userRole === 'artisan' ? 'Artisan Hub' : 'Heritage Store'}
              </span>
            </div>
          </div>

          {/* Nav Links */}
          <div className="hidden lg:flex items-center space-x-8 text-gray-600 font-medium text-sm">
            <a href="#" onClick={(e) => {e.preventDefault(); window.location.reload()}} className="hover:text-[#D97706] transition-colors">Home</a>
            
            <button onClick={onExploreArtisansClick} className="hover:text-[#D97706] transition-colors">Explore Artisans</button>
            <button onClick={onProductsClick} className="hover:text-[#D97706] transition-colors">Products</button>
            
            {isLoggedIn && userRole === 'user' && (
              <button onClick={onOrdersClick} className="hover:text-[#D97706] transition-colors">Orders</button>
            )}

            <button onClick={onAiToolsClick} className="hover:text-[#D97706] transition-colors flex items-center gap-1">
              <span className="bg-amber-100 text-amber-700 rounded-full p-0.5"><Search size={12} /></span>
              AI Tools
            </button>

            {isLoggedIn && userRole === 'artisan' && (
              <div className="flex items-center space-x-6">
                <button 
                  onClick={onDashboardClick} 
                  className={`flex items-center gap-1.5 transition-all ${currentView === 'artisan-dashboard' ? 'text-[#312E81] font-bold' : 'text-gray-500 hover:text-[#312E81]'}`}
                >
                  <LayoutDashboard size={16} /> Dashboard
                </button>
                <button 
                  onClick={onAddProductClick}
                  className={`flex items-center gap-1.5 transition-all ${currentView === 'product-upload' ? 'text-[#312E81] font-bold' : 'text-gray-500 hover:text-[#312E81]'}`}
                >
                  <ShoppingBag size={16} /> Add Product
                </button>
                <button 
                  onClick={onOrdersClick} 
                  className={`flex items-center gap-1.5 transition-all ${currentView === 'artisan-orders' ? 'text-[#312E81] font-bold' : 'text-gray-500 hover:text-[#312E81]'}`}
                >
                  <ShoppingBag size={16} /> Manage Orders
                </button>
                <button 
                  onClick={onEarningsClick}
                  className={`flex items-center gap-1.5 transition-all ${currentView === 'artisan-earnings' ? 'text-[#312E81] font-bold' : 'text-gray-500 hover:text-[#312E81]'}`}
                >
                  <User size={16} /> Earnings
                </button>
                <button 
                  onClick={onAiToolsClick}
                  className={`flex items-center gap-1.5 transition-all ${currentView === 'artisan-ai-tools' ? 'text-[#312E81] font-bold' : 'text-gray-500 hover:text-[#312E81]'}`}
                >
                  <Settings size={16} /> AI Tools
                </button>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            <button className="p-2 text-gray-500 hover:text-gray-900 hidden sm:block"><Search size={20} /></button>
            
            {(isLoggedIn && userRole === 'user') || !isLoggedIn ? (
              <>
                <button 
                  onClick={onWishlistClick}
                  className={`relative p-2 transition-colors ${currentView === 'wishlist' ? 'text-[#D97706]' : 'text-gray-500 hover:text-gray-900'}`}
                  title="Wishlist"
                >
                  <Heart size={20} fill={currentView === 'wishlist' ? 'currentColor' : 'none'} />
                </button>

                <button 
                  onClick={onCartClick}
                  className={`relative p-2 transition-colors ${currentView === 'cart' ? 'text-[#D97706]' : 'text-gray-500 hover:text-gray-900'}`}
                  title="Cart"
                >
                  <ShoppingBag size={20} fill={currentView === 'cart' ? 'currentColor' : 'none'} />
                  {cartCount > 0 && (
                    <span className="absolute top-0 right-0 bg-amber-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">{cartCount}</span>
                  )}
                </button>
              </>
            ) : null}

            {isLoggedIn ? (
              <div className="flex items-center gap-2 border-l pl-4 border-gray-200">
                <div className="hidden md:flex flex-col items-end">
                  <span className="text-xs font-bold text-gray-900">
                    {userRole === 'artisan' ? 'Welcome, Artist' : 'Welcome, Customer'}
                  </span>
                  <span className="text-[10px] text-gray-400 capitalize">{userRole} Account</span>
                </div>
                <button 
                  onClick={onEditProfileClick}
                  className="p-2 text-gray-400 hover:text-[#D97706] transition-colors"
                  title="Profile"
                >
                  <User size={20} />
                </button>
                <button 
                  onClick={onLogout}
                  className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                  title="Logout"
                >
                  <LogOut size={20} />
                </button>
                {userRole === 'user' && (
                  <button 
                    onClick={onJoinClick}
                    className="ml-2 hidden lg:flex px-4 py-2 rounded-lg font-bold text-xs bg-amber-50 text-[#D97706] border border-amber-200 hover:bg-amber-100 transition-all"
                  >
                    Join as Artisan
                  </button>
                )}
              </div>
            ) : (
              <>
                <button 
                  onClick={onSignInClick}
                  className="hidden sm:block px-6 py-2.5 rounded-lg font-semibold bg-[#312E81] text-white hover:bg-[#252362] transition-colors"
                >
                  Sign In
                </button>
                <button 
                  onClick={onJoinClick}
                  className="px-4 sm:px-6 py-2.5 rounded-lg font-semibold bg-[#D97706] text-white hover:bg-[#B45309] transition-all shadow-md"
                >
                  Join as Artisan
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
