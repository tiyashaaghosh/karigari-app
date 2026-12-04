
import React, { useState, useEffect } from 'react';
import { ArrowLeft, Video, Settings, Lightbulb, Loader2, Key } from 'lucide-react';
import { generateVideo } from '../services/geminiService';

declare global {
  interface Window {
    aistudio?: {
      hasSelectedApiKey: () => Promise<boolean>;
      openSelectKey: () => Promise<void>;
    };
  }
}

interface VideoCreationDemoProps {
  onBack: () => void;
}

const VideoCreationDemo: React.FC<VideoCreationDemoProps> = ({ onBack }) => {
  const [formData, setFormData] = useState({
    name: '',
    craftType: '',
    duration: '30 seconds (Instagram/Facebook)',
    style: '',
    description: '',
    cta: ''
  });
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [hasApiKey, setHasApiKey] = useState<boolean | null>(null);

  useEffect(() => {
    checkApiKey();
  }, []);

  const checkApiKey = async () => {
    const win = window as any;
    // 1. Check environment variables (Vite build-time or process.env polyfill)
    const envKey = win.process?.env?.GEMINI_API_KEY || 
                   win.process?.env?.API_KEY ||
                   win.process?.env?.GOOGLE_API_KEY ||
                   import.meta.env.VITE_GEMINI_API_KEY;
    
    if (envKey && envKey !== 'undefined' && envKey !== 'null') {
      console.log("API Key found in environment variables");
      setHasApiKey(true);
      return;
    }

    // 2. Try to fetch from server-side config endpoint
    try {
      console.log("Attempting to fetch API config from server...");
      const response = await fetch('/api/config');
      if (response.ok) {
        const data = await response.json();
        if (data.apiKey) {
          console.log("API Key found in server config");
          setHasApiKey(true);
          return;
        }
      } else {
        console.warn("Server config endpoint returned status:", response.status);
      }
    } catch (e) {
      console.warn("Failed to fetch runtime config in component:", e);
    }

    // 3. Fallback to window.aistudio (AI Studio specific)
    if (win.aistudio?.hasSelectedApiKey) {
      console.log("Checking AI Studio API key selection...");
      const has = await win.aistudio.hasSelectedApiKey();
      setHasApiKey(has);
    } else {
      console.log("No API key found in env or server, and AI Studio bridge missing. Assuming standalone environment.");
      // If window.aistudio is missing, we assume the environment handles the key (e.g. standalone Cloud Run)
      // The generateVideo function will throw a specific error if the key is actually missing.
      setHasApiKey(true);
    }
  };

  const handleOpenSelectKey = async () => {
    if (window.aistudio?.openSelectKey) {
      await window.aistudio.openSelectKey();
      setHasApiKey(true);
    }
  };

  const handleGenerate = async () => {
    if (!formData.name || !formData.craftType) {
      alert("Please fill in the required fields.");
      return;
    }

    setIsLoading(true);
    try {
      const prompt = `A professional promotional video for ${formData.name}, which is a ${formData.craftType} product. Style: ${formData.style}. Description: ${formData.description}. The video should feel premium and highlight Indian heritage. Call to Action: ${formData.cta}`;
      const url = await generateVideo(prompt, formData.duration.includes('Instagram') ? '9:16' : '16:9');
      setVideoUrl(url);
    } catch (error: any) {
      console.error("Video generation error in component:", error);
      if (error?.message?.includes("Requested entity was not found")) {
        setHasApiKey(false);
        alert("API Key error. This often means the API key is invalid or doesn't have access to Veo. Please re-select your paid API key.");
      } else if (error?.message?.includes("API Key is missing")) {
        setHasApiKey(false);
        alert("API Key is missing. Please ensure it is set in the AI Studio Secrets menu and re-publish, or use the 'Select API Key' button.");
      } else {
        alert(error?.message || "Failed to generate video. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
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
          <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
            <Video size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#312E81]">Auto Video Generation Demo</h1>
            <p className="text-gray-500 text-sm">Create engaging promotional videos for your crafts</p>
          </div>
        </div>

        {!hasApiKey ? (
          <div className="bg-white rounded-3xl p-12 border border-stone-200 shadow-sm text-center max-w-2xl mx-auto">
            <Key size={48} className="text-[#D97706] mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Paid API Key Required</h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Video generation requires a paid Google Cloud project API key. Please select your key to continue. 
              Learn more at <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" className="text-indigo-600 underline">billing documentation</a>.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button 
                onClick={handleOpenSelectKey}
                className="px-10 py-4 bg-[#D97706] text-white rounded-xl font-bold text-lg hover:bg-[#B45309] transition-all shadow-xl shadow-amber-200"
              >
                Select API Key
              </button>
              <button 
                onClick={checkApiKey}
                className="px-10 py-4 bg-white text-gray-700 border border-stone-200 rounded-xl font-bold text-lg hover:bg-gray-50 transition-all"
              >
                Check Again
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Left Column - Form */}
            <div className="bg-[#FAF9F6] rounded-3xl p-8 border border-stone-200 shadow-sm">
              <div className="flex items-center gap-2 mb-8">
                <Settings size={18} className="text-[#D97706]" />
                <h2 className="text-xl font-bold text-gray-800">Video Configuration</h2>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Product/Craft Name *</label>
                  <input 
                    type="text" 
                    placeholder="e.g., Handcrafted Blue Pottery Vase" 
                    className="w-full px-4 py-3 bg-white border border-stone-200 rounded-xl outline-none focus:ring-2 focus:ring-amber-200"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Craft Type *</label>
                  <select 
                    className="w-full px-4 py-3 bg-white border border-stone-200 rounded-xl outline-none focus:ring-2 focus:ring-amber-200 text-gray-500"
                    value={formData.craftType}
                    onChange={e => setFormData({...formData, craftType: e.target.value})}
                  >
                    <option value="">Select craft category</option>
                    <option>Handloom Weaving</option>
                    <option>Pottery & Ceramics</option>
                    <option>Woodwork</option>
                    <option>Metal Craft</option>
                    <option>Folk Painting</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Video Duration</label>
                  <select 
                    className="w-full px-4 py-3 bg-white border border-stone-200 rounded-xl outline-none focus:ring-2 focus:ring-amber-200 text-gray-500"
                    value={formData.duration}
                    onChange={e => setFormData({...formData, duration: e.target.value})}
                  >
                    <option>15 seconds (TikTok/Reels)</option>
                    <option>30 seconds (Instagram/Facebook)</option>
                    <option>60 seconds (YouTube Shorts)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Video Style</label>
                  <select 
                    className="w-full px-4 py-3 bg-white border border-stone-200 rounded-xl outline-none focus:ring-2 focus:ring-amber-200 text-gray-500"
                    value={formData.style}
                    onChange={e => setFormData({...formData, style: e.target.value})}
                  >
                    <option value="">Choose style</option>
                    <option>Cinematic</option>
                    <option>Time-lapse</option>
                    <option>Documentary</option>
                    <option>Minimalist</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Product Description</label>
                  <textarea 
                    rows={3}
                    placeholder="Brief description highlighting unique features, cultural significance, or crafting process..." 
                    className="w-full px-4 py-3 bg-white border border-stone-200 rounded-xl outline-none focus:ring-2 focus:ring-amber-200 resize-none"
                    value={formData.description}
                    onChange={e => setFormData({...formData, description: e.target.value})}
                  ></textarea>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Call to Action</label>
                  <input 
                    type="text" 
                    placeholder="e.g., Shop Now, Learn More, Visit Our Store" 
                    className="w-full px-4 py-3 bg-white border border-stone-200 rounded-xl outline-none focus:ring-2 focus:ring-amber-200"
                    value={formData.cta}
                    onChange={e => setFormData({...formData, cta: e.target.value})}
                  />
                </div>

                <button 
                  onClick={handleGenerate}
                  disabled={isLoading}
                  className="w-full py-4 bg-gradient-to-r from-[#D97706] to-[#EAB308] text-white rounded-xl font-bold text-lg shadow-xl shadow-amber-200 hover:opacity-90 transition-all flex items-center justify-center gap-2"
                >
                  {isLoading ? <Loader2 size={20} className="animate-spin" /> : <Video size={20} />}
                  Generate AI Video
                </button>
              </div>
            </div>

            {/* Right Column - Preview & Tips */}
            <div className="space-y-8">
              <div className={`aspect-video w-full flex flex-col items-center justify-center text-center p-8 rounded-3xl transition-all duration-500 ${videoUrl ? 'bg-black overflow-hidden' : 'border-2 border-dashed border-stone-200 bg-white/50'}`}>
                {isLoading ? (
                  <div className="space-y-4">
                    <Loader2 size={48} className="text-amber-500 animate-spin mx-auto" />
                    <div className="space-y-2">
                      <p className="text-gray-500 font-bold">Painting with pixels...</p>
                      <p className="text-xs text-gray-400">Video generation can take a few minutes. Please wait.</p>
                    </div>
                  </div>
                ) : videoUrl ? (
                  <video src={videoUrl} controls autoPlay className="w-full h-full object-contain" />
                ) : (
                  <div className="space-y-4 max-w-sm">
                    <Video size={48} className="text-stone-300 mx-auto" />
                    <p className="text-gray-400 font-medium">
                      Configure video settings and click "Generate AI Video" to create promotional content
                    </p>
                  </div>
                )}
              </div>

              {/* Video Tips Card */}
              <div className="bg-amber-50/50 border border-amber-100 rounded-3xl p-8">
                <div className="flex items-center gap-2 mb-6">
                  <Lightbulb size={18} className="text-amber-500" />
                  <h3 className="text-lg font-bold text-gray-800">Video Tips</h3>
                </div>
                <ul className="space-y-4 text-sm text-gray-600">
                  <li className="flex items-start gap-3">
                    <span className="text-gray-800 font-bold">• 15-30 seconds:</span> Perfect for social media engagement
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gray-800 font-bold">• Time-lapse style:</span> Great for showing craft creation process
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gray-800 font-bold">• Documentary style:</span> Ideal for storytelling and heritage
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gray-800 font-bold">• Clear CTA:</span> Include compelling call-to-action text
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VideoCreationDemo;
