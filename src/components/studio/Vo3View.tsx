import React from 'react';
import { Vo3Prompt } from '../../lib/store';
import { Button } from '../ui/Button';

interface Vo3ViewProps {
    content: Vo3Prompt;
    onCopy: (text: string) => void;
}

export const Vo3View: React.FC<Vo3ViewProps> = ({ content, onCopy }) => {
    return (
        <div className="max-w-3xl mx-auto animate-fade-in space-y-4">
            <div className="bg-surface-light/10 border border-white/10 rounded-xl p-5">
                <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                    <span className="material-symbols-rounded text-mint">movie_filter</span>
                    8-Part Structured Prompt
                </h3>
                <div className="grid gap-4 text-sm">
                    {Object.entries(content).map(([key, value]) => (
                        <div key={key} className="grid grid-cols-1 sm:grid-cols-3 gap-2 pb-2 border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors p-2 rounded">
                            <span className="text-gray-400 uppercase text-[10px] font-bold pt-1">{key.replace(/_/g, ' ')}</span>
                            <span className="col-span-2 text-gray-200">
                                {typeof value === 'object' ? JSON.stringify(value) : String(value)}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
            <Button
                onClick={() => onCopy(JSON.stringify(content))}
                variant="outline"
                className="w-full font-mono text-xs py-3"
            >
                Copy Compact JSON
            </Button>
        </div>
    );
};
