import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Search: React.FC = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  return (
    <div className="min-h-screen bg-deep-dark text-white pb-24">
       <header className="sticky top-0 z-50 glass px-6 py-4 border-b border-white/5">
        <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="material-symbols-rounded text-gray-400">search</span>
            </span>
            <input 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="block w-full pl-10 pr-3 py-3 bg-surface-dark border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-mint focus:ring-1 focus:ring-mint transition-all" 
                placeholder="Search templates, scripts..." 
                autoFocus
            />
        </div>
      </header>
      
      <main className="p-6">
        <h2 className="text-xs font-bold text-gray-500 uppercase mb-4">Trending Tags</h2>
        <div className="flex flex-wrap gap-2 mb-8">
            {['Luxury', 'TikTok Viral', 'Real Estate', 'SaaS', 'Funny', 'UGC', 'Cinematic'].map(tag => (
                <button key={tag} className="px-3 py-1.5 bg-surface-light/30 rounded-lg text-sm text-gray-300 hover:bg-surface-light hover:text-white transition-colors">
                    #{tag}
                </button>
            ))}
        </div>

        <h2 className="text-xs font-bold text-gray-500 uppercase mb-4">Browse by Platform</h2>
        <div className="grid grid-cols-2 gap-3">
             {['TikTok', 'Instagram', 'YouTube', 'Facebook'].map(p => (
                 <div key={p} className="bg-surface-dark border border-white/5 rounded-xl p-4 flex items-center gap-3 hover:border-mint/50 cursor-pointer transition-colors">
                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
                        <span className="material-symbols-rounded text-gray-400">play_circle</span>
                    </div>
                    <span className="font-bold text-sm">{p}</span>
                 </div>
             ))}
        </div>
      </main>

       {/* Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-deep-dark/95 backdrop-blur-xl border-t border-white/5 pb-safe pt-2 px-6 z-50 h-20">
        <div className="flex justify-around items-center h-full pb-2">
          <button onClick={() => navigate('/')} className="flex flex-col items-center gap-1 text-gray-500 hover:text-white transition-colors">
            <span className="material-symbols-rounded text-2xl">grid_view</span>
            <span className="text-[10px] font-medium">Templates</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-mint">
            <span className="material-symbols-rounded text-2xl">search</span>
            <span className="text-[10px] font-bold">Search</span>
          </button>
          <div className="relative -top-6">
            <button onClick={() => navigate('/create')} className="w-14 h-14 bg-surface-light rounded-full flex items-center justify-center text-white border-4 border-deep-dark transform active:scale-95 transition-transform">
              <span className="material-symbols-rounded text-3xl">add</span>
            </button>
          </div>
          <button onClick={() => navigate('/library')} className="flex flex-col items-center gap-1 text-gray-500 hover:text-white transition-colors">
            <span className="material-symbols-rounded text-2xl">folder_open</span>
            <span className="text-[10px] font-medium">Library</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-500 hover:text-white transition-colors">
            <span className="material-symbols-rounded text-2xl">settings</span>
            <span className="text-[10px] font-medium">Settings</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Search;