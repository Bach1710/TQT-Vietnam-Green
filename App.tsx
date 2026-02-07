import React, { useState, useEffect } from 'react';
import { ViewState, LocationData, HighlightData } from './types';
import { NAV_LINKS, REGIONS_DATA } from './constants';
import RegionPage from './components/RegionPage';
import ProtectionPage from './components/ProtectionPage';
import LocationDetailPage from './components/LocationDetailPage';
import HighlightDetailPage from './components/HighlightDetailPage';
import QuizPage from './components/QuizPage';
import ChatWidget from './components/ChatWidget';
import { Menu, X, Facebook, Twitter, Instagram, Mail, ArrowRight, Leaf, Map, Zap, BookOpen } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [selectedLocationId, setSelectedLocationId] = useState<string | null>(null);
  const [selectedHighlight, setSelectedHighlight] = useState<HighlightData | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigate = (view: ViewState) => {
    setCurrentView(view);
    setIsMenuOpen(false);
    setSelectedLocationId(null);
    setSelectedHighlight(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLocationSelect = (locationId: string) => {
      setSelectedLocationId(locationId);
      setCurrentView('location-detail');
      window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleHighlightSelect = (highlight: HighlightData) => {
    setSelectedHighlight(highlight);
    setCurrentView('highlight-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const findLocationById = (id: string): LocationData | undefined => {
      const allLocations = [
          ...REGIONS_DATA.north.locations,
          ...REGIONS_DATA.central.locations,
          ...REGIONS_DATA.south.locations
      ];
      return allLocations.find(loc => loc.id === id);
  };

  const renderContent = () => {
    if (currentView === 'highlight-detail' && selectedHighlight && selectedLocationId) {
        const parentLocation = findLocationById(selectedLocationId);
        return (
            <HighlightDetailPage 
                highlight={selectedHighlight} 
                parentLocationName={parentLocation?.name || 'Điểm đến'} 
                onBack={() => {
                    setCurrentView('location-detail');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }} 
            />
        );
    }

    if (currentView === 'location-detail' && selectedLocationId) {
        const location = findLocationById(selectedLocationId);
        if (location) {
            return (
                <LocationDetailPage 
                    location={location} 
                    onBack={() => {
                        // Determine which region this location belongs to go back to correct tab
                        if (REGIONS_DATA.north.locations.find(l => l.id === location.id)) navigate('north');
                        else if (REGIONS_DATA.central.locations.find(l => l.id === location.id)) navigate('central');
                        else if (REGIONS_DATA.south.locations.find(l => l.id === location.id)) navigate('south');
                        else navigate('home');
                    }}
                    onHighlightSelect={handleHighlightSelect}
                />
            );
        }
    }

    switch (currentView) {
      case 'north':
        return <RegionPage data={REGIONS_DATA.north} onLocationSelect={handleLocationSelect} />;
      case 'central':
        return <RegionPage data={REGIONS_DATA.central} onLocationSelect={handleLocationSelect} />;
      case 'south':
        return <RegionPage data={REGIONS_DATA.south} onLocationSelect={handleLocationSelect} />;
      case 'protection':
        return <ProtectionPage />;
      case 'quiz':
        return <QuizPage />;
      default:
        return <HomeView onNavigate={navigate} />;
    }
  };

  const isDetailPage = currentView === 'location-detail' || currentView === 'highlight-detail' || currentView === 'quiz';

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-800 bg-white">
      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled || isDetailPage ? 'bg-white/95 backdrop-blur-md shadow-lg py-3 text-slate-900 border-b border-gray-100' : 'bg-transparent py-6 text-white'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div 
            onClick={() => navigate('home')} 
            className={`text-2xl font-serif font-bold flex items-center gap-2 cursor-pointer ${scrolled || isDetailPage ? 'text-primary' : 'text-white'}`}
          >
            <Leaf className="w-8 h-8" />
            <span>TQT-VN <span className={scrolled || isDetailPage ? 'text-slate-900' : 'text-teal-200'}>Green</span></span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            {NAV_LINKS.map(link => (
              <button
                key={link.id}
                onClick={() => navigate(link.id as ViewState)}
                className={`font-medium transition-colors hover:text-accent tracking-wide text-sm uppercase ${
                  currentView === link.id 
                    ? 'text-primary font-bold' 
                    : (scrolled || isDetailPage) ? 'text-slate-600' : 'text-white/90'
                }`}
              >
                {link.label}
              </button>
            ))}
            <button 
              onClick={() => navigate('protection')}
              className={`px-6 py-2 rounded-full font-bold text-sm transition-all shadow-md ${
                (scrolled || isDetailPage)
                  ? 'bg-primary text-white hover:bg-teal-900' 
                  : 'bg-white text-primary hover:bg-teal-50'
              }`}
            >
              Hành Động
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className={`md:hidden p-2 rounded-lg ${scrolled || isDetailPage ? 'text-slate-900' : 'text-white'}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-white shadow-2xl border-t border-gray-100 p-4 flex flex-col space-y-4 md:hidden animate-fade-in text-slate-900">
            {NAV_LINKS.map(link => (
              <button
                key={link.id}
                onClick={() => navigate(link.id as ViewState)}
                className={`text-left py-3 px-4 rounded-lg font-medium border-l-4 ${currentView === link.id ? 'bg-teal-50 text-primary border-primary' : 'border-transparent hover:bg-gray-50'}`}
              >
                {link.label}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow pt-0">
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-300 py-20">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-3xl font-serif font-bold text-white mb-6 flex items-center gap-2">
                <Leaf className="text-primary"/> TQT-VN Green
            </h3>
            <p className="opacity-80 leading-relaxed mb-8 max-w-md text-lg font-light">
              Chúng tôi cam kết lan tỏa tình yêu thiên nhiên và ý thức bảo vệ môi trường thông qua việc giới thiệu vẻ đẹp tuyệt mỹ của 3 miền đất nước.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-primary hover:text-white transition-all"><Facebook className="w-5 h-5"/></a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-primary hover:text-white transition-all"><Instagram className="w-5 h-5"/></a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-primary hover:text-white transition-all"><Twitter className="w-5 h-5"/></a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-primary hover:text-white transition-all"><Mail className="w-5 h-5"/></a>
            </div>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6 text-xl tracking-tight">Khám Phá</h4>
            <ul className="space-y-4">
              <li><button onClick={() => navigate('north')} className="hover:text-primary transition-colors hover:translate-x-1 duration-200 inline-block">Miền Bắc</button></li>
              <li><button onClick={() => navigate('central')} className="hover:text-primary transition-colors hover:translate-x-1 duration-200 inline-block">Miền Trung</button></li>
              <li><button onClick={() => navigate('south')} className="hover:text-primary transition-colors hover:translate-x-1 duration-200 inline-block">Miền Nam</button></li>
              <li><button onClick={() => navigate('quiz')} className="hover:text-primary transition-colors hover:translate-x-1 duration-200 inline-block">Thử Thách Xanh</button></li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-6 mt-16 pt-8 border-t border-slate-800 text-center text-sm opacity-50 font-light">
          © 2024 TQT-VN Green. All rights reserved. Built for environmental awareness.
        </div>
      </footer>

      {/* AI Chat Widget */}
      <ChatWidget />
    </div>
  );
};

// Internal Home View Component to keep file count low while maintaining clarity
interface HomeViewProps {
  onNavigate: (view: ViewState) => void;
}

const HomeView: React.FC<HomeViewProps> = ({ onNavigate }) => {
  return (
    <div className="animate-fade-in bg-white">
      {/* Hero Section */}
      <div className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://ongvove.com/uploads/0000/17/2024/11/04/lon1.jpg" 
            alt="Vietnam Nature" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 via-slate-900/20 to-slate-900/70"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto text-white mt-16">
          <span className="inline-block py-1 px-4 border border-white/30 rounded-full bg-white/10 backdrop-blur-md text-xs font-bold tracking-widest uppercase mb-8 animate-fade-in">
            Khám phá & Bảo tồn
          </span>
          <h1 className="text-5xl md:text-9xl font-serif font-bold mb-6 leading-tight drop-shadow-2xl tracking-tight">
            Vẻ Đẹp <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-200 via-white to-teal-200">Bất Tận</span>
          </h1>
          <p className="text-xl md:text-2xl opacity-90 mb-12 max-w-2xl mx-auto font-light leading-relaxed drop-shadow-lg text-slate-100">
            Hành trình khám phá di sản thiên nhiên hùng vĩ qua 3 miền đất nước và chung tay hành động vì một môi trường xanh bền vững.
          </p>
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
             <button 
               onClick={() => onNavigate('north')}
               className="px-10 py-4 bg-primary hover:bg-teal-900 text-white rounded-full font-bold transition-all transform hover:scale-105 shadow-xl hover:shadow-2xl flex items-center gap-2 text-lg border border-transparent"
             >
               Bắt Đầu Khám Phá <ArrowRight className="w-5 h-5" />
             </button>
             <button 
               onClick={() => onNavigate('quiz')}
               className="px-10 py-4 bg-transparent hover:bg-white/10 backdrop-blur-sm border border-white text-white rounded-full font-bold transition-all flex items-center gap-2 text-lg"
             >
               <BookOpen className="w-5 h-5" /> Thử Thách Xanh
             </button>
          </div>
        </div>
      </div>

      {/* Intro Grid */}
      <div className="bg-slate-50 py-32">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6">Hành Trình Xuyên Việt</h2>
            <div className="w-24 h-1.5 bg-accent mx-auto rounded-full"></div>
            <p className="mt-6 text-slate-600 max-w-2xl mx-auto text-lg font-light">Ba miền đất nước với những sắc thái riêng biệt, từ núi non hùng vĩ đến biển đảo bao la.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-10">
            <div 
              onClick={() => onNavigate('north')}
              className="group cursor-pointer relative h-[500px] rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              <img src="https://hoangviettravel.vn/wp-content/uploads/2019/12/dia-diem-du-lich-mien-bac-1-min.jpg" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="North"/>
              <div className="absolute inset-0 bg-gradient-to-t from-teal-950/90 via-transparent to-transparent flex flex-col justify-end p-10">
                <h3 className="text-4xl font-serif font-bold text-white mb-2">Miền Bắc</h3>
                <div className="w-12 h-1 bg-white mb-4 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
                <p className="text-white/90 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 opacity-0 group-hover:opacity-100 font-light text-lg">
                   Hùng vĩ non sông, ngàn năm văn hiến.
                </p>
              </div>
            </div>

            <div 
              onClick={() => onNavigate('central')}
              className="group cursor-pointer relative h-[500px] rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 hover:-translate-y-2 md:-mt-12"
            >
              <img src="https://image.vietgoing.com/editor/image_wdz1626366419.jpg" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Central"/>
              <div className="absolute inset-0 bg-gradient-to-t from-orange-950/90 via-transparent to-transparent flex flex-col justify-end p-10">
                <h3 className="text-4xl font-serif font-bold text-white mb-2">Miền Trung</h3>
                <div className="w-12 h-1 bg-white mb-4 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
                <p className="text-white/90 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 opacity-0 group-hover:opacity-100 font-light text-lg">
                   Biển xanh, cát trắng, nắng vàng & di sản.
                </p>
              </div>
            </div>

            <div 
              onClick={() => onNavigate('south')}
              className="group cursor-pointer relative h-[500px] rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              <img src="https://static.vinwonders.com/2022/11/Du-lich-mien-Nam-thang-1-2.jpg" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="South"/>
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-transparent to-transparent flex flex-col justify-end p-10">
                <h3 className="text-4xl font-serif font-bold text-white mb-2">Miền Nam</h3>
                <div className="w-12 h-1 bg-white mb-4 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
                <p className="text-white/90 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 opacity-0 group-hover:opacity-100 font-light text-lg">
                   Phóng khoáng, trù phú miền sông nước.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <div className="bg-white py-32">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
           <div>
             <span className="text-primary font-bold tracking-widest uppercase mb-4 block text-sm">Trách nhiệm của chúng ta</span>
             <h2 className="text-5xl font-serif font-bold text-slate-900 mb-8 leading-tight">Tại Sao Phải <br/>Hành Động Ngay?</h2>
             <p className="text-slate-600 text-lg leading-relaxed mb-8 font-light text-justify">
               Thiên nhiên Việt Nam đang đứng trước những thách thức to lớn từ biến đổi khí hậu và ô nhiễm môi trường. Việc gìn giữ vẻ đẹp này không chỉ cho chúng ta mà còn cho các thế hệ tương lai.
             </p>
             <ul className="space-y-6 mb-10">
               <li className="flex items-start gap-4 text-slate-800 font-medium">
                 <div className="bg-teal-100 p-3 rounded-xl text-primary shrink-0"><Leaf className="w-6 h-6"/></div>
                 <div className="mt-2">Giảm thiểu rác thải nhựa đại dương</div>
               </li>
               <li className="flex items-start gap-4 text-slate-800 font-medium">
                 <div className="bg-teal-100 p-3 rounded-xl text-primary shrink-0"><Map className="w-6 h-6"/></div>
                 <div className="mt-2">Bảo tồn đa dạng sinh học các vườn quốc gia</div>
               </li>
               <li className="flex items-start gap-4 text-slate-800 font-medium">
                 <div className="bg-teal-100 p-3 rounded-xl text-primary shrink-0"><Zap className="w-6 h-6"/></div>
                 <div className="mt-2">Thúc đẩy du lịch bền vững</div>
               </li>
             </ul>
             <button 
               onClick={() => onNavigate('protection')}
               className="bg-slate-900 text-white px-10 py-4 rounded-full font-bold hover:bg-slate-800 transition-all shadow-lg hover:shadow-xl"
             >
               Tìm Hiểu Thêm
             </button>
           </div>
           <div className="relative group">
              <div className="absolute inset-0 bg-teal-200 rounded-[3rem] transform rotate-3 scale-95 group-hover:rotate-6 transition-transform duration-500 ease-out"></div>
              <img 
                src="https://pantrading.vn/Data/Sites/1/media/rac-thai-nhua-tren-bien-viet-nam.jpg" 
                className="rounded-[3rem] shadow-2xl relative z-10 w-full h-[600px] object-cover" 
                alt="Cleanup"
              />
           </div>
        </div>
      </div>
    </div>
  );
};

export default App;