
import React, { useState } from 'react';
import { ArrowLeft, Palette, Award, Upload, MapPin, ChevronDown, Loader2 } from 'lucide-react';
import { auth, db, handleFirestoreError, OperationType, handleAuthError } from '../firebase';
import { 
  GoogleAuthProvider, 
  signInWithPopup, 
  createUserWithEmailAndPassword,
  updateProfile 
} from 'firebase/auth';
import { doc, setDoc, serverTimestamp, getDoc } from 'firebase/firestore';

interface ArtisanJoinProps {
  onBack: () => void;
  onLogin: (demo?: boolean) => void;
}

const ArtisanJoin: React.FC<ArtisanJoinProps> = ({ onBack, onLogin }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: auth.currentUser?.displayName || '',
    email: auth.currentUser?.email || '',
    password: '',
    specialty: '',
    bio: '',
    location: 'Varanasi, Uttar Pradesh'
  });

  const totalSteps = 4;
  const progress = (step / totalSteps) * 100;

  const validateStep = () => {
    if (step === 1) {
      if (!formData.name) return "Name is required";
      if (!formData.email) return "Email is required";
      if (!auth.currentUser && !formData.password) return "Password is required";
    }
    if (step === 2) {
      if (!formData.specialty) return "Primary craft is required";
    }
    return null;
  };

  const nextStep = () => {
    const errorMsg = validateStep();
    if (errorMsg) {
      setError(errorMsg);
      return;
    }
    setError(null);
    setStep(prev => Math.min(prev + 1, totalSteps));
  };
  
  const prevStep = () => {
    setError(null);
    setStep(prev => Math.max(prev - 1, 1));
  };

  const handleFinalSubmit = async () => {
    setLoading(true);
    setError(null);
    try {
      let user = auth.currentUser;

      if (!user) {
        // Create new account if not logged in
        if (!formData.email || !formData.password) {
          throw new Error("Email and password are required for new accounts.");
        }
        const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
        user = userCredential.user;
        
        await updateProfile(user, {
          displayName: formData.name
        });
      }

      // Create/Update user document with artisan role
      const userRef = doc(db, 'users', user.uid);
      const userSnap = await getDoc(userRef);
      
      const userData: any = {
        uid: user.uid,
        email: user.email,
        displayName: formData.name || user.displayName,
        photoURL: user.photoURL || null,
        role: 'artisan',
        updatedAt: serverTimestamp()
      };

      if (!userSnap.exists()) {
        userData.createdAt = serverTimestamp();
      }

      await setDoc(userRef, userData, { merge: true });

      // Create artisan profile
      await setDoc(doc(db, 'artisans', user.uid), {
        id: user.uid,
        name: formData.name || user.displayName || 'Unnamed Artisan',
        location: formData.location,
        specialty: formData.specialty,
        bio: formData.bio,
        rating: 5.0,
        imageUrl: user.photoURL || 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800',
        updatedAt: serverTimestamp()
      });

      onLogin();
    } catch (error: any) {
      if (error.code === 'auth/popup-closed-by-user' || error.code === 'auth/cancelled-popup-request') {
        return;
      }
      setError(handleAuthError(error));
      
      // Determine which path failed if possible, or just use a generic one
      const path = error.path || 'artisans/users';
      if (error.code !== 'auth/invalid-credential' && error.code !== 'auth/email-already-in-use') {
        handleFirestoreError(error, OperationType.WRITE, path);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#fdfcf8] min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
          <div className="flex items-start gap-6 mb-12">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mt-2"
          >
            <ArrowLeft size={18} />
            <span className="text-sm font-medium">Back</span>
          </button>
          
          <div className="flex-1">
            <div className="flex justify-between items-start">
              <h1 className="text-4xl font-serif font-bold text-[#D97706] mb-1 italic">Join as Artisan</h1>
              <div className="text-right">
                <p className="text-xs text-stone-400 font-bold mb-1">ALREADY A PARTNER?</p>
                <button 
                  onClick={() => window.dispatchEvent(new CustomEvent('switch-to-artisan-login'))}
                  className="text-indigo-600 font-bold hover:underline text-sm"
                >
                  Log in to Console
                </button>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <p className="text-gray-500">Share your craft with the world and connect with art lovers</p>
              <button 
                onClick={() => onLogin(true)} // Calling with true for demo mode
                className="px-4 py-1.5 bg-amber-100 text-amber-700 rounded-full text-xs font-bold border border-amber-200 hover:bg-amber-200 transition-all flex items-center gap-1 shadow-sm"
              >
                <div className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse" />
                Quick Demo Sign-In
              </button>
            </div>
          </div>
        </div>

        <div className="mb-10">
          <div className="flex justify-between text-sm text-gray-400 font-medium mb-3">
            <span>Step {step} of {totalSteps}</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <div className="h-2 w-full bg-stone-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-[#D97706] to-[#EAB308] transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-white border border-stone-200 rounded-[2.5rem] p-8 md:p-12 shadow-xl min-h-[500px] flex flex-col">
          <div className="text-center mb-10">
            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center text-[#312E81] border border-amber-100">
                {step === 1 && <Palette size={32} />}
                {step === 2 && <Award size={32} className="text-[#D97706]" />}
                {step === 3 && <Upload size={32} className="text-[#EAB308]" />}
                {step === 4 && <MapPin size={32} />}
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-800">
                  {step === 1 && "Personal Information"}
                  {step === 2 && "Craft Expertise"}
                  {step === 3 && "Portfolio & Achievements"}
                  {step === 4 && "Review & Submit"}
                </h3>
              </div>
            </div>
          </div>

          <div className="flex-1">
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl font-medium">
                {error}
              </div>
            )}
            {step === 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Full Name *</label>
                  <input 
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="e.g. Arshad Khan" 
                    className="w-full px-4 py-3 bg-gray-50 border border-stone-200 rounded-xl outline-none focus:ring-2 focus:ring-amber-200" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Email Address *</label>
                  <input 
                    type="email" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="artisan@heritage.com" 
                    className="w-full px-4 py-3 bg-gray-50 border border-stone-200 rounded-xl outline-none" 
                  />
                </div>
                {!auth.currentUser && (
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-bold text-gray-700">Password *</label>
                    <input 
                      type="password" 
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                      placeholder="Create a password" 
                      className="w-full px-4 py-3 bg-gray-50 border border-stone-200 rounded-xl outline-none" 
                    />
                  </div>
                )}
              </div>
            )}
            {step === 2 && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Primary Craft *</label>
                  <input 
                    type="text" 
                    value={formData.specialty}
                    onChange={(e) => setFormData({...formData, specialty: e.target.value})}
                    placeholder="e.g. Bidriware, Pattachitra" 
                    className="w-full px-4 py-3 bg-gray-50 border border-stone-200 rounded-xl outline-none" 
                  />
                </div>
                <textarea 
                  rows={4}
                  value={formData.bio}
                  onChange={(e) => setFormData({...formData, bio: e.target.value})}
                  placeholder="Tell us about your heritage journey..." 
                  className="w-full px-4 py-3 bg-gray-50 border border-stone-200 rounded-xl outline-none resize-none"
                ></textarea>
              </div>
            )}
            {step === 3 && (
              <div className="space-y-6 text-center py-10">
                <div className="w-20 h-20 bg-amber-50 rounded-full flex items-center justify-center mx-auto text-amber-500 mb-4">
                  <Upload size={40} />
                </div>
                <p className="text-gray-500">Upload 5+ images of your best works to get verified.</p>
                <button className="px-6 py-2 bg-white border border-stone-200 rounded-lg text-sm font-bold">Select Files</button>
              </div>
            )}
            {step === 4 && (
              <div className="bg-stone-50 p-6 rounded-2xl space-y-4">
                <p className="text-sm text-gray-600 leading-relaxed italic">
                  "I confirm that all handcrafted items I sell on Karigari are original and made using traditional methods."
                </p>
                <div className="flex items-start gap-3">
                   <input type="checkbox" defaultChecked className="mt-1 w-4 h-4 rounded text-amber-600" />
                   <label className="text-xs text-gray-500">I agree to the Heritage Marketplace Terms & Artisan Policy.</label>
                </div>
              </div>
            )}
          </div>

          <div className="mt-12 flex justify-between">
            <button 
              onClick={prevStep}
              disabled={step === 1 || loading}
              className={`px-8 py-3 rounded-xl font-bold transition-all ${step === 1 ? 'opacity-0' : 'bg-white border border-stone-200 text-stone-600 hover:bg-stone-50'}`}
            >
              Previous
            </button>
            <button 
              onClick={step === totalSteps ? handleFinalSubmit : nextStep}
              disabled={loading}
              className="px-10 py-3 rounded-xl font-bold transition-all shadow-xl bg-gradient-to-r from-[#D97706] to-[#EAB308] text-white hover:opacity-90 flex items-center gap-2"
            >
              {loading ? <Loader2 className="animate-spin" /> : (step === totalSteps ? "Verify & Join Hub" : "Next Step")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArtisanJoin;
