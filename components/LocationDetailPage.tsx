import React from 'react';
import { LocationData, HighlightData } from '../types';
import { ArrowLeft, MapPin, Calendar, Leaf, History, Info, ChevronRight, Star, MousePointerClick } from 'lucide-react';

interface LocationDetailPageProps {
  location: LocationData;
  onBack: () => void;
  onHighlightSelect: (highlight: HighlightData) => void;
}

const LocationDetailPage: React.FC<LocationDetailPageProps> = ({ location, onBack, onHighlightSelect }) => {
  return (
    <div className="animate-fade-in pb-24 pt-0 bg-white">
      {/* Immersive Header */}
      <div className="relative h-[75vh] w-full overflow-hidden">
        <img 
          src={location.imageUrl} 
          alt={location.name} 
          className="w-full h-full object-cover animate-zoom-in"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/40 via-transparent to-slate-900/90"></div>
        
        {/* Navigation Bar inside Header */}
        <div className="absolute top-0 left-0 right-0 z-40 p-6">
            <div className="container mx-auto">
            <button 
                onClick={onBack}
                className="bg-black/30 backdrop-blur-md text-white border border-white/20 px-8 py-3 rounded-full hover:bg-white hover:text-slate-900 flex items-center gap-2 font-bold transition-all duration-300 transform hover:-translate-x-1 hover:shadow-lg"
            >
                <ArrowLeft className="w-5 h-5" /> Quay lại
            </button>
            </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 pb-20 pt-32 px-4 bg-gradient-to-t from-slate-900 to-transparent text-white animate-slide-up">
          <div className="container mx-auto max-w-6xl">
             <div className="flex items-center gap-3 text-teal-300 font-bold tracking-widest uppercase mb-6 text-sm md:text-base">
                <span className="bg-teal-900/50 px-4 py-1.5 rounded-lg backdrop-blur-md border border-teal-500/50 flex items-center gap-2">
                    <MapPin className="w-4 h-4" /> Điểm đến Việt Nam
                </span>
             </div>
             <h1 className="text-5xl md:text-8xl font-serif font-bold mb-8 drop-shadow-2xl leading-none">{location.name}</h1>
             <p className="text-xl md:text-3xl opacity-90 max-w-4xl font-light leading-relaxed drop-shadow-lg border-l-4 border-primary pl-8 text-slate-100">
                 {location.shortDescription}
             </p>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="container mx-auto px-4 py-20 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20">
          
          {/* Left Column: Main Text (8 cols) */}
          <div className="lg:col-span-8 space-y-20 animate-slide-up stagger-1">
            
            {/* Overview */}
            <section>
              <h2 className="text-3xl font-serif font-bold text-slate-900 mb-8 flex items-center gap-4 border-b border-gray-200 pb-6">
                <Info className="text-primary w-8 h-8" /> Tổng Quan Chi Tiết
              </h2>
              <p className="text-slate-800 leading-8 text-xl text-justify font-light">
                {location.details.overview}
              </p>
            </section>

             {/* Highlights Grid - CHANGED to Cards */}
             <section>
                <h2 className="text-3xl font-serif font-bold text-slate-900 mb-10 flex items-center gap-4">
                    <Star className="text-accent w-8 h-8 fill-current" /> Trải Nghiệm Phải Thử
                </h2>
                <div className="grid md:grid-cols-2 gap-8">
                    {location.highlights.map((highlight) => (
                        <div 
                            key={highlight.id}
                            onClick={() => onHighlightSelect(highlight)}
                            className="group relative h-72 rounded-[2rem] overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                        >
                            <img src={highlight.imageUrl} alt={highlight.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"/>
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent">
                                <div className="absolute bottom-0 left-0 p-8 w-full">
                                    <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                                        {highlight.name} <ChevronRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </h3>
                                    <p className="text-white/80 text-sm flex items-center gap-2 opacity-80 group-hover:opacity-100 transition-opacity font-medium tracking-wide">
                                        <MousePointerClick className="w-4 h-4" /> Chạm để xem chi tiết
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* History & Culture */}
            <section className="bg-orange-50 p-12 rounded-[2.5rem] border border-orange-100">
               <h2 className="text-2xl font-serif font-bold text-orange-900 mb-6 flex items-center gap-3">
                <History className="w-7 h-7" /> Lịch Sử & Văn Hóa
              </h2>
              <p className="text-slate-800 leading-8 text-lg text-justify font-light">
                {location.details.history}
              </p>
            </section>

            {/* Ecology */}
            <section>
               <h2 className="text-2xl font-serif font-bold text-teal-900 mb-6 flex items-center gap-3">
                <Leaf className="text-primary w-7 h-7" /> Thiên Nhiên & Hệ Sinh Thái
              </h2>
              <div className="bg-teal-50 p-10 rounded-[2.5rem] border border-teal-100">
                <p className="text-slate-800 leading-8 text-lg text-justify font-light">
                    {location.details.ecology}
                </p>
              </div>
            </section>
          </div>

          {/* Right Column: Info Box & Eco Message (4 cols) */}
          <div className="lg:col-span-4 space-y-12 animate-slide-up stagger-2">
            
            {/* Key Information Card */}
            <div className="bg-white rounded-[2rem] shadow-2xl shadow-slate-200 border border-gray-100 p-10 sticky top-28">
                <h3 className="text-2xl font-bold mb-8 pb-6 border-b border-gray-100 text-slate-900 font-serif">Cẩm Nang Du Lịch</h3>
                
                <div className="space-y-10">
                    <div>
                        <div className="flex items-center gap-3 text-primary font-bold mb-3 uppercase text-xs tracking-widest">
                            <Calendar className="w-4 h-4" /> Thời điểm lý tưởng
                        </div>
                        <p className="text-slate-800 font-medium leading-relaxed text-lg">{location.details.bestTime}</p>
                    </div>

                    <div>
                         <div className="flex items-center gap-3 text-primary font-bold mb-3 uppercase text-xs tracking-widest">
                            <Info className="w-4 h-4" /> Lời khuyên
                        </div>
                         <p className="text-slate-700 text-base leading-relaxed italic bg-blue-50/50 p-6 rounded-2xl border border-blue-100 text-blue-900/80">
                            "{location.details.travelTips}"
                        </p>
                    </div>
                </div>
            </div>

            {/* Eco Message Card - IMPORTANT */}
            <div className="bg-gradient-to-br from-teal-800 to-slate-900 rounded-[2rem] shadow-2xl p-10 text-white relative overflow-hidden group">
                <div className="absolute top-0 right-0 opacity-10 transform translate-x-1/4 -translate-y-1/4 group-hover:scale-110 transition-transform duration-700">
                    <Leaf className="w-48 h-48" />
                </div>
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-3 relative z-10 text-teal-200">
                    <Leaf className="w-6 h-6" /> Thông Điệp Xanh
                </h3>
                <p className="text-white/90 leading-relaxed font-light text-lg relative z-10 mb-8 border-l-2 border-teal-500 pl-4">
                    {location.details.ecoMessage}
                </p>
                <div className="pt-6 border-t border-white/10 relative z-10 flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-teal-400 animate-pulse"></div>
                    <p className="text-xs text-teal-200 uppercase tracking-widest font-bold">Du lịch có trách nhiệm</p>
                </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationDetailPage;