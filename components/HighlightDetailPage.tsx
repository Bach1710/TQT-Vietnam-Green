import React, { useEffect, useState } from 'react';
import { HighlightData } from '../types';
import { ArrowLeft, Star, Camera, Compass, Lightbulb, MapPin, CheckCircle, Info, ArrowUp } from 'lucide-react';

interface HighlightDetailPageProps {
  highlight: HighlightData;
  parentLocationName: string;
  onBack: () => void;
}

const HighlightDetailPage: React.FC<HighlightDetailPageProps> = ({ highlight, parentLocationName, onBack }) => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="animate-fade-in bg-white min-h-screen font-sans text-slate-800">
       {/* Navigation Bar inside Header */}
        <div className="fixed top-0 left-0 right-0 z-50 p-6 pointer-events-none">
            <div className="container mx-auto">
            <button 
                onClick={onBack}
                className="pointer-events-auto bg-white/90 backdrop-blur-md text-slate-900 border border-slate-200 px-6 py-3 rounded-full hover:bg-primary hover:text-white shadow-lg flex items-center gap-2 font-bold transition-all duration-300 transform hover:-translate-x-1"
            >
                <ArrowLeft className="w-5 h-5" /> Trở về {parentLocationName}
            </button>
            </div>
        </div>

      {/* Hero Image with Parallax */}
      <div className="relative h-[70vh] overflow-hidden">
        <div className="w-full h-full animate-zoom-in">
            <img 
                src={highlight.imageUrl} 
                alt={highlight.name} 
                className="w-full h-full object-cover will-change-transform"
                style={{ transform: `translateY(${Math.max(0, scrollY) * 0.4}px)` }}
            />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-20 text-white animate-slide-up">
            <div className="container mx-auto max-w-6xl">
                 <div className="flex items-center gap-2 text-teal-300 font-bold mb-6 tracking-widest uppercase text-sm">
                    <Star className="w-4 h-4 fill-current" /> Trải nghiệm nổi bật
                </div>
                <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 drop-shadow-2xl leading-tight">{highlight.name}</h1>
                <div className="flex items-center gap-3 text-xl opacity-90 font-light pl-1">
                    <MapPin className="w-6 h-6 text-teal-400" />
                    <span>{parentLocationName}</span>
                </div>
            </div>
        </div>
      </div>

      {/* Content Container */}
      <div className="container mx-auto px-6 py-20 max-w-6xl relative z-10 -mt-10">
         
         <div className="grid lg:grid-cols-12 gap-12">
             
             {/* Left Column: Main Content (8 cols) */}
             <div className="lg:col-span-8 space-y-16 animate-slide-up stagger-1">
                 
                 {/* Introduction / Description */}
                 <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl shadow-slate-200/50 border border-slate-100">
                    <h2 className="text-3xl font-serif font-bold text-slate-900 mb-6 flex items-center gap-3">
                        <Camera className="w-8 h-8 text-primary" /> Khám Phá Chi Tiết
                    </h2>
                    <div className="text-lg text-slate-700 leading-8 text-justify font-light space-y-6">
                        {/* Render full description with line breaks */}
                        {highlight.fullDescription ? (
                            highlight.fullDescription.split('\n').map((paragraph, idx) => (
                                <p key={idx}>{paragraph}</p>
                            ))
                        ) : (
                            <p>{highlight.description}</p>
                        )}
                    </div>
                 </div>

                 {/* Photo Gallery */}
                 {highlight.subImages && highlight.subImages.length > 0 && (
                     <div>
                        <h3 className="text-2xl font-serif font-bold text-slate-900 mb-8 pl-4 border-l-4 border-primary">Thư Viện Ảnh</h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            {highlight.subImages.map((img, idx) => (
                                <div key={idx} className={`rounded-2xl overflow-hidden shadow-md group h-64 ${idx === 0 ? 'md:col-span-2 md:h-96' : ''}`}>
                                    <img 
                                        src={img} 
                                        alt={`${highlight.name} ${idx + 1}`} 
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                </div>
                            ))}
                        </div>
                     </div>
                 )}
             </div>

             {/* Right Column: Facts & Tips (4 cols) */}
             <div className="lg:col-span-4 space-y-8 animate-slide-up stagger-2">
                 
                 {/* Interesting Facts Box */}
                 {highlight.facts && highlight.facts.length > 0 && (
                    <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200">
                        <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2 uppercase tracking-wide">
                            <Info className="w-5 h-5 text-blue-600" /> Thông Tin Thú Vị
                        </h3>
                        <ul className="space-y-4">
                            {highlight.facts.map((fact, idx) => (
                                <li key={idx} className="flex items-start gap-3 text-slate-700">
                                    <CheckCircle className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                                    <span className="text-base font-medium">{fact}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                 )}

                 {/* Activity Tip Box */}
                 <div className="bg-amber-50 rounded-3xl p-8 border border-amber-100 sticky top-28 shadow-lg shadow-amber-100/50">
                     <h3 className="text-xl font-bold text-amber-800 mb-6 flex items-center gap-2 uppercase tracking-wide">
                         <Compass className="w-5 h-5" /> Lời Khuyên Hữu Ích
                     </h3>
                     
                     <div className="relative">
                        <Lightbulb className="w-8 h-8 text-amber-400 absolute -top-2 -left-2 opacity-20" />
                        <p className="text-amber-900 leading-relaxed italic text-lg relative z-10 pl-2">
                            "{highlight.activityTip}"
                        </p>
                     </div>
                     <div className="mt-8 w-16 h-1.5 bg-amber-200/50 rounded-full"></div>
                 </div>

             </div>
         </div>
      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-6 right-24 z-40 p-3 rounded-full shadow-xl transition-all duration-300 transform flex items-center justify-center border border-slate-100 ${
          scrollY > 400 
            ? 'translate-y-0 opacity-100 bg-white text-primary hover:bg-teal-50 hover:scale-110' 
            : 'translate-y-10 opacity-0 pointer-events-none'
        }`}
        title="Lên đầu trang"
      >
        <ArrowUp className="w-6 h-6" />
      </button>
    </div>
  );
};

export default HighlightDetailPage;
