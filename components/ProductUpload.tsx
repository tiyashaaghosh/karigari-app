
import React, { useState, useRef } from 'react';
import { ArrowLeft, Camera, Upload, Sparkles, Loader2, Save, X, Brain } from 'lucide-react';
import { describeImage } from '../services/geminiService';
import { Product } from '../types';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import { collection, addDoc, serverTimestamp, updateDoc, doc, setDoc } from 'firebase/firestore';

interface ProductUploadProps {
  onBack: () => void;
  onUpload: (product: Product) => void;
  isDemoMode?: boolean;
}

const ProductUpload: React.FC<ProductUploadProps> = ({ onBack, onUpload, isDemoMode }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [description, setDescription] = useState('');
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [stockQuantity, setStockQuantity] = useState('10');
  const [category, setCategory] = useState('Textiles');
  const [tags, setTags] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64 = reader.result as string;
        setSelectedImage(base64);
        
        // Auto-generate description using Gemini
        setIsLoading(true);
        try {
          const base64Data = base64.split(',')[1];
          const result = await describeImage(base64Data, file.type);
          
          // Result usually contains description + tags
          setDescription(result.split('#')[0].trim());
          const extractedTags = result.split('#').slice(1).map(t => t.trim());
          setTags(extractedTags.slice(0, 5));
        } catch (err) {
          console.error(err);
        } finally {
          setIsLoading(false);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    if (!name || !price || !selectedImage) return;
    if (!isDemoMode && !auth.currentUser) return;
    
    setIsSaving(true);
    try {
      const artisanId = isDemoMode ? 'demo-artisan-id' : auth.currentUser?.uid;
      const artisanName = isDemoMode ? 'Demo Artisan' : (auth.currentUser?.displayName || 'Verified Master');

      // Pre-generate ID
      const productsRef = collection(db, 'products');
      const newDocRef = doc(productsRef);
      const productId = newDocRef.id;

      const productData = {
        id: productId,
        name,
        artisanName,
        artisanId,
        category,
        rating: 5.0,
        currentPrice: parseInt(price),
        originalPrice: parseInt(price) * 1.2,
        imageUrl: selectedImage,
        inStock: parseInt(stockQuantity) > 0,
        stockQuantity: parseInt(stockQuantity),
        createdAt: serverTimestamp()
      };

      await setDoc(newDocRef, productData);
      
      onUpload({
        ...productData,
        createdAt: new Date().toISOString() // Fallback for local state
      } as any);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'products');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="bg-[#fdfcf8] min-h-screen py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors mb-8"
        >
          <ArrowLeft size={16} />
          <span className="text-sm font-medium">Back to Console</span>
        </button>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Left: Image Upload & AI Story */}
          <div className="lg:w-1/2 space-y-8">
            <div 
              onClick={() => fileInputRef.current?.click()}
              className={`relative aspect-square rounded-[3rem] border-4 border-dashed border-stone-100 flex flex-col items-center justify-center cursor-pointer overflow-hidden transition-all group ${selectedImage ? 'border-none' : 'bg-[#FAF9F6] hover:bg-stone-50'}`}
            >
              {selectedImage ? (
                <>
                  <img src={selectedImage} alt="Preview" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Camera size={48} className="text-white" />
                  </div>
                </>
              ) : (
                <div className="text-center p-12">
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-amber-500 shadow-sm mx-auto mb-6">
                    <Camera size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Capture your craft</h3>
                  <p className="text-gray-400 text-sm italic">Click to upload a high-quality photo</p>
                </div>
              )}
              <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleImageSelect} />
            </div>

            <div className={`p-8 rounded-[2.5rem] border transition-all ${isLoading ? 'bg-amber-50 border-amber-200 animate-pulse' : 'bg-white border-stone-100 shadow-sm'}`}>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Brain size={20} className="text-amber-500" />
                  <h3 className="text-sm font-black uppercase tracking-widest text-gray-700">AI Narrative Engine</h3>
                </div>
                {isLoading && <Loader2 className="animate-spin text-amber-500" size={16} />}
              </div>
              
              <textarea 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Gemini will automatically write a poetic description when you upload an image..."
                className="w-full bg-transparent border-none outline-none text-gray-600 italic text-sm leading-relaxed resize-none min-h-[120px]"
              ></textarea>
              
              <div className="mt-6 pt-6 border-t border-stone-50 flex flex-wrap gap-2">
                {tags.map((tag, i) => (
                  <span key={i} className="px-3 py-1 bg-indigo-50 text-indigo-700 text-[10px] font-bold rounded-lg border border-indigo-100">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Form Details */}
          <div className="lg:w-1/2">
            <div className="bg-white rounded-[3rem] p-10 md:p-14 shadow-xl border border-stone-100">
              <h2 className="text-3xl font-serif font-bold text-[#312E81] mb-10">Listing Details</h2>
              
              <div className="space-y-8">
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-3">Product Name</label>
                  <input 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Vintage Indigo Silk Throw"
                    className="w-full border-b-2 border-stone-100 focus:border-amber-500 transition-colors py-2 outline-none text-xl font-bold text-gray-800 bg-transparent"
                  />
                </div>

                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-3">Market Price (₹)</label>
                    <input 
                      type="number" 
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      placeholder="5000"
                      className="w-full border-b-2 border-stone-100 focus:border-amber-500 transition-colors py-2 outline-none text-xl font-bold text-gray-800 bg-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-3">Category</label>
                    <select 
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full border-b-2 border-stone-100 focus:border-amber-500 transition-colors py-2 outline-none font-bold text-gray-800 bg-transparent"
                    >
                      <option>Textiles</option>
                      <option>Pottery</option>
                      <option>Metalwork</option>
                      <option>Woodcraft</option>
                      <option>Jewelry</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-3">Inventory Stock</label>
                    <input 
                      type="number" 
                      value={stockQuantity}
                      onChange={(e) => setStockQuantity(e.target.value)}
                      placeholder="10"
                      className="w-full border-b-2 border-stone-100 focus:border-amber-500 transition-colors py-2 outline-none text-xl font-bold text-gray-800 bg-transparent"
                    />
                  </div>
                  <div className="pt-2">
                    <p className="text-[10px] text-gray-400 mt-6 italic">
                      Tracking stock helps you manage fulfillment.
                    </p>
                  </div>
                </div>

                <div className="pt-10">
                  <button 
                    onClick={handleSave}
                    disabled={isSaving || !name || !price || !selectedImage}
                    className="w-full py-5 bg-[#312E81] text-white rounded-[1.5rem] font-bold text-lg shadow-xl shadow-indigo-100 hover:bg-[#252362] transition-all flex items-center justify-center gap-3 group disabled:opacity-50"
                  >
                    {isSaving ? <Loader2 className="animate-spin" /> : <Save size={24} />}
                    {isSaving ? 'Listing...' : 'List Masterpiece'}
                  </button>
                  <p className="text-center text-xs text-gray-400 mt-6 font-medium">
                    By clicking List, you verify the item is hand-made and original.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductUpload;
