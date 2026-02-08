import React from 'react';
import { NanoPrompt } from '../../lib/store';

interface NanoBananaViewProps {
    content: NanoPrompt;
    onCopy: (text: string) => void;
}

export const NanoBananaView: React.FC<NanoBananaViewProps> = ({ content, onCopy }) => {
    return (
        <div className="max-w-3xl mx-auto animate-fade-in text-white">
            <div className="bg-[#1e1e1e] border border-white/10 rounded-xl overflow-hidden font-mono text-sm relative">
                <div className="bg-[#2d2d2d] px-4 py-2 flex justify-between items-center border-b border-white/5">
                    <span className="text-xs text-gray-400">nano_banana_prompt.json</span>
                    <button onClick={() => onCopy(JSON.stringify(content, null, 2))} className="text-mint text-xs hover:underline">Copy JSON</button>
                </div>
                <div className="p-4 overflow-x-auto">
                    <pre className="text-green-400 whitespace-pre-wrap">
                        {JSON.stringify(content, null, 2)}
                    </pre>
                </div>
            </div>
            <div className="mt-4 p-4 bg-mint/10 border border-mint/20 rounded-xl flex items-start gap-3">
                <span className="material-symbols-rounded text-mint text-sm">info</span>
                <p className="text-xs text-gray-300">Copy this JSON and paste it directly into the Nano Banana Image Generator model interface.</p>
            </div>
        </div>
    );
};
