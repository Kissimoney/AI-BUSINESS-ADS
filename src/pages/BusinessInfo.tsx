import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../lib/store';

const BusinessInfo: React.FC = () => {
    const navigate = useNavigate();
    const currentProject = useStore(state => state.currentProject);
    const updateCurrentProject = useStore(state => state.updateCurrentProject);

    const [step, setStep] = useState(1);

    useEffect(() => {
        if (!currentProject) {
            navigate('/');
        }
    }, [currentProject, navigate]);

    if (!currentProject) return null;

    const handleNext = () => {
        if (step < 4) setStep(step + 1);
        else navigate('/studio');
    };

    const handleBack = () => {
        if (step > 1) setStep(step - 1);
        else navigate('/');
    };

    const handleChange = (field: string, value: string) => {
        updateCurrentProject({
            businessInfo: { ...currentProject.businessInfo, [field]: value }
        });
    };

    const handleSettingChange = (field: string, value: string) => {
        updateCurrentProject({ [field]: value });
    }

    return (
        <div className="min-h-screen bg-deep-dark text-white flex flex-col font-sans">
            {/* Header */}
            <header className="px-6 py-4 flex items-center justify-between border-b border-white/5">
                <button onClick={handleBack} className="p-2 -ml-2 rounded-full hover:bg-white/10 text-gray-400">
                    <span className="material-symbols-rounded">arrow_back</span>
                </button>
                <div className="flex flex-col items-center">
                    <span className="text-xs font-bold text-gray-400 tracking-widest uppercase">Build Wizard</span>
                    <span className="text-sm font-bold text-white">Step {step} of 4</span>
                </div>
                <button className="p-2 -mr-2 rounded-full hover:bg-white/10 text-gray-400">
                    <span className="material-symbols-rounded">more_vert</span>
                </button>
            </header>

            {/* Progress Bar */}
            <div className="h-1 w-full bg-white/5">
                <div
                    className="h-full bg-mint transition-all duration-300"
                    style={{ width: `${(step / 4) * 100}%` }}
                ></div>
            </div>

            <main className="flex-1 overflow-y-auto px-6 py-8 max-w-2xl mx-auto w-full">
                {step === 1 && (
                    <div className="space-y-6 animate-fade-in">
                        <div>
                            <h2 className="text-2xl font-bold mb-2">Business Basics</h2>
                            <p className="text-gray-400 text-sm">Tell us about your brand to customize the AI.</p>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Business Name</label>
                                <input
                                    value={currentProject.businessInfo.name}
                                    onChange={(e) => handleChange('name', e.target.value)}
                                    className="w-full bg-surface-dark border border-white/10 rounded-xl px-4 py-3 text-white focus:border-mint focus:ring-1 focus:ring-mint outline-none transition-all"
                                    placeholder="e.g. Acme Co."
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Industry</label>
                                <select
                                    value={currentProject.industry}
                                    onChange={(e) => handleSettingChange('industry', e.target.value)}
                                    className="w-full bg-surface-dark border border-white/10 rounded-xl px-4 py-3 text-white focus:border-mint outline-none"
                                >
                                    <option>Restaurant</option>
                                    <option>Real Estate</option>
                                    <option>Beauty</option>
                                    <option>Fitness</option>
                                    <option>E-commerce</option>
                                    <option>Tech</option>
                                    <option>Services</option>
                                    <option>Events</option>
                                    <option>Auto</option>
                                    <option>Travel</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Location</label>
                                <input
                                    value={currentProject.businessInfo.location}
                                    onChange={(e) => handleChange('location', e.target.value)}
                                    className="w-full bg-surface-dark border border-white/10 rounded-xl px-4 py-3 text-white focus:border-mint outline-none"
                                    placeholder="e.g. New York, Online"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Website</label>
                                <input
                                    value={currentProject.businessInfo.website}
                                    onChange={(e) => handleChange('website', e.target.value)}
                                    className="w-full bg-surface-dark border border-white/10 rounded-xl px-4 py-3 text-white focus:border-mint outline-none"
                                    placeholder="e.g. www.acme.com"
                                />
                            </div>
                        </div>
                    </div>
                )}

                {step === 2 && (
                    <div className="space-y-6 animate-fade-in">
                        <div>
                            <h2 className="text-2xl font-bold mb-2">Creative Direction</h2>
                            <p className="text-gray-400 text-sm">Define the offer and who it's for.</p>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Main Offer / Product</label>
                                <textarea
                                    value={currentProject.businessInfo.offer}
                                    onChange={(e) => handleChange('offer', e.target.value)}
                                    className="w-full bg-surface-dark border border-white/10 rounded-xl px-4 py-3 text-white focus:border-mint outline-none h-24 resize-none"
                                    placeholder="Describe what you are selling or promoting..."
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Target Audience</label>
                                <input
                                    value={currentProject.businessInfo.audience}
                                    onChange={(e) => handleChange('audience', e.target.value)}
                                    className="w-full bg-surface-dark border border-white/10 rounded-xl px-4 py-3 text-white focus:border-mint outline-none"
                                    placeholder="e.g. Young professionals, homeowners"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Additional Context</label>
                                <textarea
                                    value={currentProject.businessInfo.desc}
                                    onChange={(e) => handleChange('desc', e.target.value)}
                                    className="w-full bg-surface-dark border border-white/10 rounded-xl px-4 py-3 text-white focus:border-mint outline-none h-24 resize-none"
                                    placeholder="Any specific keywords, style preferences, or constraints?"
                                />
                            </div>
                        </div>
                    </div>
                )}

                {step === 3 && (
                    <div className="space-y-6 animate-fade-in">
                        <div>
                            <h2 className="text-2xl font-bold mb-2">Settings</h2>
                            <p className="text-gray-400 text-sm">Configure output parameters.</p>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Platform</label>
                                <div className="grid grid-cols-2 gap-3">
                                    {['TikTok', 'IG Reels', 'FB Reels', 'Shorts'].map(p => (
                                        <button
                                            key={p}
                                            onClick={() => handleSettingChange('platform', p)}
                                            className={`px-4 py-3 rounded-xl border text-sm font-bold transition-all ${currentProject.platform === p ? 'bg-mint/20 border-mint text-mint' : 'bg-surface-dark border-white/10 text-gray-400 hover:border-white/30'}`}
                                        >
                                            {p}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Duration</label>
                                <div className="grid grid-cols-3 gap-3">
                                    {['15s', '30s', '45s'].map(d => (
                                        <button
                                            key={d}
                                            onClick={() => handleSettingChange('duration', d)}
                                            className={`px-4 py-3 rounded-xl border text-sm font-bold transition-all ${currentProject.duration === d ? 'bg-mint/20 border-mint text-mint' : 'bg-surface-dark border-white/10 text-gray-400 hover:border-white/30'}`}
                                        >
                                            {d}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Tone</label>
                                <div className="grid grid-cols-2 gap-3">
                                    {['Professional', 'Luxury', 'Funny', 'Hype', 'Minimal'].map(t => (
                                        <button
                                            key={t}
                                            onClick={() => handleSettingChange('tone', t)}
                                            className={`px-4 py-3 rounded-xl border text-sm font-bold transition-all ${currentProject.tone === t ? 'bg-mint/20 border-mint text-mint' : 'bg-surface-dark border-white/10 text-gray-400 hover:border-white/30'}`}
                                        >
                                            {t}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {step === 4 && (
                    <div className="space-y-6 animate-fade-in">
                        <div>
                            <h2 className="text-2xl font-bold mb-2">Review & Generate</h2>
                            <p className="text-gray-400 text-sm">Ready to create your Ad Pack?</p>
                        </div>

                        <div className="bg-surface-light/10 border border-white/10 rounded-2xl p-6 space-y-4">
                            <div className="flex justify-between border-b border-white/5 pb-2">
                                <span className="text-gray-400 text-sm">Business</span>
                                <span className="text-white font-medium text-sm">{currentProject.businessInfo.name || 'Untitled'}</span>
                            </div>
                            <div className="flex justify-between border-b border-white/5 pb-2">
                                <span className="text-gray-400 text-sm">Industry</span>
                                <span className="text-white font-medium text-sm">{currentProject.industry}</span>
                            </div>
                            <div className="flex justify-between border-b border-white/5 pb-2">
                                <span className="text-gray-400 text-sm">Platform</span>
                                <span className="text-white font-medium text-sm">{currentProject.platform}</span>
                            </div>
                            <div className="flex justify-between border-b border-white/5 pb-2">
                                <span className="text-gray-400 text-sm">Duration</span>
                                <span className="text-white font-medium text-sm">{currentProject.duration}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-400 text-sm">Tone</span>
                                <span className="text-white font-medium text-sm">{currentProject.tone}</span>
                            </div>
                        </div>

                        <div className="bg-mint/10 border border-mint/20 rounded-xl p-4 flex items-start gap-3">
                            <span className="material-symbols-rounded text-mint text-xl">auto_awesome</span>
                            <div>
                                <h4 className="text-mint font-bold text-sm mb-1">AI Output Includes:</h4>
                                <ul className="text-xs text-gray-300 space-y-1 list-disc pl-4">
                                    <li>3x Ad Copy Variants + Hooks</li>
                                    <li>Nano Banana Image Prompt (JSON)</li>
                                    <li>VO3 Video Prompt (8-Part Structure)</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                )}

            </main>

            {/* Footer Actions */}
            <footer className="p-6 border-t border-white/5 bg-deep-dark/95 backdrop-blur">
                <button
                    onClick={handleNext}
                    className="w-full bg-mint hover:bg-mint-hover text-white font-bold text-lg py-4 rounded-xl shadow-glow flex items-center justify-center gap-2 transition-transform active:scale-[0.98]"
                >
                    {step === 4 ? (
                        <>
                            <span className="material-symbols-rounded">rocket_launch</span>
                            Generate Ad Pack
                        </>
                    ) : (
                        <>
                            Next Step
                            <span className="material-symbols-rounded">arrow_forward</span>
                        </>
                    )}
                </button>
            </footer>
        </div>
    );
};

export default BusinessInfo;