
import React, { useState } from 'react';
import { Language } from '../types';
import { TRANSLATIONS, MOCK_MATERIALS } from '../constants';
import { 
  Package, 
  MapPin, 
  Phone, 
  Truck, 
  Wrench, 
  Layers, 
  Navigation,
  Cpu,
  Info,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';

interface MaterialFinderProps {
  lang: Language;
  onItemClick?: (item: any) => void;
}

const MaterialFinder: React.FC<MaterialFinderProps> = ({ lang, onItemClick }) => {
  const t = TRANSLATIONS[lang];
  const [filter, setFilter] = useState<string>('ALL');

  const categories = [
    { id: 'ALL', label: lang === 'EN' ? 'All' : 'அனைத்தும்', icon: Layers },
    { id: 'MACHINERY', label: lang === 'EN' ? 'Machinery' : 'இயந்திரங்கள்', icon: Cpu },
    { id: 'TOOLS', label: lang === 'EN' ? 'Tools' : 'கருவிகள்', icon: Wrench },
    { id: 'MATERIALS', label: lang === 'EN' ? 'Materials' : 'பொருட்கள்', icon: Package },
    { id: 'TRANSPORT', label: lang === 'EN' ? 'Transport' : 'போக்குவரத்து', icon: Truck },
  ];

  const filteredMaterials = filter === 'ALL' 
    ? MOCK_MATERIALS 
    : MOCK_MATERIALS.filter(m => m.category === filter);

  return (
    <div className="flex flex-col min-h-full bg-slate-50/50">
      <div className="p-4 space-y-6">
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <h2 className="text-2xl font-black tracking-tighter text-black uppercase italic">{t.materials}</h2>
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Verified Supply Chain</p>
          </div>
          <div className="bg-black p-2.5 rounded-2xl shadow-xl rotate-6">
            <MapPin size={18} className="text-blue-600" />
          </div>
        </div>

        {/* Category Scroll */}
        <div className="flex space-x-2 overflow-x-auto pb-4 -mx-4 px-4 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`flex items-center space-x-2 px-5 py-3 rounded-2xl whitespace-nowrap text-[10px] font-black uppercase tracking-widest transition-all ${
                filter === cat.id 
                  ? 'bg-blue-600 text-white shadow-xl shadow-blue-200 ring-4 ring-blue-50 scale-105' 
                  : 'bg-white text-slate-500 border border-slate-100 hover:bg-slate-50'
              }`}
            >
              <cat.icon size={14} strokeWidth={3} />
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Machinery/Tools List */}
        <div className="space-y-5 pb-12">
          {filteredMaterials.map((item) => (
            <div key={item.id} className="group bg-white border border-slate-100 rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl hover:border-blue-100 transition-all">
              <div className="p-5">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex flex-col">
                    <div className="flex items-center space-x-2 mb-1.5">
                      <span className={`px-2 py-0.5 rounded-lg text-[8px] font-black uppercase tracking-widest ${
                        item.category === 'MACHINERY' ? 'bg-black text-white' :
                        item.category === 'TOOLS' ? 'bg-blue-600 text-white' : 'bg-slate-900 text-white'
                      }`}>
                        {item.category}
                      </span>
                      {item.isAvailable ? (
                        <span className="flex items-center text-[9px] text-blue-600 font-black uppercase tracking-tighter">
                          <ShieldCheck size={10} className="mr-0.5" /> READY
                        </span>
                      ) : (
                        <span className="text-[9px] text-slate-400 font-black uppercase tracking-tighter">
                          BOOKED
                        </span>
                      )}
                    </div>
                    <h3 className="font-bold text-black text-lg leading-tight tracking-tight">
                      {lang === 'EN' ? item.name : item.nameTa}
                    </h3>
                  </div>
                  <div className="text-right">
                    <div className="text-black font-black text-xl italic leading-none">
                      ₹{item.rentPrice || item.priceRange}
                    </div>
                    <div className="text-[9px] text-blue-600 font-black uppercase tracking-widest mt-1">{t.perDay}</div>
                  </div>
                </div>

                {item.specifications && (
                  <div className="bg-slate-50 border border-slate-100 rounded-2xl p-3 mb-5 flex items-start space-x-2.5">
                    <Info size={14} className="text-blue-600 mt-0.5 flex-shrink-0" />
                    <p className="text-[11px] text-slate-600 leading-relaxed font-bold italic">
                      {item.specifications}
                    </p>
                  </div>
                )}

                <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                  <div className="flex flex-col">
                    <span className="text-[11px] font-black text-black uppercase tracking-tight">{item.shopName}</span>
                    <div className="flex items-center text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">
                      <Navigation size={10} className="mr-1 text-blue-600" /> {item.distance} KM AWAY
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button 
                      onClick={() => onItemClick?.(item)}
                      className="h-10 px-4 bg-slate-100 text-black rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center space-x-1.5 active:scale-95 transition-all hover:bg-black hover:text-white border border-transparent hover:border-black"
                    >
                      <span>VIEW</span>
                    </button>
                    <button className="w-10 h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center shadow-lg shadow-blue-200 active:scale-90 transition-all hover:bg-blue-700">
                      <Phone size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MaterialFinder;
