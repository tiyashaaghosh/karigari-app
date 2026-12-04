
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Artisans from './components/Artisans';
import AiTools from './components/AiTools';
import CTA from './components/CTA';
import Footer from './components/Footer';
import Wishlist from './components/Wishlist';
import Cart from './components/Cart';
import SignIn from './components/SignIn';
import ArtisanJoinForm from './components/ArtisanJoin';
import StorytellingDemo from './components/StorytellingDemo';
import ImageDescriptionDemo from './components/ImageDescriptionDemo';
import VideoCreationDemo from './components/VideoCreationDemo';
import GovSchemesDemo from './components/GovSchemesDemo';
import VirtualMuseumDemo from './components/VirtualMuseumDemo';
import ArtisanDashboard from './components/ArtisanDashboard';
import ArtisanEarnings from './components/ArtisanEarnings';
import ArtisanOrders from './components/ArtisanOrders';
import ProductUpload from './components/ProductUpload';
import Checkout from './components/Checkout';
import ProductGallery from './components/ProductGallery';
import ProfileEdit from './components/ProfileEdit';
import Orders from './components/Orders';
import { Product, CartItem as CartItemType } from './types';
import { CART_ITEMS as initialCart, WISHLIST_ITEMS as initialProducts } from './constants';
import { auth, db, handleFirestoreError, OperationType } from './firebase';
import { getApiKey } from './services/geminiService';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { 
  collection, 
  onSnapshot, 
  query, 
  orderBy, 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  deleteDoc,
  getDocFromServer 
} from 'firebase/firestore';

// Error Boundary Component
interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: any;
}

