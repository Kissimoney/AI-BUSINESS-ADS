import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../lib/store';
import { generateAdPack } from '../lib/gemini';
import { Button } from '../components/ui/Button';
import { cn } from '../lib/utils';
import { AdCopyView } from '../components/studio/AdCopyView';
import { NanoBananaView } from '../components/studio/NanoBananaView';
import { Vo3View } from '../components/studio/Vo3View';

const Studio: React.FC = () => {
    const navigate = useNavigate();
    const currentProject = useStore(state => state.currentProject);
    const updateCurrentProject = useStore(state => state.updateCurrentProject);
    const saveCurrentProject = useStore(state => state.saveCurrentProject);
    const incrementUsage = useStore(state => state.incrementUsage);
    const templates = useStore(state => state.templates);

    const [activeTab, setActiveTab] = useState<'copy' | 'nano' | 'vo3'>('copy');
    const [isGenerating, setIsGenerating] = useState(false);
    const [hasGenerated, setHasGenerated] = useState(false);

    // Auto-generate on first load if coming from wizard
    useEffect(() => {
        if (currentProject && !currentProject.generatedContent && !isGenerating && !hasGenerated) {
            handleGenerate();
        }
    }, [currentProject?.id]); // Only run when project ID changes/exists

    const handleGenerate = async () => {
        if (!currentProject) return;
        const canGenerate = incrementUsage(); // Check usage limit
        if (!canGenerate) {
            alert("Daily limit reached! Upgrade to Pro.");
            return;
        }

        setIsGenerating(true);
        try {
            const data = await generateAdPack(currentProject);
            updateCurrentProject({
                generatedContent: {
                    adCopy: data.ad_copy,
                    nanoPrompt: data.nano_banana_prompt_json,
                    vo3Prompt: data.vo3_prompt
                }
            });
            setHasGenerated(true);
            saveCurrentProject();
        } catch (e) {
            console.error(e);
            alert("Generation failed. Please try again.");
        } finally {
            setIsGenerating(false);
        }
    };

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        // Could add toast here
    };

    useEffect(() => {
        if (!currentProject) {
            navigate('/');
        }
    }, [currentProject, navigate]);

    if (!currentProject) return null;

    const content = currentProject.generatedContent;
    const currentTemplate = templates.find(t => t.id === currentProject.templateId);

    return (
        <div className="min-h-screen bg-deep-dark text-white font-sans flex flex-col lg:flex-row h-screen overflow-hidden">

            {/* LEFT SIDEBAR (Desktop) / Header (Mobile) */}
            <aside className="w-full lg:w-80 flex-shrink-0 border-b lg:border-r border-white/5 bg-surface-dark/50 flex flex-col z-20">
                <header className="px-4 py-3 flex items-center justify-between border-b border-white/5">
                    <button onClick={() => navigate('/')} className="p-2 -ml-2 rounded-full hover:bg-white/10 text-gray-400">
                        <span className="material-symbols-rounded">arrow_back</span>
                    </button>
                    <h1 className="font-bold text-sm tracking-wide">STUDIO WORKBENCH</h1>
                    <button onClick={saveCurrentProject} className="p-2 -mr-2 text-mint hover:bg-mint/10 rounded-full" title="Save">
                        <span className="material-symbols-rounded">save</span>
                    </button>
                </header>

                <div className="p-4 space-y-4 overflow-y-auto flex-1 lg:block hidden">
                    <div className="bg-surface-light/20 rounded-xl p-4 border border-white/5">
                        <label className="text-xs font-bold text-gray-500 uppercase">Project</label>
                        <p className="font-bold text-white truncate">{currentProject.name}</p>
                        <div className="flex gap-2 mt-2">
                            <span className="px-2 py-0.5 bg-black/40 rounded text-[10px] text-mint border border-mint/20">{currentProject.platform}</span>
                            <span className="px-2 py-0.5 bg-black/40 rounded text-[10px] text-gray-400 border border-white/10">{currentProject.duration}</span>
                        </div>
                    </div>

                    <div className="space-y-3">
                        <Button
                            onClick={handleGenerate}
                            isLoading={isGenerating}
                            variant="primary"
                            className="w-full py-3"
                        >
                            {!isGenerating && <span className="material-symbols-rounded">auto_awesome</span>}
                            {isGenerating ? 'Dreaming...' : 'Regenerate'}
                        </Button>
                    </div>
                </div>

                {/* Mobile controls */}
                <div className="lg:hidden p-2 flex justify-between items-center bg-surface-dark border-b border-white/5">
                    <span className="text-xs font-bold text-gray-400 px-2">{currentProject.name}</span>
                    <Button
                        onClick={handleGenerate}
                        isLoading={isGenerating}
                        variant="primary"
                        size="sm"
                    >
                        {!isGenerating && <span className="material-symbols-rounded text-sm">auto_awesome</span>}
                        {isGenerating ? '...' : 'Run'}
                    </Button>
                </div>
            </aside>

            {/* CENTER EDITOR */}
            <main className="flex-1 flex flex-col min-w-0 bg-deep-dark relative">

                {/* Tabs */}
                <div className="flex border-b border-white/5 bg-surface-dark/30 overflow-x-auto no-scrollbar">
                    <button
                        onClick={() => setActiveTab('copy')}
                        className={cn("flex-1 min-w-[100px] py-3 text-sm font-bold border-b-2 transition-colors flex items-center justify-center gap-2", activeTab === 'copy' ? 'border-mint text-mint bg-mint/5' : 'border-transparent text-gray-500 hover:text-gray-300')}
                    >
                        <span className="material-symbols-rounded text-lg">description</span> Ad Copy
                    </button>
                    <button
                        onClick={() => setActiveTab('nano')}
                        className={cn("flex-1 min-w-[100px] py-3 text-sm font-bold border-b-2 transition-colors flex items-center justify-center gap-2", activeTab === 'nano' ? 'border-mint text-mint bg-mint/5' : 'border-transparent text-gray-500 hover:text-gray-300')}
                    >
                        <span className="material-symbols-rounded text-lg">image</span> Nano Banana
                    </button>
                    <button
                        onClick={() => setActiveTab('vo3')}
                        className={cn("flex-1 min-w-[100px] py-3 text-sm font-bold border-b-2 transition-colors flex items-center justify-center gap-2", activeTab === 'vo3' ? 'border-mint text-mint bg-mint/5' : 'border-transparent text-gray-500 hover:text-gray-300')}
                    >
                        <span className="material-symbols-rounded text-lg">movie</span> VO3 Video
                    </button>
                </div>

                {/* Content Area */}
                <div className="flex-1 overflow-y-auto p-4 lg:p-8 editor-scroll">
                    {isGenerating ? (
                        <div className="flex flex-col items-center justify-center h-full opacity-50">
                            <div className="w-12 h-12 border-4 border-mint border-t-transparent rounded-full animate-spin mb-4"></div>
                            <p className="text-mint font-mono text-sm animate-pulse">Consulting the creative spirits...</p>
                        </div>
                    ) : !content ? (
                        <div className="flex flex-col items-center justify-center h-full text-gray-500">
                            <span className="material-symbols-rounded text-4xl mb-2">science</span>
                            <p>Ready to generate.</p>
                        </div>
                    ) : (
                        <>
                            {activeTab === 'copy' && content.adCopy && (
                                <AdCopyView content={content.adCopy} onCopy={copyToClipboard} />
                            )}
                            {activeTab === 'nano' && content.nanoPrompt && (
                                <NanoBananaView content={content.nanoPrompt} onCopy={copyToClipboard} />
                            )}
                            {activeTab === 'vo3' && content.vo3Prompt && (
                                <Vo3View content={content.vo3Prompt} onCopy={copyToClipboard} />
                            )}
                        </>
                    )}
                </div>
            </main>

            {/* RIGHT PREVIEW (Desktop Only) */}
            <aside className="w-80 hidden xl:flex flex-col border-l border-white/5 bg-black/20 p-6 z-20">
                <h3 className="text-xs font-bold text-gray-500 uppercase mb-4">Preview</h3>
                <div className="flex-1 flex items-center justify-center">
                    {/* Mock Phone */}
                    <div className="w-64 h-[500px] bg-black rounded-[3rem] border-4 border-gray-800 relative overflow-hidden shadow-2xl">
                        <div className="absolute top-0 inset-x-0 h-6 bg-black z-20 flex justify-center">
                            <div className="w-20 h-4 bg-gray-900 rounded-b-xl"></div>
                        </div>
                        {/* Screen Content */}
                        <div className="w-full h-full bg-gray-900 relative">
                            <img src={currentTemplate?.img || "https://via.placeholder.com/300"} className="w-full h-full object-cover opacity-60" alt="Preview" />
                            <div className="absolute bottom-20 left-4 right-4 text-white">
                                <div className="flex items-center gap-2 mb-2">
                                    <div className="w-6 h-6 rounded-full bg-white"></div>
                                    <span className="text-xs font-bold">{currentProject.businessInfo.name}</span>
                                </div>
                                <p className="text-xs leading-relaxed drop-shadow-md">
                                    {content?.adCopy?.primary_text_variants?.[0] || content?.adCopy?.captions_variants?.[0] || "Your AI generated caption will appear here..."}
                                </p>
                            </div>
                            {/* Fake Icons */}
                            <div className="absolute right-2 bottom-20 flex flex-col gap-4">
                                <div className="w-8 h-8 bg-white/20 rounded-full"></div>
                                <div className="w-8 h-8 bg-white/20 rounded-full"></div>
                                <div className="w-8 h-8 bg-white/20 rounded-full"></div>
                            </div>
                        </div>
                    </div>
                </div>
                <Button variant="secondary" className="w-full mt-4">
                    Export Prompt Pack (.zip)
                </Button>
            </aside>

        </div>
    );
};

export default Studio;