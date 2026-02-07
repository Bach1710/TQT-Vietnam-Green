import React from 'react';
import { ECO_TIPS, PROTECTION_CONTENT } from '../constants';
import { Trash2, Zap, Sprout, HeartHandshake, Globe, AlertTriangle, ShieldCheck, Megaphone, CheckCircle } from 'lucide-react';

const getIcon = (name: string) => {
  switch (name) {
    case 'Trash2': return <Trash2 className="w-8 h-8" />;
    case 'Zap': return <Zap className="w-8 h-8" />;
    case 'Sprout': return <Sprout className="w-8 h-8" />;
    case 'HeartHandshake': return <HeartHandshake className="w-8 h-8" />;
    default: return <Globe className="w-8 h-8" />;
  }
};

const ProtectionPage: React.FC = () => {
  return (
    <div className="animate-fade-in bg-white text-slate-900">
      {/* Header */}
      <div className="bg-gradient-to-b from-teal-50 to-white py-32 px-4 text-center">
        <div className="container mx-auto max-w-4xl animate-slide-up">
           <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-teal-100 text-teal-900 font-bold text-xs uppercase tracking-widest mb-8">
              <ShieldCheck className="w-4 h-4" /> Bảo Vệ Hành Tinh Xanh
           </span>
           <h1 className="text-5xl md:text-8xl font-serif font-bold text-slate-900 mb-10 leading-tight">
             Chung Tay Giữ Gìn <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-teal-500">Việt Nam Tươi Đẹp</span>
           </h1>
           <p className="text-xl md:text-3xl text-slate-600 max-w-3xl mx-auto font-light leading-relaxed">
             Thiên nhiên không cần chúng ta. Chúng ta cần thiên nhiên. Hãy hành động ngay hôm nay.
           </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        
        {/* Reality & Consequences Section */}
        <div className="grid lg:grid-cols-2 gap-16 mb-40 items-stretch animate-slide-up stagger-1">
            <div className="bg-white p-10 md:p-14 rounded-[3rem] shadow-2xl shadow-slate-200 border border-gray-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-80 h-80 bg-red-50 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2 opacity-60"></div>
                
                <h2 className="text-4xl font-bold mb-10 font-serif flex items-center gap-4 text-red-700">
                    <AlertTriangle className="w-10 h-10" /> {PROTECTION_CONTENT.reality.title}
                </h2>
                
                <p className="text-slate-700 mb-10 text-xl leading-relaxed font-light">
                    {PROTECTION_CONTENT.reality.description}
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    {PROTECTION_CONTENT.reality.stats.map((stat, idx) => (
                        <div key={idx} className="bg-red-50 p-6 rounded-2xl text-center border border-red-100">
                            <div className="text-3xl font-bold text-red-700 mb-2">{stat.value}</div>
                            <div className="text-xs font-bold text-red-900 uppercase tracking-widest">{stat.label}</div>
                            <div className="text-sm text-red-600 mt-1 italic">{stat.unit}</div>
                        </div>
                    ))}
                </div>

                <div className="space-y-6">
                    <h3 className="font-bold text-slate-900 text-lg">Hậu quả nhãn tiền:</h3>
                    <ul className="space-y-4">
                        {PROTECTION_CONTENT.consequences.items.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-4 text-slate-700 text-lg">
                                <div className="mt-2 min-w-[8px] h-[8px] rounded-full bg-red-600"></div>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Propaganda / Manifesto */}
            <div className="relative rounded-[3rem] overflow-hidden shadow-2xl group min-h-[600px]">
                <img 
                    src="https://image.phunuonline.com.vn/fckeditor/upload/2022/20220415/images/hang-chuc-hecta-rung-tai-_791650051375.jpg" 
                    alt="Nature" 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-teal-950/90 via-teal-900/40 to-transparent flex flex-col justify-end p-12 md:p-16 text-white">
                     <Megaphone className="w-16 h-16 mb-8 text-teal-300" />
                     <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8">Tiếng Gọi Của Rừng</h2>
                     <p className="text-lg md:text-2xl font-light opacity-90 mb-10 leading-relaxed border-l-4 border-teal-500 pl-6">
                         "Chúng ta không thừa kế trái đất từ tổ tiên, chúng ta mượn nó từ con cháu."
                     </p>
                     <div className="flex gap-4">
                        <button className="bg-white text-teal-900 px-10 py-4 rounded-full font-bold hover:bg-teal-50 transition-colors shadow-lg">
                            Tham Gia Ngay
                        </button>
                     </div>
                </div>
            </div>
        </div>

        {/* Prevention Solutions */}
        <div className="mb-40 animate-slide-up stagger-2 bg-slate-50 rounded-[3rem] p-12 md:p-20">
            <h2 className="text-4xl md:text-6xl font-bold text-center mb-20 font-serif text-slate-900">
                {PROTECTION_CONTENT.prevention.title}
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
                {PROTECTION_CONTENT.prevention.steps.map((step, idx) => (
                    <div key={idx} className="bg-white p-10 rounded-[2rem] border border-gray-100 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group">
                        <div className="w-16 h-16 bg-teal-50 text-teal-700 rounded-2xl flex items-center justify-center mb-8 text-2xl font-bold group-hover:bg-primary group-hover:text-white transition-colors">
                            {idx + 1}
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900 mb-4">{step.title}</h3>
                        <p className="text-slate-600 leading-relaxed text-base font-light">
                            {step.desc}
                        </p>
                    </div>
                ))}
            </div>
        </div>

        {/* Actionable Tips Grid */}
        <div className="bg-slate-900 rounded-[3rem] p-10 md:p-24 text-white relative overflow-hidden animate-slide-up stagger-3 mb-20">
             <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
             
             <div className="relative z-10">
                <h2 className="text-4xl md:text-5xl font-bold text-center mb-20 font-serif">Hành Trang Du Lịch Xanh</h2>
                <div className="grid md:grid-cols-2 gap-10">
                {ECO_TIPS.map((tip, idx) => (
                    <div key={idx} className="flex gap-8 p-8 rounded-3xl bg-white/5 hover:bg-white/10 transition-colors border border-white/10 items-start">
                    <div className="shrink-0 w-20 h-20 bg-gradient-to-br from-primary to-teal-600 rounded-2xl flex items-center justify-center text-white shadow-xl">
                        {getIcon(tip.iconName)}
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold mb-3 text-teal-200">{tip.title}</h3>
                        <p className="text-slate-300 text-lg leading-relaxed font-light">{tip.content}</p>
                    </div>
                    </div>
                ))}
                </div>
             </div>
        </div>

      </div>
    </div>
  );
};

export default ProtectionPage;