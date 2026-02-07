import React from 'react';
import { RegionInfo } from '../types';
import { MapPin, ArrowRight, Star } from 'lucide-react';

interface RegionPageProps {
  data: RegionInfo;
  onLocationSelect: (locationId: string) => void;
}

const RegionPage: React.FC<RegionPageProps> = ({ data, onLocationSelect }) => {
  return (
    <div className="animate-fade-in pb-20 bg-slate-50 min-h-screen">
      {/* Hero Section for Region */}
      <div className={`relative h-[60vh] flex items-center justify-center text-white overflow-hidden ${data.colorTheme}`}>
        <div className="absolute inset-0 bg-black/50 z-10 mix-blend-multiply"></div>
        <div className="absolute inset-0 z-0">
           <img 
            src={`https://bizweb.dktcdn.net/100/398/008/files/dac-trung-3-kien-truc-nha-o-tai-3-mien-bac-trung-nam-1.jpg?v=1717153106554`} 
            alt={data.title} 
            className="w-full h-full object-cover animate-zoom-in"
           />
        </div>
        <div className="relative z-20 text-center px-4 max-w-5xl mx-auto pt-10 animate-slide-up">
          <h1 className="text-5xl md:text-8xl font-serif font-bold mb-8 drop-shadow-2xl">{data.title}</h1>
          <div className="w-32 h-1 bg-white mx-auto mb-8 rounded-full"></div>
          <p className="text-xl md:text-3xl font-light opacity-95 drop-shadow-lg max-w-3xl mx-auto leading-relaxed text-slate-100">{data.subtitle}</p>
        </div>
      </div>

      {/* Intro Description */}
      <div className="container mx-auto px-4 py-24 animate-slide-up stagger-1">
        <div className="max-w-4xl mx-auto text-center bg-white p-12 rounded-3xl shadow-xl shadow-slate-200/50 relative border border-gray-50">
          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-primary text-white p-4 rounded-full shadow-lg ring-4 ring-white">
             <Star className="w-8 h-8 fill-current" />
          </div>
          <p className="text-xl md:text-2xl text-slate-700 leading-relaxed italic font-serif font-light">
            "{data.description}"
          </p>
        </div>
      </div>

      {/* Locations Grid */}
      <div className="container mx-auto px-4 pb-20">
        <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-16 text-center font-serif flex items-center justify-center gap-6 animate-slide-up stagger-2">
            <span className="w-16 h-px bg-slate-300"></span>
            Điểm Đến Nổi Bật
            <span className="w-16 h-px bg-slate-300"></span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {data.locations.map((loc, index) => (
            <div 
                key={loc.id} 
                onClick={() => onLocationSelect(loc.id)}
                className={`group bg-white rounded-[2rem] overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-teal-900/10 transition-all duration-500 transform hover:-translate-y-3 cursor-pointer flex flex-col h-full animate-slide-up border border-gray-100`}
                style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="relative h-80 overflow-hidden">
                <img 
                  src={loc.imageUrl} 
                  alt={loc.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-bold text-slate-900 shadow-sm z-10 tracking-wide uppercase">
                    Khám phá
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity"></div>
              </div>
              
              <div className="p-8 flex flex-col flex-grow relative">
                <div className="absolute -top-7 right-8 bg-primary text-white w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 group-hover:bg-teal-700">
                    <ArrowRight className="w-7 h-7" />
                </div>

                <h3 className="text-3xl font-bold text-slate-900 mb-4 font-serif group-hover:text-primary transition-colors pr-4 mt-2">
                    {loc.name}
                </h3>
                <p className="text-slate-600 mb-8 line-clamp-3 text-base leading-relaxed flex-grow font-light">{loc.shortDescription}</p>
                
                <div className="space-y-6 pt-6 border-t border-slate-100">
                   <div className="flex flex-wrap gap-2">
                    {loc.highlights.slice(0, 3).map((hl, idx) => (
                      <span key={idx} className="bg-slate-50 text-slate-600 px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider border border-slate-200">
                        {hl.name}
                      </span>
                    ))}
                   </div>
                   
                   <button className="w-full py-4 rounded-xl bg-slate-50 text-slate-800 font-bold text-sm border border-slate-200 group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-300 flex items-center justify-center gap-2">
                       <MapPin className="w-4 h-4" /> Xem Chi Tiết
                   </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RegionPage;