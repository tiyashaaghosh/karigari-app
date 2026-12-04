
import React, { useState, useEffect } from 'react';
import { ArrowLeft, User, Mail, MapPin, Palette, Save, Loader2 } from 'lucide-react';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import { doc, getDoc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { updateProfile } from 'firebase/auth';

interface ProfileEditProps {
  onBack: () => void;
  userRole: string | null;
}

const ProfileEdit: React.FC<ProfileEditProps> = ({ onBack, userRole }) => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    displayName: '',
    email: '',
    location: '',
    specialty: '',
    bio: ''
  });

  useEffect(() => {
    const fetchProfile = async () => {
      if (!auth.currentUser) return;
      
      try {
        const userDoc = await getDoc(doc(db, 'users', auth.currentUser.uid));
        const userData = userDoc.data();
        
        let artisanData = {};
        if (userRole === 'artisan') {
          const artisanDoc = await getDoc(doc(db, 'artisans', auth.currentUser.uid));
          artisanData = artisanDoc.data() || {};
        }

        setFormData({
          displayName: auth.currentUser.displayName || '',
          email: auth.currentUser.email || '',
          location: userData?.location || (artisanData as any).location || '',
          specialty: (artisanData as any).specialty || '',
          bio: (artisanData as any).bio || ''
        });
      } catch (error) {
        console.error('Error fetching profile:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [userRole]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth.currentUser) return;

    setSaving(true);
    try {
      // Update Auth Profile
      await updateProfile(auth.currentUser, {
        displayName: formData.displayName
      });

      // Update User Doc
      await updateDoc(doc(db, 'users', auth.currentUser.uid), {
        displayName: formData.displayName,
        location: formData.location,
        updatedAt: serverTimestamp()
      });

      // Update Artisan Doc if applicable
      if (userRole === 'artisan') {
        await updateDoc(doc(db, 'artisans', auth.currentUser.uid), {
          name: formData.displayName,
          location: formData.location,
          specialty: formData.specialty,
          bio: formData.bio,
          updatedAt: serverTimestamp()
        });
      }

      alert('Profile updated successfully!');
      onBack();
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, 'users');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#fdfcf8]">
        <Loader2 className="animate-spin text-[#D97706]" size={40} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fdfcf8] py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mb-8"
        >
          <ArrowLeft size={18} />
          <span className="text-sm font-medium">Back</span>
        </button>

        <div className="bg-white border border-stone-200 rounded-[2.5rem] p-8 md:p-12 shadow-xl">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center text-[#D97706]">
              <User size={32} />
            </div>
            <div>
              <h1 className="text-3xl font-serif font-bold text-gray-800">Edit Profile</h1>
              <p className="text-gray-500">Update your personal and professional information</p>
            </div>
          </div>

          <form onSubmit={handleSave} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                  <User size={16} /> Full Name
                </label>
                <input 
                  type="text" 
                  value={formData.displayName}
                  onChange={(e) => setFormData({...formData, displayName: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-50 border border-stone-200 rounded-xl outline-none focus:ring-2 focus:ring-amber-200"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                  <Mail size={16} /> Email Address
                </label>
                <input 
                  type="email" 
                  value={formData.email}
                  disabled
                  className="w-full px-4 py-3 bg-gray-100 border border-stone-200 rounded-xl outline-none text-gray-500 cursor-not-allowed"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                  <MapPin size={16} /> Location
                </label>
                <input 
                  type="text" 
                  value={formData.location}
                  onChange={(e) => setFormData({...formData, location: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-50 border border-stone-200 rounded-xl outline-none focus:ring-2 focus:ring-amber-200"
                />
              </div>
              {userRole === 'artisan' && (
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                    <Palette size={16} /> Specialty
                  </label>
                  <input 
                    type="text" 
                    value={formData.specialty}
                    onChange={(e) => setFormData({...formData, specialty: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border border-stone-200 rounded-xl outline-none focus:ring-2 focus:ring-amber-200"
                  />
                </div>
              )}
            </div>

            {userRole === 'artisan' && (
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Bio</label>
                <textarea 
                  rows={4}
                  value={formData.bio}
                  onChange={(e) => setFormData({...formData, bio: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-50 border border-stone-200 rounded-xl outline-none resize-none focus:ring-2 focus:ring-amber-200"
                ></textarea>
              </div>
            )}

            <button 
              type="submit"
              disabled={saving}
              className="w-full py-4 bg-gradient-to-r from-[#D97706] to-[#EAB308] text-white rounded-xl font-bold text-lg shadow-xl shadow-amber-200 hover:opacity-90 transition-all flex items-center justify-center gap-2"
            >
              {saving ? <Loader2 className="animate-spin" /> : <><Save size={20} /> Save Changes</>}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProfileEdit;
