
import React from 'react';
import { Brain, Camera, Video, Sparkles, FileText, Landmark } from 'lucide-react';
import { AI_TOOLS } from '../constants';

interface AiToolsProps {
  onToolClick: (toolId: string) => void;
}

const AiTools: React.FC<AiToolsProps> = ({ onToolClick }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Brain': return <Brain className="text-indigo-600" />;
      case 'Camera': return <Camera className="text-amber-600" />;
      case 'Video': return <Video className="text-rose-600" />;
      case 'FileText': return <FileText className="text-emerald-600" />;
      case 'Landmark': return <Landmark className="text-cyan-600" />;
      default: return <Brain />;
    }
  };

  return (
    <section id="ai-tools-section" className="py-24 bg-[#fdfcf8] relative">
      {/* Background Dots */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-[10px] font-bold uppercase tracking-wider mb-6">
            <Sparkles size={12} /> Powered by AI
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
            Empowering Artisans with <span className="text-[#D97706]">Smart Technology</span>
          </h2>
          <p className="text-gray-500 max-w-3xl mx-auto text-lg">
            Our AI tools help traditional craftspeople tell their stories, reach global markets, and grow their businesses while preserving cultural heritage
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {AI_TOOLS.map((tool) => (
            <div 
              key={tool.id} 
              onClick={() => onToolClick(tool.id)}
              className="bg-[#FAF9F6] border border-stone-200 rounded-3xl p-8 hover:bg-white hover:shadow-xl hover:shadow-stone-200/50 transition-all duration-300 group flex flex-col cursor-pointer hover:-translate-y-1"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-sm">
                  {getIcon(tool.icon)}
                </div>
                <span className="text-[10px] uppercase tracking-widest font-bold text-indigo-700 bg-indigo-50 px-2 py-1 rounded">
                  {tool.category}
                </span>
              </div>
              
              <h3 className="text-xl font-serif font-bold text-[#312E81] mb-3">{tool.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-4 flex-1">
                {tool.description}
              </p>
              
              <div className="mt-4 flex items-center gap-2 text-[#D97706] text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                Try Demo <Sparkles size={14} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AiTools;
