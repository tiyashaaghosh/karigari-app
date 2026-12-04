
import React, { useState, useRef } from 'react';
import { ArrowLeft, Camera, Upload, Sparkles, Loader2, Image as ImageIcon } from 'lucide-react';
import { describeImage } from '../services/geminiService';

interface ImageDescriptionDemoProps {
  onBack: () => void;
}

const ImageDescriptionDemo: React.FC<ImageDescriptionDemoProps> = ({ onBack }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [description, setDescription] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64 = reader.result as string;
      setSelectedImage(base64);
      const base64Data = base64.split(',')[1];
      const mimeType = file.type;
      
      setIsLoading(true);
      const result = await describeImage(base64Data, mimeType);
      setDescription(result);
      setIsLoading(false);
    };
    reader.readAsDataURL(file);
  };

  const trySample = (url: string) => {
    setSelectedImage(url);
    setDescription("Sample analysis: This exquisite piece demonstrates traditional Indian artistry, featuring intricate detailing and authentic materials. #handcrafted #traditional #artisan #heritage #decor");
  };

  return (
    <div className="bg-[#fdfcf8] min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Back Link */}
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors mb-8"
        >
          <ArrowLeft size={16} />
          <span className="text-sm font-medium">Back to AI Features</span>
        </button>

        {/* Banner */}
        <div className="bg-[#f4f4f5] rounded-2xl p-6 mb-8 flex items-center gap-4 border border-stone-200">
          <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600">
            <Camera size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#312E81]">Image-to-Description Demo</h1>
            <p className="text-gray-500 text-sm">Generate compelling product descriptions from images</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Upload */}
          <div className="space-y-8">
            <div className="bg-white rounded-3xl p-8 border border-stone-200 shadow-sm">
              <div className="flex items-center gap-2 mb-8">
                <Upload size={18} className="text-orange-500" />
                <h2 className="text-xl font-bold text-gray-800">Upload Product Image</h2>
              </div>

              <div 
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-amber-100 rounded-2xl p-12 flex flex-col items-center justify-center gap-4 bg-amber-50/10 hover:bg-amber-50/30 transition-all cursor-pointer group"
              >
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-amber-200 shadow-sm group-hover:scale-110 transition-transform">
                  <Camera size={32} />
                </div>
                <div className="text-center">
                  <p className="font-bold text-gray-700">Upload craft image</p>
                  <p className="text-xs text-gray-400">JPG, PNG up to 10MB</p>
                </div>
                <button className="mt-2 px-6 py-2.5 bg-white border border-stone-200 rounded-xl text-sm font-bold text-gray-700 shadow-sm hover:shadow-md transition-all flex items-center gap-2">
                  <Upload size={16} /> Select Image
                </button>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  className="hidden" 
                  accept="image/*" 
                  onChange={handleImageSelect}
                />
              </div>
            </div>

            {/* Sample Images */}
            <div className="bg-white rounded-3xl p-8 border border-stone-200 shadow-sm">
              <h3 className="text-sm font-bold text-gray-700 mb-6 uppercase tracking-wider">Try Sample Images</h3>
              <div className="grid grid-cols-3 gap-4">
                {[1, 2, 3].map((i) => (
                  <button 
                    key={i}
                    onClick={() => trySample(`https://picsum.photos/seed/craft${i}/400/400`)}
                    className="aspect-square rounded-xl bg-stone-50 border border-stone-200 flex flex-col items-center justify-center gap-2 hover:border-amber-300 transition-all group"
                  >
                    <ImageIcon size={20} className="text-stone-300 group-hover:text-amber-400" />
                    <span className="text-xs font-medium text-stone-400">Sample {i}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Result */}
          <div className="flex flex-col">
            <div className={`flex-1 flex flex-col items-center justify-center text-center p-8 rounded-3xl transition-all duration-500 ${selectedImage ? 'bg-white border border-stone-200 shadow-sm overflow-hidden' : 'border-2 border-dashed border-stone-200 bg-white/50'}`}>
              {isLoading ? (
                <div className="space-y-4">
                  <Loader2 size={48} className="text-amber-500 animate-spin mx-auto" />
                  <p className="text-gray-500 font-medium animate-pulse">AI is analyzing your masterpiece...</p>
                </div>
              ) : selectedImage ? (
                <div className="w-full h-full flex flex-col text-left animate-in fade-in duration-500">
                  <div className="aspect-video w-full rounded-2xl overflow-hidden mb-8 border border-stone-100">
                    <img src={selectedImage} alt="Uploaded item" className="w-full h-full object-cover" />
                  </div>
                  
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles size={16} className="text-amber-500" />
                    <span className="text-xs font-bold text-amber-500 uppercase tracking-widest">AI Analysis Result</span>
                  </div>
                  
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Description</h4>
                      <p className="text-gray-800 leading-relaxed text-lg font-medium">
                        {description}
                      </p>
                    </div>
                    
                    <button 
                      onClick={() => {setSelectedImage(null); setDescription(null);}}
                      className="text-sm font-bold text-[#312E81] hover:underline"
                    >
                      Analyze Another Image
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4 max-w-sm">
                  <Camera size={48} className="text-stone-300 mx-auto" />
                  <p className="text-gray-400 font-medium">
                    Upload an image to generate AI-powered descriptions and tags
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageDescriptionDemo;
