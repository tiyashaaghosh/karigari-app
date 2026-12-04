
import React, { useState } from 'react';
import { ArrowLeft, Eye, EyeOff, Palette, Chrome, Facebook, Loader2 } from 'lucide-react';
import { auth, db, handleFirestoreError, OperationType, handleAuthError } from '../firebase';
import { 
  GoogleAuthProvider, 
  signInWithPopup, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  updateProfile 
} from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';

interface SignInProps {
  onBack: () => void;
  onLogin: (role?: 'user' | 'artisan') => void;
  initialType?: 'user' | 'artisan';
}

const SignIn: React.FC<SignInProps> = ({ onBack, onLogin, initialType = 'user' }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [type, setType] = useState<'user' | 'artisan'>(initialType);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    displayName: ''
  });

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError(null);
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      // Check if user exists in Firestore, if not create them
      const userRef = doc(db, 'users', user.uid);
      const userSnap = await getDoc(userRef);

      if (!userSnap.exists()) {
        await setDoc(userRef, {
          uid: user.uid,
          email: user.email,
          displayName: user.displayName,
          photoURL: user.photoURL,
          role: type,
          createdAt: serverTimestamp()
        });
      } else if (type === 'artisan' && userSnap.data().role !== 'artisan') {
        // If they sign in as artisan but are a user, we might want to update or warning
        // For now, let's just use their existing role
      }
      
      onLogin(type);
    } catch (err: any) {
      if (err.code === 'auth/popup-closed-by-user' || err.code === 'auth/cancelled-popup-request') {
        return;
      }
      setError(handleAuthError(err));
      handleFirestoreError(err, OperationType.WRITE, 'users');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (isSignUp) {
        // Create new account
        const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
        const user = userCredential.user;

        // Update profile with display name
        await updateProfile(user, {
          displayName: formData.displayName
        });

        // Create user document in Firestore
        await setDoc(doc(db, 'users', user.uid), {
          uid: user.uid,
          email: user.email,
          displayName: formData.displayName,
          photoURL: null,
          role: type,
          createdAt: serverTimestamp()
        });
      } else {
        // Sign in to existing account
        await signInWithEmailAndPassword(auth, formData.email, formData.password);
      }
      onLogin(type);
    } catch (err: any) {
      console.error('Auth Error:', err);
      setError(handleAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fdfcf8] flex flex-col items-center py-12 px-4">
      <div className="w-full max-w-7xl flex justify-between items-center">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft size={18} />
          <span className="text-sm font-medium">Back to Home</span>
        </button>

        <div className="flex bg-stone-100 p-1 rounded-xl">
          <button 
            onClick={() => setType('user')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${type === 'user' ? 'bg-white text-amber-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Customer
          </button>
          <button 
            onClick={() => setType('artisan')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${type === 'artisan' ? 'bg-indigo-600 text-white shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Artisan
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center w-full max-w-md">
        <div className="text-center mb-8">
          <div className={`w-16 h-16 rounded-full flex items-center justify-center text-white mx-auto mb-6 shadow-lg transition-all duration-300 ${type === 'artisan' ? 'bg-indigo-600' : 'bg-gradient-to-br from-[#D97706] to-[#B45309]'}`}>
            <Palette size={32} />
          </div>
          <h1 className={`text-4xl font-serif font-bold mb-2 transition-colors duration-300 ${type === 'artisan' ? 'text-indigo-900' : 'text-[#D97706]'}`}>
            {isSignUp ? (type === 'artisan' ? 'Artisan Registration' : 'Create Account') : (type === 'artisan' ? 'Artisan Login' : 'Welcome Back')}
          </h1>
          <p className="text-gray-500 font-medium italic">
            {isSignUp ? (type === 'artisan' ? 'Register your heritage business' : 'Join our community of heritage lovers') : (type === 'artisan' ? 'Access your artisan dashboard' : 'Sign in to continue your cultural journey')}
          </p>
        </div>

        <div className="w-full bg-white border border-gray-100 rounded-[2rem] p-8 md:p-10 shadow-xl">
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl font-medium">
              {error}
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
            {isSignUp && (
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                <input 
                  required
                  type="text" 
                  value={formData.displayName}
                  onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
                  placeholder="Enter your name" 
                  className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-amber-200 transition-all text-gray-700"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
              <input 
                required
                type="email" 
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="Enter your email" 
                className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-amber-200 transition-all text-gray-700"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Password</label>
              <div className="relative">
                <input 
                  required
                  type={showPassword ? "text" : "password"} 
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="Enter your password" 
                  className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-amber-200 transition-all text-gray-700"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <button 
              disabled={loading}
              className="w-full py-4 bg-gradient-to-r from-[#D97706] to-[#EAB308] text-white rounded-xl font-bold text-lg shadow-xl shadow-amber-200 hover:opacity-90 transition-all mt-4 flex items-center justify-center"
            >
              {loading ? <Loader2 className="animate-spin" /> : (isSignUp ? 'Create Account' : 'Sign In')}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-500">
              {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
              <button 
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-[#D97706] font-bold hover:underline"
              >
                {isSignUp ? 'Sign In' : 'Create one now'}
              </button>
            </p>
          </div>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200"></div></div>
            <div className="relative flex justify-center">
              <span className="bg-white px-4 text-sm text-gray-400 font-medium">Or continue with</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={handleGoogleSignIn}
              disabled={loading}
              className="flex items-center justify-center gap-3 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors bg-white"
            >
              <Chrome size={18} className="text-gray-700" />
              <span className="text-sm font-bold text-gray-700">Google</span>
            </button>
            <button className="flex items-center justify-center gap-3 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors bg-white">
              <Facebook size={18} className="text-[#1877F2]" fill="#1877F2" />
              <span className="text-sm font-bold text-gray-700">Facebook</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
