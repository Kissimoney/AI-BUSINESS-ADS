import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore, Project } from '../lib/store';

const Library: React.FC = () => {
  const navigate = useNavigate();
  const projects = useStore(state => state.projects);
  const loadProject = useStore(state => state.loadProject);
  const deleteProject = useStore(state => state.deleteProject);

  const handleOpen = (id: string) => {
    loadProject(id);
    navigate('/studio');
  };

  const handleDelete = (e: React.MouseEvent, id: string) => {
      e.stopPropagation();
      if(window.confirm('Are you sure?')) {
          deleteProject(id);
      }
  }

  return (
    <div className="min-h-screen bg-deep-dark text-white pb-24">
      <header className="sticky top-0 z-50 glass px-6 py-4 flex items-center justify-between border-b border-white/5">
        <h1 className="text-lg font-bold">Your Library</h1>
        <div className="text-xs font-mono text-gray-400">{projects.length} PROJECTS</div>
      </header>

      <main className="p-6">
        {projects.length === 0 ? (
            <div className="flex flex-col items-center justify-center mt-20 text-center opacity-60">
                <span className="material-symbols-rounded text-6xl mb-4 text-gray-600">folder_open</span>
                <p className="text-gray-400">No saved packs yet.</p>
                <button onClick={() => navigate('/')} className="mt-4 text-mint font-bold text-sm">Browse Templates</button>
            </div>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {projects.map((p) => (
                    <div key={p.id} onClick={() => handleOpen(p.id)} className="bg-surface-dark border border-white/5 rounded-xl p-4 hover:border-mint/30 transition-all cursor-pointer group">
                        <div className="flex justify-between items-start mb-2">
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-mint/20 to-blue-500/20 flex items-center justify-center text-mint">
                                <span className="material-symbols-rounded">folder</span>
                            </div>
                            <button onClick={(e) => handleDelete(e, p.id)} className="text-gray-600 hover:text-red-400 p-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <span className="material-symbols-rounded text-lg">delete</span>
                            </button>
                        </div>
                        <h3 className="font-bold text-white mb-1 truncate">{p.name}</h3>
                        <div className="flex flex-wrap gap-2 mt-3">
                            <span className="text-[10px] px-2 py-1 bg-black/30 rounded text-gray-400">{p.platform}</span>
                            <span className="text-[10px] px-2 py-1 bg-black/30 rounded text-gray-400">{p.industry}</span>
                        </div>
                        <p className="text-[10px] text-gray-600 mt-4 font-mono">
                            Edited {new Date(p.updatedAt).toLocaleDateString()}
                        </p>
                    </div>
                ))}
            </div>
        )}
      </main>

      {/* Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-deep-dark/95 backdrop-blur-xl border-t border-white/5 pb-safe pt-2 px-6 z-50 h-20">
        <div className="flex justify-around items-center h-full pb-2">
          <button onClick={() => navigate('/')} className="flex flex-col items-center gap-1 text-gray-500 hover:text-white transition-colors">
            <span className="material-symbols-rounded text-2xl">grid_view</span>
            <span className="text-[10px] font-medium">Templates</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-500 hover:text-white transition-colors">
            <span className="material-symbols-rounded text-2xl">search</span>
            <span className="text-[10px] font-medium">Search</span>
          </button>
          <div className="relative -top-6">
            <button onClick={() => navigate('/create')} className="w-14 h-14 bg-surface-light rounded-full flex items-center justify-center text-white border-4 border-deep-dark transform active:scale-95 transition-transform">
              <span className="material-symbols-rounded text-3xl">add</span>
            </button>
          </div>
          <button className="flex flex-col items-center gap-1 text-mint">
            <span className="material-symbols-rounded text-2xl">folder_open</span>
            <span className="text-[10px] font-bold">Library</span>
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

export default Library;