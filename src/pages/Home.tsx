import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../lib/store';
import { supabase } from '../lib/supabase';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const templates = useStore(state => state.templates);
  const createProject = useStore(state => state.createProject);
  const userProfile = useStore(state => state.userProfile);
  const updateUserProfile = useStore(state => state.updateUserProfile);

  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert("Image must be smaller than 2MB");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        updateUserProfile({ avatar: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const [session, setSession] = React.useState<any>(null);

  React.useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) {
        // ensure profile is loaded if session exists (handled in Auth but good to double check or if persistent)
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleTemplateClick = (id: string) => {
    if (!session) {
      navigate('/auth');
      return;
    }
    createProject(id);
    navigate('/create');
  };

  const [activeFilter, setActiveFilter] = React.useState<string>('All');

  const filteredTemplates = activeFilter === 'All'
    ? templates
    : templates.filter(t => t.industry === activeFilter || t.tags.includes(activeFilter));

  const filters = ['All', 'Restaurant', 'Real Estate', 'Beauty', 'Services', 'Auto', 'Fitness', 'E-commerce'];

  return (
    <div className="flex-1 overflow-y-auto bg-deep-dark text-white pb-24">
      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b border-white/5 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 md:w-12 md:h-12 bg-mint rounded-xl flex items-center justify-center shadow-glow transition-all">
            <span className="material-symbols-rounded text-white text-2xl md:text-3xl">auto_awesome</span>
          </div>
          <div>
            <h1 className="text-lg font-bold leading-none tracking-tight">AI BUSINESS ADS</h1>
            <p className="text-[10px] text-mint-light tracking-wider font-mono mt-1">DAILY PROMPT DROPS</p>
          </div>
        </div>
        {session ? (
          <div
            className="w-9 h-9 rounded-full bg-gradient-to-tr from-mint to-blue-500 p-[2px] cursor-pointer hover:scale-105 transition-transform relative group"
            onClick={handleAvatarClick}
          >
            <img alt="Profile" className="w-full h-full rounded-full object-cover bg-deep" src={userProfile?.avatar || "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"} />
            <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="material-symbols-rounded text-white text-xs">edit</span>
            </div>
            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              accept="image/*"
              onChange={handleFileChange}
            />
          </div>
        ) : (
          <button
            onClick={() => navigate('/auth')}
            className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-lg transition-colors border border-white/5"
          >
            Sign In
          </button>
        )}
      </header>

      <main className="px-4 pt-6 max-w-7xl mx-auto">
        {/* Banner */}
        <section className="relative rounded-2xl overflow-hidden mb-8 group cursor-pointer" onClick={() => navigate('/create')}>
          <div className="absolute inset-0 bg-gradient-to-r from-deep-dark/90 via-deep/50 to-transparent z-10"></div>
          <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80" className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-700" alt="Hero" />
          <div className="absolute inset-0 z-20 p-6 flex flex-col justify-end items-start">
            <span className="px-2 py-1 bg-mint text-deep-dark text-xs font-bold rounded mb-2">NEW DROP</span>
            <h2 className="text-2xl font-bold mb-1">Corporate Explainers</h2>
            <p className="text-gray-300 text-sm mb-4 max-w-xs">Generate high-trust B2B scripts and Nano Banana prompts for LinkedIn.</p>
            <button className="flex items-center gap-2 px-4 py-2 bg-white text-deep-dark rounded-lg font-bold text-sm hover:bg-gray-100 transition-colors">
              <span className="material-symbols-rounded text-lg">play_arrow</span>
              Start Building
            </button>
          </div>
        </section>

        {/* Filters */}
        <section className="mb-6">
          <div className="flex gap-2 overflow-x-auto no-scrollbar md:flex-wrap md:overflow-visible pb-1">
            {filters.map(filter => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-full text-xs md:text-sm font-bold whitespace-nowrap shadow-glow flex-shrink-0 transition-all hover:scale-105 ${activeFilter === filter
                  ? 'bg-mint text-white'
                  : 'bg-surface-light/30 border border-white/5 text-gray-300 hover:bg-surface-light hover:text-white'
                  }`}
              >
                {filter === 'All' ? 'All Templates' : filter}
              </button>
            ))}
          </div>
        </section>

        {/* Grid */}
        <h3 className="text-lg md:text-2xl font-bold mb-4 flex items-center gap-2">
          <span className="material-symbols-rounded text-mint text-xl md:text-3xl">grid_view</span>
          Latest Templates
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTemplates.map((t) => (
            <div key={t.id} onClick={() => handleTemplateClick(t.id)} className="bg-surface-light/10 border border-white/5 rounded-2xl overflow-hidden hover:border-mint/50 transition-all group cursor-pointer">
              <div className="h-40 relative overflow-hidden">
                <img src={t.img} alt={t.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100" />
                <div className="absolute top-3 right-3 bg-black/50 backdrop-blur rounded-full p-1.5">
                  <span className="material-symbols-rounded text-white text-sm">bookmark_border</span>
                </div>
                <div className="absolute bottom-3 left-3 flex gap-1">
                  <span className="px-2 py-0.5 bg-black/60 backdrop-blur text-white text-[10px] font-bold rounded uppercase">{t.default_platform}</span>
                  <span className="px-2 py-0.5 bg-black/60 backdrop-blur text-mint text-[10px] font-bold rounded uppercase">{t.default_duration}</span>
                </div>
              </div>
              <div className="p-4">
                <h4 className="font-bold text-white mb-1">{t.title}</h4>
                <p className="text-gray-400 text-xs line-clamp-2 mb-3">{t.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex gap-1">
                    {t.tags.map(tag => (
                      <span key={tag} className="text-[10px] text-gray-500 border border-white/5 px-1.5 py-0.5 rounded">{tag}</span>
                    ))}
                  </div>
                  <button className="text-mint text-xs font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    USE <span className="material-symbols-rounded text-sm">arrow_forward</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-deep-dark/95 backdrop-blur-xl border-t border-white/5 pb-safe pt-2 px-6 z-50 h-20">
        <div className="flex justify-between items-center h-full pb-2 max-w-md mx-auto">
          <button className="flex flex-col items-center gap-1 text-mint group">
            <span className="material-symbols-rounded text-2xl md:text-3xl group-hover:scale-110 transition-transform">grid_view</span>
            <span className="text-[10px] md:text-xs font-bold">Templates</span>
          </button>
          <button onClick={() => navigate('/search')} className="flex flex-col items-center gap-1 text-gray-500 hover:text-white transition-colors group">
            <span className="material-symbols-rounded text-2xl md:text-3xl group-hover:scale-110 transition-transform">search</span>
            <span className="text-[10px] md:text-xs font-medium">Search</span>
          </button>
          <div className="relative -top-6">
            <button onClick={() => { createProject(); navigate('/create'); }} className="w-14 h-14 md:w-16 md:h-16 bg-mint rounded-full flex items-center justify-center text-white shadow-glow border-4 border-deep-dark transform active:scale-95 hover:scale-105 transition-all">
              <span className="material-symbols-rounded text-3xl md:text-4xl">add</span>
            </button>
          </div>
          <button onClick={() => navigate('/library')} className="flex flex-col items-center gap-1 text-gray-500 hover:text-white transition-colors group">
            <span className="material-symbols-rounded text-2xl md:text-3xl group-hover:scale-110 transition-transform">folder_open</span>
            <span className="text-[10px] md:text-xs font-medium">Library</span>
          </button>
          <button onClick={() => navigate('/settings')} className="flex flex-col items-center gap-1 text-gray-500 hover:text-white transition-colors group">
            <span className="material-symbols-rounded text-2xl md:text-3xl group-hover:scale-110 transition-transform">settings</span>
            <span className="text-[10px] md:text-xs font-medium">Settings</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Home;