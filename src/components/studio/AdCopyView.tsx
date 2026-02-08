import React from 'react';
import { AdCopy } from '../../lib/store';

interface AdCopyViewProps {
    content: AdCopy;
    onCopy: (text: string) => void;
}

export const AdCopyView: React.FC<AdCopyViewProps> = ({ content, onCopy }) => {
    return (
        <div className="space-y-6 max-w-3xl mx-auto animate-fade-in">
            <div className="bg-surface-light/10 border border-white/10 rounded-xl p-5 relative group">
                <label className="text-[10px] font-bold text-mint uppercase tracking-wider mb-2 block">Hook</label>
                <p className="text-xl font-bold leading-tight text-white">{content.hook}</p>
                <button onClick={() => onCopy(content.hook)} className="absolute top-2 right-2 p-2 text-gray-500 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="material-symbols-rounded text-lg">content_copy</span>
                </button>
            </div>

            <div className="bg-surface-light/10 border border-white/10 rounded-xl p-5 relative group">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2 block">Primary Text</label>
                <div className="space-y-4">
                    {content.primary_text_variants?.map((v, i) => (
                        <div key={i} className="pb-3 border-b border-white/5 last:border-0 relative">
                            <p className="text-gray-200">{v}</p>
                            <button onClick={() => onCopy(v)} className="absolute top-0 right-0 p-1 text-gray-500 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity">
                                <span className="material-symbols-rounded text-sm">content_copy</span>
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-surface-light/10 border border-white/10 rounded-xl p-5 relative group">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2 block">Headlines</label>
                <div className="flex flex-wrap gap-2">
                    {content.headline_variants?.map((v, i) => (
                        <button key={i} onClick={() => onCopy(v)} className="px-3 py-1 bg-black/30 hover:bg-black/50 rounded-lg text-sm border border-white/5 text-gray-300 transition-colors">
                            {v}
                        </button>
                    ))}
                </div>
            </div>

            <div className="bg-surface-light/10 border border-white/10 rounded-xl p-5 relative group">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2 block">Hashtags</label>
                <p className="text-blue-400 text-sm font-mono cursor-pointer hover:text-blue-300 transition-colors" onClick={() => onCopy(content.hashtags?.join(' '))}>
                    {content.hashtags?.join(' ')}
                </p>
            </div>
        </div>
    );
};