class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: any) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      let message = "Something went wrong.";
      try {
        const errObj = JSON.parse(this.state.error.message);
        message = `Error: ${errObj.error} during ${errObj.operationType} on ${errObj.path}`;
      } catch (e) {
        message = this.state.error.message || message;
      }

      return (
        <div className="min-h-screen flex items-center justify-center bg-red-50 p-4">
          <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center">
            <h2 className="text-2xl font-bold text-red-600 mb-4">Application Error</h2>
            <p className="text-gray-600 mb-6">{message}</p>
            <button 
              onClick={() => window.location.reload()}
              className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Reload Application
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const AppContent: React.FC = () => {
  const [view, setView] = useState<'home' | 'wishlist' | 'cart' | 'signin' | 'join' | 'storytelling-demo' | 'image-description-demo' | 'video-creation-demo' | 'gov-schemes-demo' | 'virtual-museum-demo' | 'artisan-dashboard' | 'artisan-orders' | 'artisan-earnings' | 'artisan-ai-tools' | 'product-upload' | 'checkout' | 'orders' | 'profile-edit'>('home');
  const [signInType, setSignInType] = useState<'user' | 'artisan'>('user');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const handleSwitchToArtisanLogin = () => {
      setSignInType('artisan');
      setView('signin');
    };
    window.addEventListener('switch-to-artisan-login', handleSwitchToArtisanLogin);
    return () => window.removeEventListener('switch-to-artisan-login', handleSwitchToArtisanLogin);
  }, []);
  const [userRole, setUserRole] = useState<'user' | 'artisan' | 'admin' | null>(null);
  const [cart, setCart] = useState<CartItemType[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [hasApiKey, setHasApiKey] = useState<boolean | null>(null);
  const [isDemoMode, setIsDemoMode] = useState(false);

  useEffect(() => {
    // Check for demo mode in localStorage
    const demo = localStorage.getItem('karigari_demo_mode');
    if (demo === 'true') {
      setIsDemoMode(true);
      setIsLoggedIn(true);
      setUserRole('artisan');
    }
  }, []);

  useEffect(() => {
    const checkApiKey = async () => {
      const key = await getApiKey();
      if (key) {
        setHasApiKey(true);
      } else {
        // Check if platform key is already selected
        const win = window as any;
        if (win.aistudio?.hasSelectedApiKey) {
          const selected = await win.aistudio.hasSelectedApiKey();
          setHasApiKey(selected);
        } else {
          setHasApiKey(false);
        }
      }
    };
    checkApiKey();
  }, []);

  const handleSelectKey = async () => {
    const win = window as any;
    if (win.aistudio?.openSelectKey) {
      await win.aistudio.openSelectKey();
      // Assume success and refresh state
      setHasApiKey(true);
      window.location.reload(); // Reload to ensure all services pick up the new key
    }
  };

  useEffect(() => {
    const testConnection = async () => {
      try {
        const { getDocFromServer } = await import('firebase/firestore');
        await getDocFromServer(doc(db, 'test', 'connection'));
      } catch (error) {
        if (error instanceof Error && error.message.includes('the client is offline')) {
          console.error("Please check your Firebase configuration.");
        }
      }
    };
    testConnection();
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setIsLoggedIn(true);
        // Fetch user role from Firestore
        try {
          const userDoc = await getDoc(doc(db, 'users', user.uid));
          if (userDoc.exists()) {
            setUserRole(userDoc.data().role);
          } else {
            setUserRole('user'); // Default role
          }
        } catch (error) {
          console.error("Error fetching user role:", error);
          setUserRole('user');
        }
      } else {
        setIsLoggedIn(false);
        setUserRole(null);
      }
      setIsAuthReady(true);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!isAuthReady || !auth.currentUser) {
      setCart([]);
      setWishlist([]);
      return;
    }

    // Cart Listener
    const cartUnsubscribe = onSnapshot(collection(db, 'users', auth.currentUser.uid, 'cart'), (snapshot) => {
      const cartData = snapshot.docs.map(doc => ({
        ...doc.data(),
        id: doc.id
      })) as CartItemType[];
      setCart(cartData);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, `users/${auth.currentUser?.uid}/cart`);
    });

    // Wishlist Listener
    const wishlistUnsubscribe = onSnapshot(collection(db, 'users', auth.currentUser.uid, 'wishlist'), (snapshot) => {
      const wishlistData = snapshot.docs.map(doc => ({
        ...doc.data(),
        id: doc.id
      })) as Product[];
      setWishlist(wishlistData);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, `users/${auth.currentUser?.uid}/wishlist`);
    });

    return () => {
      cartUnsubscribe();
      wishlistUnsubscribe();
    };
  }, [isAuthReady, isLoggedIn]);

  useEffect(() => {
    // Fetch products from Firestore
    const q = query(collection(db, 'products'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const productsData = snapshot.docs.map(doc => ({
        ...doc.data(),
        id: doc.id
      })) as Product[];
      
      // Merge with initial products to keep the marketplace populated
      setAllProducts([...productsData, ...initialProducts]);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'products');
    });

    return () => unsubscribe();
  }, []);

  const handleLogin = async (role: 'user' | 'artisan' | 'admin', demo = false) => {
    if (demo) {
      try {
        const { signInAnonymously } = await import('firebase/auth');
        await signInAnonymously(auth);
        setIsDemoMode(true);
        localStorage.setItem('karigari_demo_mode', 'true');
      } catch (err) {
        console.error("Demo login failed:", err);
      }
    }
    setIsLoggedIn(true);
    setUserRole(role);
    if (role === 'artisan') {
      setView('artisan-dashboard');
    } else {
      setView('home');
    }
    // Reset sign in type for next time
    setSignInType('user');
  };

  const handleLogout = async () => {
    try {
      if (!isDemoMode) {
        await signOut(auth);
      }
      localStorage.removeItem('karigari_demo_mode');
      setIsDemoMode(false);
      setIsLoggedIn(false);
      setUserRole(null);
      setView('home');
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const addToWishlist = async (product: Product) => {
    if (!auth.currentUser) {
      setView('signin');
      return;
    }
    const wishlistRef = doc(db, 'users', auth.currentUser.uid, 'wishlist', product.id);
    try {
      await setDoc(wishlistRef, product);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `users/${auth.currentUser.uid}/wishlist/${product.id}`);
    }
  };

  const removeFromWishlist = async (productId: string) => {
    if (!auth.currentUser) return;
    const wishlistRef = doc(db, 'users', auth.currentUser.uid, 'wishlist', productId);
    try {
      await deleteDoc(wishlistRef);
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `users/${auth.currentUser.uid}/wishlist/${productId}`);
    }
  };

  const handleToolClick = (toolId: string) => {
    const routes: Record<string, typeof view> = {
      'storytelling': 'storytelling-demo',
      'image-description': 'image-description-demo',
      'video': 'video-creation-demo',
      'gov-schemes': 'gov-schemes-demo',
      'virtual-museum': 'virtual-museum-demo'
    };
    if (routes[toolId]) setView(routes[toolId]);
  };

  const handleAddProduct = (product: Product) => {
    setAllProducts([product, ...allProducts]);
    setView('home'); // Go to home to see the new product in the public gallery
    setTimeout(() => {
      document.getElementById('public-gallery')?.scrollIntoView({ behavior: 'smooth' });
    }, 500);
  };

  const addToCart = async (product: Product) => {
    if (!auth.currentUser) {
      setView('signin');
      return;
    }
    const cartRef = doc(db, 'users', auth.currentUser.uid, 'cart', product.id);
    const existing = cart.find(item => item.id === product.id);
    try {
      if (existing) {
        await updateDoc(cartRef, { quantity: existing.quantity + 1 });
      } else {
        await setDoc(cartRef, { ...product, quantity: 1 });
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `users/${auth.currentUser.uid}/cart/${product.id}`);
    }
  };

  const updateCartQuantity = async (productId: string, delta: number) => {
    if (!auth.currentUser) return;
    const cartRef = doc(db, 'users', auth.currentUser.uid, 'cart', productId);
    const existing = cart.find(item => item.id === productId);
    if (!existing) return;
    const newQuantity = existing.quantity + delta;
    try {
      if (newQuantity <= 0) {
        await deleteDoc(cartRef);
      } else {
        await updateDoc(cartRef, { quantity: newQuantity });
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `users/${auth.currentUser.uid}/cart/${productId}`);
    }
  };

  const removeFromCart = async (productId: string) => {
    if (!auth.currentUser) return;
    const cartRef = doc(db, 'users', auth.currentUser.uid, 'cart', productId);
    try {
      await deleteDoc(cartRef);
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `users/${auth.currentUser.uid}/cart/${productId}`);
    }
  };

  const clearCart = async () => {
    if (!auth.currentUser) return;
    // In a real app, you'd use a batch or a cloud function to clear a subcollection.
    // For this demo, we'll just clear the local state if needed, but the checkout 
    // should ideally handle the order creation and cart clearing.
    for (const item of cart) {
      await removeFromCart(item.id);
    }
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-[#FDFCF8] selection:bg-amber-100 selection:text-amber-900">
        {hasApiKey === false && (
          <div className="bg-amber-600 text-white px-4 py-2 text-center text-sm font-medium flex items-center justify-center gap-4">
            <span>Gemini API Key is missing. This is required for AI features to work.</span>
            <button 
              onClick={handleSelectKey}
              className="bg-white text-amber-700 px-3 py-1 rounded-md hover:bg-amber-50 transition-colors text-xs font-bold"
            >
              Select API Key
            </button>
            <a 
              href="https://ai.google.dev/gemini-api/docs/billing" 
              target="_blank" 
              rel="noopener noreferrer"
              className="underline text-xs opacity-80 hover:opacity-100"
            >
              Billing Docs
            </a>
          </div>
        )}
          {!['signin', 'join', 'checkout', 'product-upload', 'profile-edit'].includes(view) && (
            <Navbar 
              onWishlistClick={() => setView('wishlist')} 
              onCartClick={() => setView('cart')} 
              onSignInClick={() => setView('signin')}
              onJoinClick={() => setView('join')}
              onAiToolsClick={() => {
                if (userRole === 'artisan') {
                  setView('artisan-ai-tools');
                } else {
                  if (view !== 'home') setView('home');
                  setTimeout(() => document.getElementById('ai-tools-section')?.scrollIntoView({ behavior: 'smooth' }), 100);
                }
              }}
              onDashboardClick={() => setView(userRole === 'artisan' ? 'artisan-dashboard' : 'home')}
              onExploreArtisansClick={() => {
                if (view !== 'home') setView('home');
                setTimeout(() => {
                  const element = document.getElementById('artisans-section');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              onProductsClick={() => {
                if (view !== 'home') setView('home');
                setTimeout(() => {
                  const element = document.getElementById('public-gallery');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              onOrdersClick={() => {
                if (userRole === 'artisan') {
                  setView('artisan-orders');
                } else {
                  setView('orders');
                }
              }}
              onEarningsClick={() => setView('artisan-earnings')}
              onAddProductClick={() => setView('product-upload')}
              onEditProfileClick={() => setView('profile-edit')}
              onLogout={handleLogout}
              currentView={view}
              isLoggedIn={isLoggedIn}
              userRole={userRole}
              cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
            />
          )}
        
        <main>
          {view === 'home' && (
            <>
              <Hero 
                onDiscoverClick={() => {
                  const element = document.getElementById('artisans-section');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                onJoinClick={() => setView('join')}
              />
              <Artisans />
              <ProductGallery products={allProducts} onAddToCart={addToCart} onAddToWishlist={addToWishlist} />
              <AiTools onToolClick={handleToolClick} />
              <CTA 
                onStartClick={() => setView('join')}
                onWatchDemoClick={() => setView('video-creation-demo')}
              />
            </>
          )}
          {view === 'wishlist' && (
            <Wishlist 
              onBack={() => setView('home')} 
              wishlistItems={wishlist}
              onRemove={removeFromWishlist}
              onAddToCart={(p) => {
                addToCart(p);
                removeFromWishlist(p.id);
              }}
            />
          )}
          {view === 'cart' && (
            <Cart 
              onBack={() => setView('home')} 
              onCheckout={() => setView('checkout')} 
              cartItems={cart} 
              onUpdateQuantity={updateCartQuantity}
              onRemove={removeFromCart}
            />
          )}
          {view === 'checkout' && (
            <Checkout 
              onBack={() => setView('cart')} 
              onComplete={() => { clearCart(); setView('home'); }} 
              cartItems={cart}
              totalAmount={cart.reduce((sum, item) => sum + (item.currentPrice * item.quantity), 0)}
              isDemoMode={isDemoMode}
            />
          )}
          {view === 'signin' && (
            <SignIn 
              onBack={() => { setView('home'); setSignInType('user'); }} 
              initialType={signInType}
              onLogin={(role) => handleLogin(role || 'user')} 
            />
          )}
          {view === 'join' && <ArtisanJoinForm onBack={() => setView('home')} onLogin={(demo) => handleLogin('artisan', demo)} />}
          {view === 'profile-edit' && <ProfileEdit onBack={() => setView('home')} userRole={userRole} />}
          {view === 'orders' && <Orders onBack={() => setView('home')} />}
          
          {/* Artisan Specific Views */}
          {view === 'artisan-dashboard' && (
            <ArtisanDashboard 
              onBack={() => setView('home')} 
              onAddProduct={() => setView('product-upload')} 
              onViewOrders={() => setView('artisan-orders')}
              onViewEarnings={() => setView('artisan-earnings')}
              products={allProducts.filter(p => p.artisanId === (isDemoMode ? 'demo-artisan-id' : auth.currentUser?.uid))} 
            />
          )}
          {view === 'artisan-orders' && (
            <div className="min-h-screen bg-[#FDFCF8] py-12 px-4 sm:px-6 lg:px-8">
              <div className="max-w-7xl mx-auto">
                <h1 className="text-4xl font-serif font-bold text-[#312E81] mb-8">Manage Orders</h1>
                <ArtisanOrders isDemoMode={isDemoMode} />
              </div>
            </div>
          )}
          {view === 'artisan-earnings' && (
            <div className="min-h-screen bg-[#FDFCF8] py-12 px-4 sm:px-6 lg:px-8">
              <div className="max-w-7xl mx-auto">
                <ArtisanEarnings isDemoMode={isDemoMode} />
              </div>
            </div>
          )}
          {view === 'artisan-ai-tools' && (
            <div className="min-h-screen bg-[#FDFCF8] py-12">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-12">
                  <h1 className="text-4xl font-serif font-bold text-[#312E81] mb-2">Karigari AI Hub</h1>
                  <p className="text-gray-500">Intelligent tools to amplify your stories and enhance your heritage business.</p>
                </div>
                <AiTools onToolClick={handleToolClick} />
              </div>
            </div>
          )}
          {view === 'product-upload' && <ProductUpload isDemoMode={isDemoMode} onBack={() => setView('artisan-dashboard')} onUpload={handleAddProduct} />}

          {/* AI Demo Views */}
          {view === 'storytelling-demo' && <StorytellingDemo onBack={() => setView('home')} />}
          {view === 'image-description-demo' && <ImageDescriptionDemo onBack={() => setView('home')} />}
          {view === 'video-creation-demo' && <VideoCreationDemo onBack={() => setView('home')} />}
          {view === 'gov-schemes-demo' && <GovSchemesDemo onBack={() => setView('home')} />}
          {view === 'virtual-museum-demo' && <VirtualMuseumDemo onBack={() => setView('home')} />}
        </main>

        {!['signin', 'join', 'checkout', 'product-upload', 'virtual-museum-demo'].includes(view) && <Footer />}
      </div>
    </ErrorBoundary>
  );
};

const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
};

export default App;
