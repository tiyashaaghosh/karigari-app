
import React, { useState, useMemo } from 'react';
import { 
  ArrowLeft, MapPin, Sparkles, BookOpen, History, 
  Info, ChevronRight, Landmark, ExternalLink, Search,
  Compass, Globe, ShieldCheck, Palette, Layers,
  ChevronDown, Filter, X
} from 'lucide-react';

interface CraftItem {
  id: string;
  name: string;
  type: string;
  image: string;
  description: string;
}

interface StateHeritage {
  name: string;
  crafts: CraftItem[];
  history: string;
  coords: { top: string; left: string }; // Position on the map
}

const HERITAGE_DATA: Record<string, StateHeritage> = {
  'Jammu and Kashmir': {
    name: 'Jammu and Kashmir',
    history: 'A confluence of Persian and Central Asian influences, famous for its ethereal beauty and delicate crafts.',
    coords: { top: '8%', left: '35%' },
    crafts: [
      { id: 'jk1', name: 'Paper Mache', type: 'Painting/Sculpture', image: 'https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?auto=format&fit=crop&q=80&w=600', description: 'Layered paper pulp molded and painted with intricate floral and geometric patterns.' },
      { id: 'jk2', name: 'Basholi Painting', type: 'Miniature Art', image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&q=80&w=600', description: 'Bold and vigorous colors used to depict themes from Rasamanjari and Gita Govinda.' },
      { id: 'jk3', name: 'Kashmiri Walnut Carving', type: 'Woodwork', image: 'https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?auto=format&fit=crop&q=80&w=600', description: 'Deep, intricate carving on seasoned walnut wood, often depicting lotuses or chenar leaves.' }
    ]
  },
  'Himachal Pradesh': {
    name: 'Himachal Pradesh',
    history: 'Reflecting the serenity of the Himalayas, its arts are known for their spiritual and rhythmic qualities.',
    coords: { top: '15%', left: '42%' },
    crafts: [
      { id: 'hp1', name: 'Kangra Painting', type: 'Miniature Art', image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&q=80&w=600', description: 'A lyrical and refined style of painting known for its soft colors and poetic themes.' },
      { id: 'hp2', name: 'Chamba Rumal', type: 'Embroidery', image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=600', description: 'Pictorial embroidery where the design appears identical on both sides of the fabric.' },
      { id: 'hp3', name: 'Kullu Shawls', type: 'Weaving', image: 'https://images.unsplash.com/photo-1610189012903-455b5420387b?auto=format&fit=crop&q=80&w=600', description: 'Woolen shawls featuring vibrant geometric patterns inspired by the local landscape.' }
    ]
  },
  'Rajasthan': {
    name: 'Rajasthan',
    history: 'The land of colors and royalty, where every stone and fabric tells a story of valor and beauty.',
    coords: { top: '35%', left: '25%' },
    crafts: [
      { id: 'rj1', name: 'Meenakari', type: 'Enameling', image: 'https://images.unsplash.com/photo-1590059345200-e220e87d1dfc?auto=format&fit=crop&q=80&w=600', description: 'The art of coloring and ornamenting the surface of metals by fusing over it brilliant colors.' },
      { id: 'rj2', name: 'Molela Terracotta', type: 'Pottery', image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&q=80&w=600', description: 'Unique hollow terracotta plaques traditionally used as votive offerings.' },
      { id: 'rj3', name: 'Kavad Art', type: 'Storytelling', image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&q=80&w=600', description: 'A multi-panelled mobile wooden temple used to narrate myths and legends.' },
      { id: 'rj4', name: 'Jaipur Blue Pottery', type: 'Pottery', image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&q=80&w=600', description: 'Distinct blue-and-white pottery that does not use clay, made from quartz powder and glass.' }
    ]
  },
  'Gujarat': {
    name: 'Gujarat',
    history: 'A vibrant coastal state known for its intricate textiles and powerful tribal art forms.',
    coords: { top: '48%', left: '15%' },
    crafts: [
      { id: 'gj1', name: 'Mata Ni Pachedi', type: 'Painting', image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&q=80&w=600', description: 'Traditional cloth painting dedicated to the Goddess, used by nomadic communities.' },
      { id: 'gj2', name: 'Roghan Art', type: 'Textile', image: 'https://images.unsplash.com/photo-1610030469668-935102a9e55c?auto=format&fit=crop&q=80&w=600', description: 'Paintings on fabric using castor oil and natural pigments, creating symmetrical patterns.' },
      { id: 'gj3', name: 'Pithora Painting', type: 'Tribal Art', image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&q=80&w=600', description: 'Ritualistic wall paintings by the Rathwa tribe representing cosmology and social life.' }
    ]
  },
  'Bihar': {
    name: 'Bihar',
    history: 'Heart of the ancient Mithila region, Bihar is a powerhouse of folk narrative and symbolic art.',
    coords: { top: '42%', left: '65%' },
    crafts: [
      { id: 'br1', name: 'Madhubani Painting', type: 'Painting', image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&q=80&w=600', description: 'Mithila art known for geometric patterns and depictions of nature and mythology.' },
      { id: 'br2', name: 'Manjusha Art', type: 'Painting', image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&q=80&w=600', description: 'A scroll-based art form featuring snake motifs and narrative storytelling.' },
      { id: 'br3', name: 'Patna Qalam', type: 'Miniature Art', image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&q=80&w=600', description: 'The Company Style of painting that flourished in Patna during the 18th century.' }
    ]
  },
  'Maharashtra': {
    name: 'Maharashtra',
    history: 'A state with a rich legacy of tribal expressions and rhythmic folk traditions.',
    coords: { top: '60%', left: '30%' },
    crafts: [
      { id: 'mh1', name: 'Warli Painting', type: 'Tribal Art', image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&q=80&w=600', description: 'Monochromatic wall paintings using basic geometric shapes like circles and triangles.' },
      { id: 'mh2', name: 'Pinguli Chitrakathi', type: 'Storytelling', image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&q=80&w=600', description: 'A folk storytelling tradition using handcrafted pictures and shadow puppets.' },
      { id: 'mh3', name: 'Paithani Weaving', type: 'Textile', image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=600', description: 'Luxurious silk sarees with gold borders and kaleidoscopic pallus.' }
    ]
  },
  'Karnataka': {
    name: 'Karnataka',
    history: 'Home to majestic dynasties like Vijayanagara, its art is deeply rooted in royal patronage and spiritual fervor.',
    coords: { top: '78%', left: '32%' },
    crafts: [
      { id: 'ka1', name: 'Mysore Silk Weaving', type: 'Textile', image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=600', description: 'Known for its weightless texture and pure gold zari, reflecting royal elegance.' },
      { id: 'ka2', name: 'Ganjifa Art', type: 'Card Painting', image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&q=80&w=600', description: 'Circular hand-painted playing cards traditionally made from paper or cloth.' },
      { id: 'ka3', name: 'Chittara Art', type: 'Wall Painting', image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&q=80&w=600', description: 'Geometric wall art practiced by the Deewaru community for festive occasions.' }
    ]
  },
  'Kerala': {
    name: 'Kerala',
    history: 'God\'s own country, where art is a living expression of vibrant greenery and deep spiritual roots.',
    coords: { top: '90%', left: '35%' },
    crafts: [
      { id: 'kl1', name: 'Theyyam Face Art', type: 'Ritual Art', image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&q=80&w=600', description: 'Intricate face and body painting used in the sacred Theyyam ritual dance.' },
      { id: 'kl2', name: 'Kerala Mural', type: 'Wall Painting', image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&q=80&w=600', description: 'Epic wall paintings using natural dyes found in temples and palaces across Kerala.' },
      { id: 'kl3', name: 'Aranmula Mirror', type: 'Metalwork', image: 'https://images.unsplash.com/photo-1590059345200-e220e87d1dfc?auto=format&fit=crop&q=80&w=600', description: 'Unique metal-alloy mirrors made with a secret composition, reflecting light differently than glass.' }
    ]
  },
  'Tamil Nadu': {
    name: 'Tamil Nadu',
    history: 'A land of towering temples and ancient traditions that have remained unchanged for centuries.',
    coords: { top: '88%', left: '48%' },
    crafts: [
      { id: 'tn1', name: 'Tanjore Painting', type: 'Religious Art', image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&q=80&w=600', description: 'Iconic paintings using gold foil, semi-precious stones, and vibrant colors on wooden planks.' },
      { id: 'tn2', name: 'Kanchipuram Silk', type: 'Weaving', image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=600', description: 'Distinguished by its heavy weight and temple-inspired patterns in pure silk and gold.' },
      { id: 'tn3', name: 'Chola Bronzes', type: 'Sculpture', image: 'https://images.unsplash.com/photo-1590059345200-e220e87d1dfc?auto=format&fit=crop&q=80&w=600', description: 'Exquisite lost-wax bronze castings of deities, a hallmark of South Indian art.' }
    ]
  },
  'Odisha': {
    name: 'Odisha',
    history: 'Where the spirit of the Jagannath cult infuses every artistic creation with divinity.',
    coords: { top: '58%', left: '72%' },
    crafts: [
      { id: 'or1', name: 'Pattachitra', type: 'Scroll Painting', image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&q=80&w=600', description: 'Cloth-based paintings with fine lines and intricate motifs depicting sacred themes.' },
      { id: 'or2', name: 'Silver Filigree', type: 'Metalwork', image: 'https://images.unsplash.com/photo-1590059345200-e220e87d1dfc?auto=format&fit=crop&q=80&w=600', description: 'Tarakasi work where silver wires are twisted into delicate, lace-like patterns.' },
      { id: 'or3', name: 'Saura Painting', type: 'Tribal Art', image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&q=80&w=600', description: 'Wall paintings by the Saura tribe, similar to Warli but with distinct icons and geometry.' }
    ]
  },
  'Assam': {
    name: 'Assam',
    history: 'The gateway to the Northeast, known for its golden silk and rich bamboo heritage.',
    coords: { top: '38%', left: '90%' },
    crafts: [
      { id: 'as1', name: 'Muga Silk Weaving', type: 'Textile', image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=600', description: 'Golden silk exclusive to Assam, known for its natural sheen and extreme durability.' },
      { id: 'as2', name: 'Bamboo and Cane', type: 'Craft', image: 'https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?auto=format&fit=crop&q=80&w=600', description: 'A massive variety of utility and decorative items crafted from abundant local bamboo.' },
      { id: 'as3', name: 'Majuli Mask Making', type: 'Ritual Craft', image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&q=80&w=600', description: 'Traditional bamboo and clay masks used in the Bhaona theatrical performances on Majuli island.' }
    ]
  },
  'Madhya Pradesh': {
    name: 'Madhya Pradesh',
    history: 'Central India\'s heartland, home to the largest tribal population and their unique Gond art.',
    coords: { top: '50%', left: '48%' },
    crafts: [
      { id: 'mp1', name: 'Gond Painting', type: 'Tribal Art', image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&q=80&w=600', description: 'Intricate patterns of dots and lines depicting the spiritual connection between nature and humans.' },
      { id: 'mp2', name: 'Bagh Prints', type: 'Textile', image: 'https://images.unsplash.com/photo-1610189012903-455b5420387b?auto=format&fit=crop&q=80&w=600', description: 'Traditional block printing using natural colors on cotton or silk fabrics.' },
      { id: 'mp3', name: 'Dhokra Metal Casting', type: 'Metalwork', image: 'https://images.unsplash.com/photo-1590059345200-e220e87d1dfc?auto=format&fit=crop&q=80&w=600', description: 'Ancient lost-wax casting technique used to create rustic metal sculptures.' }
    ]
  },
  'Uttar Pradesh': {
    name: 'Uttar Pradesh',
    history: 'A cultural melting pot where imperial Mughal elegance meets deep-rooted spiritual traditions.',
    coords: { top: '35%', left: '55%' },
    crafts: [
      { id: 'up1', name: 'Chikankari', type: 'Embroidery', image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=600', description: 'Delicate white-on-white hand embroidery originating from Lucknow.' },
      { id: 'up2', name: 'Banarasi Silk', type: 'Weaving', image: 'https://images.unsplash.com/photo-1610030469668-935102a9e55c?auto=format&fit=crop&q=80&w=600', description: 'Finest silk sarees from Varanasi, featuring gold and silver brocade work.' },
      { id: 'up3', name: 'Sanjhi Art', type: 'Stencil Art', image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&q=80&w=600', description: 'Intricate hand-cut paper designs traditionally used to decorate temple floors.' }
    ]
  },
  'West Bengal': {
    name: 'West Bengal',
    history: 'The land of the Bauls and great thinkers, its art is narrative, soulful, and deeply connected to the soil.',
    coords: { top: '50%', left: '80%' },
    crafts: [
      { id: 'wb1', name: 'Kalighat Painting', type: 'Painting', image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&q=80&w=600', description: 'Bold and satirical paintings depicting everyday life and mythology, once sold near the Kalighat temple.' },
      { id: 'wb2', name: 'Terracotta Art', type: 'Pottery', image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&q=80&w=600', description: 'Finely detailed terracotta work seen in the temples of Bishnupur.' },
      { id: 'wb3', name: 'Kantha Stitch', type: 'Embroidery', image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=600', description: 'A unique running stitch embroidery used to create decorative motifs on fabrics.' }
    ]
  },
  'Andhra Pradesh': {
    name: 'Andhra Pradesh',
    history: 'A state of grand empires, its art is characterized by bold colors and mythological grandeur.',
    coords: { top: '75%', left: '48%' },
    crafts: [
      { id: 'ap1', name: 'Kalamkari', type: 'Painting', image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&q=80&w=600', description: 'Hand-painted or block-printed cotton textile using natural dyes, depicting religious epics.' },
      { id: 'ap2', name: 'Leather Puppetry', type: 'Shadow Art', image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&q=80&w=600', description: 'Tholu Bommalata, where large leather puppets are manipulated behind a screen.' },
      { id: 'ap3', name: 'Kondapalli Toys', type: 'Toy Making', image: 'https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?auto=format&fit=crop&q=80&w=600', description: 'Lightweight wooden toys made from soft wood and painted in vibrant vegetable dyes.' }
    ]
  }
};

interface VirtualMuseumDemoProps {
  onBack: () => void;
}

const VirtualMuseumDemo: React.FC<VirtualMuseumDemoProps> = ({ onBack }) => {
  const [selectedState, setSelectedState] = useState<string | null>(null);
  const [selectedCraft, setSelectedCraft] = useState<CraftItem | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const stateData = selectedState ? HERITAGE_DATA[selectedState] : null;

  const filteredStates = useMemo(() => {
    return Object.keys(HERITAGE_DATA).filter(state => 
      state.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  return (
    <div className="bg-[#0c0c0e] min-h-screen text-stone-200 py-12 px-4 selection:bg-amber-500/30 font-sans overflow-hidden relative">
      {/* Background Decorative Texture */}
      <div className="fixed inset-0 bg-[url('https://www.transparenttextures.com/patterns/asfalt-light.png')] opacity-5 pointer-events-none -z-10"></div>
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-amber-500/5 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Cinematic Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-16">
          <div className="animate-in fade-in slide-in-from-left-8 duration-700">
            <button 
              onClick={onBack}
              className="flex items-center gap-2 text-stone-500 hover:text-amber-500 transition-colors mb-4 group"
            >
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
              <span className="text-sm font-medium">Exit Heritage Archive</span>
            </button>
            <div className="flex items-center gap-5">
              <div className="w-16 h-16 bg-amber-500/10 border border-amber-500/30 rounded-2xl flex items-center justify-center text-amber-500 shadow-[0_0_50px_-10px_rgba(245,158,11,0.2)]">
                <Globe size={36} className="animate-pulse" />
              </div>
              <div>
                <h1 className="text-4xl font-serif font-bold text-white tracking-tight leading-none">Artisan Heritage Atlas</h1>
                <p className="text-stone-500 text-[10px] mt-2 tracking-[0.4em] uppercase font-black opacity-80 flex items-center gap-2">
                   <ShieldCheck size={12} className="text-emerald-500" /> Complete Sub-Continent Registry
                </p>
              </div>
            </div>
          </div>

          {/* Search & Stats */}
          <div className="flex items-center gap-4 bg-stone-900/40 p-3 rounded-2xl border border-stone-800 backdrop-blur-md w-full md:w-auto">
             <div className="relative flex-1 md:w-64">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" />
                <input 
                  type="text" 
                  placeholder="Search states..." 
                  className="w-full bg-stone-950/50 border border-stone-800 rounded-xl py-2 pl-10 pr-4 text-xs outline-none focus:ring-1 focus:ring-amber-500/50 transition-all"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
             </div>
             <div className="w-px h-8 bg-stone-800"></div>
             <div className="hidden sm:flex flex-col items-end pr-4">
                <span className="text-[10px] font-black uppercase tracking-widest text-stone-500">Live Database</span>
                <span className="text-[10px] text-emerald-500 font-bold">28 States Protected</span>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* MAP INTERFACE - LEFT */}
          <div className="lg:col-span-7 relative bg-stone-950/40 rounded-[3.5rem] border border-stone-800/60 p-6 md:p-12 min-h-[650px] flex items-center justify-center group overflow-hidden shadow-2xl">
            {/* Ambient Background Grid */}
            <div className="absolute inset-0 bg-[radial-gradient(#262626_1px,transparent_1px)] bg-[size:30px_30px] opacity-10 pointer-events-none"></div>
            
            <div className="relative w-full h-full max-w-[600px] aspect-[4/5] animate-in fade-in zoom-in duration-1000 flex items-center justify-center">
              {/* Artistic India Map representation */}
              <div className="relative w-full h-full">
                {/* Proper India Map Image (Artistic Version) */}
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/e/e0/India_blank_map.svg" 
                  alt="Detailed India Map" 
                  className="w-full h-full opacity-20 invert grayscale brightness-150 transition-opacity group-hover:opacity-25 pointer-events-none"
                />

                {/* State Hotspots - Rendered from Data */}
                {Object.keys(HERITAGE_DATA).map((stateKey) => {
                  const data = HERITAGE_DATA[stateKey];
                  const isActive = selectedState === stateKey;
                  
                  return (
                    <button
                      key={stateKey}
                      onClick={() => {
                        setSelectedState(stateKey);
                        setSelectedCraft(null);
                      }}
                      className={`absolute group/pin transition-all duration-500 transform -translate-x-1/2 -translate-y-1/2 ${isActive ? 'z-30 scale-125' : 'z-20 hover:scale-110'}`}
                      style={{ top: data.coords.top, left: data.coords.left }}
                    >
                      {/* Pulse Ring */}
                      {isActive && <span className="absolute inset-0 bg-amber-500 rounded-full animate-ping opacity-25"></span>}
                      
                      {/* Pin Center */}
                      <div className={`relative w-4 h-4 rounded-full border-2 transition-all shadow-[0_0_20px_rgba(245,158,11,0.5)] ${isActive ? 'bg-amber-500 border-white ring-4 ring-amber-500/20' : 'bg-stone-900 border-amber-500 group-hover/pin:bg-amber-500'}`}></div>
                      
                      {/* Floating Indicator */}
                      <div className={`mt-3 px-3 py-1.5 rounded-lg border backdrop-blur-xl transition-all whitespace-nowrap shadow-2xl ${isActive ? 'bg-amber-500 border-amber-400 text-black font-black scale-100 opacity-100' : 'bg-stone-900/90 border-stone-800 text-stone-400 opacity-0 group-hover/pin:opacity-100 group-hover/pin:-translate-y-1'}`}>
                        <span className="text-[9px] uppercase tracking-widest">{stateKey}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Hint Overlay */}
            <div className="absolute bottom-10 left-10 flex items-center gap-4 animate-pulse">
               <div className="w-10 h-px bg-stone-700"></div>
               <p className="text-[10px] font-black text-stone-500 uppercase tracking-[0.4em]">Cartographic Navigation Active</p>
            </div>
          </div>

          {/* CONTENT PANEL - RIGHT */}
          <div className="lg:col-span-5 h-full">
            <div className="bg-stone-900/30 border border-stone-800/50 rounded-[3.5rem] p-8 md:p-12 shadow-2xl relative overflow-hidden flex flex-col min-h-[700px] backdrop-blur-3xl transition-all">
              
              {!selectedState ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center space-y-10 animate-in fade-in duration-700">
                  <div className="relative">
                    <div className="absolute inset-0 bg-amber-500/5 blur-[100px] rounded-full"></div>
                    <Compass size={80} className="text-stone-800 animate-spin-slow relative" />
                  </div>
                  <div className="max-w-xs">
                    <h3 className="text-2xl font-serif font-bold text-stone-300 mb-4">Voyage of Discovery</h3>
                    <p className="text-[10px] text-stone-600 leading-relaxed font-black uppercase tracking-[0.3em]">
                      Interact with the atlas to uncover the intricate tapestry of Indian folk art and master craftsmanship
                    </p>
                  </div>
                  <div className="flex gap-3">
                     {[1,2,3].map(i => <div key={i} className="w-1 h-1 rounded-full bg-stone-800"></div>)}
                  </div>
                </div>
              ) : (
                <div className="flex-1 flex flex-col animate-in fade-in slide-in-from-right-10 duration-500 h-full overflow-hidden">
                  {/* Close Selection */}
                  <button 
                    onClick={() => {setSelectedState(null); setSelectedCraft(null);}}
                    className="absolute top-8 right-8 p-2 text-stone-600 hover:text-white transition-colors"
                  >
                    <X size={20} />
                  </button>

                  {/* State Header */}
                  <div className="mb-10">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="px-2 py-0.5 bg-amber-500/10 text-amber-500 border border-amber-500/20 rounded text-[8px] font-black uppercase tracking-widest">
                        Territory Folder
                      </div>
                      <div className="h-px flex-1 bg-stone-800"></div>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight">{stateData?.name}</h2>
                    <p className="text-stone-400 text-sm leading-relaxed italic border-l-2 border-amber-500/30 pl-5">
                      "{stateData?.history}"
                    </p>
                  </div>

                  {/* Craft Grid */}
                  <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-10">
                    <div className="space-y-4">
                      <h4 className="text-[9px] font-black text-stone-600 uppercase tracking-[0.4em] mb-4">Heritage Catalog</h4>
                      <div className="grid grid-cols-1 gap-4">
                        {stateData?.crafts.map((craft) => (
                          <div
                            key={craft.id}
                            className={`flex flex-col gap-6 p-6 rounded-[2rem] border transition-all relative overflow-hidden group ${selectedCraft?.id === craft.id ? 'bg-amber-500/5 border-amber-500/40 ring-1 ring-amber-500/20' : 'bg-stone-900/40 border-stone-800 hover:border-stone-700'}`}
                          >
                            <div className="flex items-start gap-5">
                              <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0 border border-white/5 relative shadow-lg">
                                <img src={craft.image} alt={craft.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                                <div className="absolute inset-0 bg-stone-950/20 group-hover:bg-transparent transition-colors"></div>
                              </div>
                              <div className="flex-1">
                                <div className="flex justify-between items-start">
                                   <h5 className="text-lg font-bold text-white leading-tight">{craft.name}</h5>
                                   <Sparkles size={14} className="text-amber-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </div>
                                <div className="inline-block mt-2 px-2 py-0.5 bg-stone-800 text-amber-500 text-[8px] font-black uppercase tracking-widest rounded border border-white/5">
                                  {craft.type}
                                </div>
                                <p className="text-stone-400 text-xs mt-4 leading-relaxed line-clamp-2 group-hover:line-clamp-none transition-all duration-500">
                                  {craft.description}
                                </p>
                              </div>
                            </div>
                            
                            <div className="pt-4 border-t border-stone-800 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                               <button className="text-[9px] font-black text-stone-500 uppercase tracking-widest hover:text-amber-500 transition-colors flex items-center gap-2">
                                  Explore Technique <ChevronRight size={10} />
                               </button>
                               <button className="text-[9px] font-black text-amber-500 uppercase tracking-widest flex items-center gap-2">
                                  View 3D <Layers size={10} />
                               </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Interactive Footer */}
                  <div className="mt-8 pt-8 border-t border-stone-800 flex flex-col gap-4">
                     <button className="w-full py-4 bg-white text-black rounded-2xl text-[9px] font-black uppercase tracking-widest hover:bg-amber-500 hover:text-white transition-all shadow-xl flex items-center justify-center gap-3">
                        Launch Virtual Workshop <Compass size={14} />
                     </button>
                     <div className="flex items-center justify-between px-2">
                        <span className="text-[8px] font-black text-stone-600 uppercase tracking-widest">Source: Archaeological Survey of India</span>
                        <div className="flex gap-4">
                           <button className="text-[8px] font-black text-amber-500 uppercase tracking-widest hover:underline">Wiki</button>
                           <button className="text-[8px] font-black text-amber-500 uppercase tracking-widest hover:underline">Download Map</button>
                        </div>
                     </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* State Quick Navigation */}
        <div className="mt-12 p-8 bg-stone-900/20 border border-stone-800 rounded-[3rem] overflow-x-auto custom-scrollbar">
           <div className="flex items-center gap-4 min-w-max">
              <span className="text-[9px] font-black uppercase tracking-widest text-stone-600 mr-4">Quick Browse:</span>
              {filteredStates.map(state => (
                <button 
                  key={state}
                  onClick={() => setSelectedState(state)}
                  className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${selectedState === state ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/10' : 'bg-stone-900 text-stone-400 hover:text-white hover:bg-stone-800'}`}
                >
                  {state}
                </button>
              ))}
           </div>
        </div>
      </div>

      <style>{`
        .animate-spin-slow {
          animation: spin 30s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .custom-scrollbar::-webkit-scrollbar {
          height: 4px;
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #262626;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #404040;
        }
      `}</style>
    </div>
  );
};

export default VirtualMuseumDemo;
