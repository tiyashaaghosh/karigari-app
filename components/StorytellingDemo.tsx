
import React, { useState } from 'react';
import { ArrowLeft, Brain, Sparkles, Loader2 } from 'lucide-react';
import { generateStory, StoryInputs } from '../services/geminiService';

interface StorytellingDemoProps {
  onBack: () => void;
}

const StorytellingDemo: React.FC<StorytellingDemoProps> = ({ onBack }) => {
  const [formData, setFormData] = useState<StoryInputs>({
    name: '',
    craft: '',
    location: '',
    experience: '',
    specialty: '',
    inspiration: '',
  });
  const [generatedStory, setGeneratedStory] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    if (!formData.name || !formData.craft) {
      alert("Please fill in at least Name and Craft.");
      return;
    }
    setIsLoading(true);
    const story = await generateStory(formData);
    setGeneratedStory(story);
    setIsLoading(false);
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
          <span className="text-sm font-medium">Back to Home</span>
        </button>

        {/* Banner */}
        <div className="bg-[#f4f4f5] rounded-2xl p-6 mb-8 flex items-center gap-4 border border-stone-200">
          <div className="w-12 h-12 bg-[#e0e0fc] rounded-xl flex items-center justify-center text-[#312E81]">
            <Brain size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#312E81]">AI Storytelling Demo</h1>
            <p className="text-gray-500 text-sm">Create compelling artisan stories with cultural context</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Form */}
          <div className="bg-white rounded-3xl p-8 border border-stone-200 shadow-sm">
            <div className="flex items-center gap-2 mb-8">
              <Sparkles size={18} className="text-amber-500" />
              <h2 className="text-xl font-bold text-gray-800">Artisan Information</h2>
            </div>

            <div className="space-y-5">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Artisan Name *</label>
                <input 
                  type="text" 
                  placeholder="e.g., Ravi Kumar" 
                  className="w-full px-4 py-3 bg-white border border-stone-200 rounded-xl outline-none focus:ring-2 focus:ring-amber-200"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Craft/Skill *</label>
                <input 
                  type="text" 
                  placeholder="e.g., Blue Pottery, Handloom Weaving, Madhubani" 
                  className="w-full px-4 py-3 bg-white border border-stone-200 rounded-xl outline-none focus:ring-2 focus:ring-amber-200"
                  value={formData.craft}
                  onChange={e => setFormData({...formData, craft: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Location</label>
                <input 
                  type="text" 
                  placeholder="e.g., Jaipur, Rajasthan" 
                  className="w-full px-4 py-3 bg-white border border-stone-200 rounded-xl outline-none focus:ring-2 focus:ring-amber-200"
                  value={formData.location}
                  onChange={e => setFormData({...formData, location: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Years of Experience</label>
                <input 
                  type="text" 
                  placeholder="e.g., 15+ years" 
                  className="w-full px-4 py-3 bg-white border border-stone-200 rounded-xl outline-none focus:ring-2 focus:ring-amber-200"
                  value={formData.experience}
                  onChange={e => setFormData({...formData, experience: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Speciality/Signature Style</label>
                <input 
                  type="text" 
                  placeholder="e.g., Traditional Ceramic Art, Banarasi Silk" 
                  className="w-full px-4 py-3 bg-white border border-stone-200 rounded-xl outline-none focus:ring-2 focus:ring-amber-200"
                  value={formData.specialty}
                  onChange={e => setFormData({...formData, specialty: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Inspiration/Background</label>
                <textarea 
                  rows={4}
                  placeholder="What inspires their work? Family tradition? Cultural heritage?" 
                  className="w-full px-4 py-3 bg-white border border-stone-200 rounded-xl outline-none focus:ring-2 focus:ring-amber-200 resize-none"
                  value={formData.inspiration}
                  onChange={e => setFormData({...formData, inspiration: e.target.value})}
                ></textarea>
              </div>

              <button 
                onClick={handleGenerate}
                disabled={isLoading}
                className="w-full py-4 bg-gradient-to-r from-[#D97706] to-[#EAB308] text-white rounded-xl font-bold text-lg shadow-xl shadow-amber-200 hover:opacity-90 transition-all flex items-center justify-center gap-2"
              >
                {isLoading ? <Loader2 size={20} className="animate-spin" /> : <Brain size={20} />}
                Generate AI Story
              </button>
            </div>
          </div>

          {/* Right Column - Output */}
          <div className="flex flex-col">
            <div className={`flex-1 flex flex-col items-center justify-center text-center p-8 rounded-3xl transition-all duration-500 ${generatedStory ? 'bg-white border border-stone-200 shadow-sm' : 'border-2 border-dashed border-stone-200 bg-white/50'}`}>
              {isLoading ? (
                <div className="space-y-4">
                  <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mx-auto">
                    <Loader2 size={32} className="text-amber-500 animate-spin" />
                  </div>
                  <p className="text-gray-500 font-medium animate-pulse italic">Crafting a masterpiece story...</p>
                </div>
              ) : generatedStory ? (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 text-left">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center text-amber-600">
                      <Sparkles size={16} />
                    </div>
                    <span className="text-xs font-bold text-amber-600 uppercase tracking-widest">AI Story Generated</span>
                  </div>
                  <p className="text-xl font-serif leading-relaxed text-gray-800 first-letter:text-5xl first-letter:font-bold first-letter:mr-3 first-letter:float-left first-letter:text-[#D97706]">
                    {generatedStory}
                  </p>
                  <div className="mt-8 pt-8 border-t border-stone-100 flex justify-between items-center">
                    <span className="text-xs text-stone-400 font-medium">Ready for marketplace listing</span>
                    <button 
                      onClick={() => setGeneratedStory(null)}
                      className="text-sm font-bold text-[#312E81] hover:underline"
                    >
                      Reset Story
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4 max-w-sm">
                  <div className="w-20 h-20 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Brain size={40} className="text-stone-300" />
                  </div>
                  <p className="text-gray-400 font-medium">
                    Fill in the artisan details and click "Generate AI Story" to see the magic!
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

export default StorytellingDemo;
