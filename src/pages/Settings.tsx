import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../lib/store';

const Settings: React.FC = () => {
    const navigate = useNavigate();
    const usage = useStore(state => state.usage);
    const userProfile = useStore(state => state.userProfile);
    const [activeSection, setActiveSection] = useState<'main' | 'pricing' | 'api' | 'notifications' | 'help'>('main');

    const handleBack = () => {
        if (activeSection === 'main') {
            navigate(-1);
        } else {
            setActiveSection('main');
        }
    };

    // Sub-page Header Component
    const SubHeader = ({ title }: { title: string }) => (
        <header className="sticky top-0 z-50 glass border-b border-white/5 px-6 py-4 flex items-center gap-4">
            <button onClick={handleBack} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
                <span className="material-symbols-rounded text-white text-xl md:text-2xl">arrow_back</span>
            </button>
            <h1 className="text-lg md:text-xl font-bold">{title}</h1>
        </header>
    );

    if (activeSection === 'pricing') {
        return (
            <div className="flex-1 overflow-y-auto bg-deep-dark text-white pb-24 h-screen">
                <SubHeader title="Upgrade Plan" />
                <main className="px-4 pt-8 max-w-6xl mx-auto">
                    <div className="text-center mb-10">
                        <h2 className="text-3xl md:text-4xl font-bold mb-3">Choose Your Growth Plan</h2>
                        <p className="text-gray-400 max-w-xl mx-auto">Scale your ad creation with premium templates, unlimited generations, and advanced AI models.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Starter */}
                        <div className="bg-surface-light/10 border border-white/5 rounded-2xl p-6 flex flex-col relative overflow-hidden transition-transform hover:scale-105 duration-300">
                            <div className="mb-4">
                                <h3 className="text-lg font-bold text-gray-300">Starter</h3>
                                <div className="text-3xl font-bold mt-2">$0 <span className="text-sm text-gray-500 font-normal">/mo</span></div>
                            </div>
                            <ul className="space-y-3 mb-8 flex-1">
                                <li className="flex items-center gap-2 text-sm text-gray-300">
                                    <span className="material-symbols-rounded text-mint text-lg">check</span> 3 Daily Generations
                                </li>
                                <li className="flex items-center gap-2 text-sm text-gray-300">
                                    <span className="material-symbols-rounded text-mint text-lg">check</span> Standard Templates
                                </li>
                                <li className="flex items-center gap-2 text-sm text-gray-300">
                                    <span className="material-symbols-rounded text-mint text-lg">check</span> 5 Saved Projects
                                </li>
                            </ul>
                            <button className="w-full py-3 rounded-xl border border-white/10 font-bold hover:bg-white/5 transition-colors">Current Plan</button>
                        </div>

                        {/* Pro */}
                        <div className="bg-gradient-to-br from-mint/20 to-blue-500/20 border border-mint/30 rounded-2xl p-6 flex flex-col relative shadow-glow transform scale-105 z-10">
                            <div className="absolute top-0 right-0 bg-mint text-deep-dark text-xs font-bold px-3 py-1 rounded-bl-xl">POPULAR</div>
                            <div className="mb-4">
                                <h3 className="text-lg font-bold text-white">Pro</h3>
                                <div className="text-3xl font-bold mt-2 text-mint">$29 <span className="text-sm text-gray-300 font-normal">/mo</span></div>
                            </div>
                            <ul className="space-y-3 mb-8 flex-1">
                                <li className="flex items-center gap-2 text-sm text-white">
                                    <span className="material-symbols-rounded text-mint text-lg">check</span> Unlimited Generations
                                </li>
                                <li className="flex items-center gap-2 text-sm text-white">
                                    <span className="material-symbols-rounded text-mint text-lg">check</span> All Premium Templates
                                </li>
                                <li className="flex items-center gap-2 text-sm text-white">
                                    <span className="material-symbols-rounded text-mint text-lg">check</span> Unlimited Saved Projects
                                </li>
                                <li className="flex items-center gap-2 text-sm text-white">
                                    <span className="material-symbols-rounded text-mint text-lg">check</span> No Watermarks
                                </li>
                            </ul>
                            <button className="w-full py-3 rounded-xl bg-mint text-deep-dark font-bold hover:brightness-110 transition-colors shadow-lg">Upgrade to Pro</button>
                        </div>

                        {/* Agency */}
                        <div className="bg-surface-light/10 border border-white/5 rounded-2xl p-6 flex flex-col transition-transform hover:scale-105 duration-300">
                            <div className="mb-4">
                                <h3 className="text-lg font-bold text-gray-300">Agency</h3>
                                <div className="text-3xl font-bold mt-2">$99 <span className="text-sm text-gray-500 font-normal">/mo</span></div>
                            </div>
                            <ul className="space-y-3 mb-8 flex-1">
                                <li className="flex items-center gap-2 text-sm text-gray-300">
                                    <span className="material-symbols-rounded text-mint text-lg">check</span> Everything in Pro
                                </li>
                                <li className="flex items-center gap-2 text-sm text-gray-300">
                                    <span className="material-symbols-rounded text-mint text-lg">check</span> 5 Team Members
                                </li>
                                <li className="flex items-center gap-2 text-sm text-gray-300">
                                    <span className="material-symbols-rounded text-mint text-lg">check</span> White-label Exports
                                </li>
                                <li className="flex items-center gap-2 text-sm text-gray-300">
                                    <span className="material-symbols-rounded text-mint text-lg">check</span> API Access
                                </li>
                                <li className="flex items-center gap-2 text-sm text-gray-300">
                                    <span className="material-symbols-rounded text-mint text-lg">check</span> Priority Support
                                </li>
                            </ul>
                            <button className="w-full py-3 rounded-xl border border-white/10 font-bold hover:bg-white/5 transition-colors">Contact Sales</button>
                        </div>
                    </div>
                </main>
            </div>
        );
    }

    if (activeSection === 'api') {
        return (
            <div className="flex-1 overflow-y-auto bg-deep-dark text-white pb-24 h-screen">
                <SubHeader title="API Settings" />
                <main className="px-4 pt-6 max-w-2xl mx-auto space-y-6">
                    <div className="bg-surface-light/10 border border-white/5 rounded-2xl p-6">
                        <h2 className="text-xl font-bold mb-4">API Configuration</h2>
                        <p className="text-gray-400 text-sm mb-6">Manage your API keys for third-party integrations.</p>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">OpenAI API Key</label>
                                <input type="password" placeholder="sk-..." className="w-full bg-deep-dark border border-white/10 rounded-xl px-4 py-3 text-white focus:border-mint focus:outline-none transition-colors" />
                            </div>
                            <button className="px-6 py-3 bg-mint text-deep-dark font-bold rounded-xl hover:brightness-110 transition-all">Save Changes</button>
                        </div>
                    </div>
                </main>
            </div>
        );
    }

    if (activeSection === 'notifications') {
        return (
            <div className="flex-1 overflow-y-auto bg-deep-dark text-white pb-24 h-screen">
                <SubHeader title="Notifications" />
                <main className="px-4 pt-6 max-w-2xl mx-auto space-y-6">
                    <div className="bg-surface-light/10 border border-white/5 rounded-2xl p-6">
                        <h2 className="text-xl font-bold mb-6">Notification Preferences</h2>

                        <div className="space-y-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <div className="font-bold">Email Notifications</div>
                                    <div className="text-sm text-gray-400">Receive updates about your campaigns</div>
                                </div>
                                <div className="w-12 h-6 bg-mint rounded-full relative cursor-pointer">
                                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                                </div>
                            </div>
                            <div className="flex items-center justify-between">
                                <div>
                                    <div className="font-bold">App Updates</div>
                                    <div className="text-sm text-gray-400">Get notified about new features</div>
                                </div>
                                <div className="w-12 h-6 bg-mint rounded-full relative cursor-pointer">
                                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                                </div>
                            </div>
                            <div className="flex items-center justify-between">
                                <div>
                                    <div className="font-bold">Marketing Emails</div>
                                    <div className="text-sm text-gray-400">Receive special offers and tips</div>
                                </div>
                                <div className="w-12 h-6 bg-white/10 rounded-full relative cursor-pointer">
                                    <div className="absolute left-1 top-1 w-4 h-4 bg-white/50 rounded-full"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        );
    }

    if (activeSection === 'help') {
        return (
            <div className="flex-1 overflow-y-auto bg-deep-dark text-white pb-24 h-screen">
                <SubHeader title="Help & Support" />
                <main className="px-4 pt-6 max-w-2xl mx-auto space-y-6">
                    <div className="bg-surface-light/10 border border-white/5 rounded-2xl p-6">
                        <h2 className="text-xl font-bold mb-4">Resources</h2>
                        <div className="space-y-2">
                            <a href="#" className="flex items-center gap-3 p-4 hover:bg-white/5 rounded-lg transition-colors group">
                                <span className="material-symbols-rounded text-mint bg-mint/10 p-2 rounded-lg">menu_book</span>
                                <div className="flex-1">
                                    <div className="font-bold group-hover:text-mint transition-colors">Documentation</div>
                                    <div className="text-xs text-gray-400">Guides and tutorials</div>
                                </div>
                                <span className="material-symbols-rounded text-gray-500">open_in_new</span>
                            </a>
                            <a href="#" className="flex items-center gap-3 p-4 hover:bg-white/5 rounded-lg transition-colors group">
                                <span className="material-symbols-rounded text-blue-400 bg-blue-400/10 p-2 rounded-lg">support_agent</span>
                                <div className="flex-1">
                                    <div className="font-bold group-hover:text-blue-400 transition-colors">Contact Support</div>
                                    <div className="text-xs text-gray-400">Get help with your account</div>
                                </div>
                                <span className="material-symbols-rounded text-gray-500">open_in_new</span>
                            </a>
                        </div>
                    </div>

                    <div className="bg-surface-light/10 border border-white/5 rounded-2xl p-6">
                        <h2 className="text-xl font-bold mb-4">FAQ</h2>
                        <div className="space-y-4">
                            <div className="p-4 bg-deep-dark/50 rounded-xl border border-white/5">
                                <div className="font-bold text-sm mb-2">How do I reset my API key?</div>
                                <div className="text-xs text-gray-400">You can reset your API key in the API Settings section. Be sure to update your applications immediately.</div>
                            </div>
                            <div className="p-4 bg-deep-dark/50 rounded-xl border border-white/5">
                                <div className="font-bold text-sm mb-2">Can I cancel my subscription?</div>
                                <div className="text-xs text-gray-400">Yes, you can cancel your subscription at any time from the Account settings.</div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        );
    }

    return (
        <div className="flex-1 overflow-y-auto bg-deep-dark text-white pb-24 h-screen">
            {/* Header */}
            <header className="sticky top-0 z-50 glass border-b border-white/5 px-6 py-4 flex items-center gap-4">
                <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
                    <span className="material-symbols-rounded text-white text-xl md:text-2xl">arrow_back</span>
                </button>
                <h1 className="text-lg md:text-xl font-bold">Settings</h1>
            </header>

            <main className="px-4 pt-6 max-w-2xl mx-auto space-y-6">

                {/* Usage Stats Script */}
                <section className="bg-surface-light/10 border border-white/5 rounded-2xl p-6">
                    <h2 className="text-xl md:text-2xl font-bold mb-4 flex items-center gap-3">
                        <span className="material-symbols-rounded text-mint text-2xl md:text-3xl">bar_chart</span>
                        Usage Statistics
                    </h2>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-deep-dark/50 p-4 rounded-xl border border-white/5">
                            <div className="text-gray-400 text-xs md:text-sm mb-1">Daily Generations</div>
                            <div className="text-2xl md:text-3xl font-bold text-white flex items-baseline gap-1">
                                {usage.dailyGenerations} <span className="text-sm text-gray-500">/ {usage.maxDaily}</span>
                            </div>
                            <div className="w-full bg-gray-700 h-1.5 rounded-full mt-2 overflow-hidden">
                                <div
                                    className="bg-mint h-full rounded-full transition-all duration-500"
                                    style={{ width: `${(usage.dailyGenerations / usage.maxDaily) * 100}%` }}
                                ></div>
                            </div>
                        </div>
                        <div className="bg-deep-dark/50 p-4 rounded-xl border border-white/5">
                            <div className="text-gray-400 text-xs md:text-sm mb-1">Saved Packs</div>
                            <div className="text-2xl md:text-3xl font-bold text-white flex items-baseline gap-1">
                                {usage.savedPacks} <span className="text-sm text-gray-500">/ {usage.maxSaved}</span>
                            </div>
                            <div className="w-full bg-gray-700 h-1.5 rounded-full mt-2 overflow-hidden">
                                <div
                                    className="bg-purple-500 h-full rounded-full transition-all duration-500"
                                    style={{ width: `${(usage.savedPacks / usage.maxSaved) * 100}%` }}
                                ></div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Account Settings */}
                <section className="bg-surface-light/10 border border-white/5 rounded-2xl p-6">
                    <h2 className="text-xl md:text-2xl font-bold mb-4 flex items-center gap-3">
                        <span className="material-symbols-rounded text-blue-400 text-2xl md:text-3xl">person</span>
                        Account
                    </h2>

                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-3 hover:bg-white/5 rounded-lg transition-colors cursor-pointer group">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-gradient-to-tr from-mint to-blue-500 p-[2px]">
                                    <img alt="Profile" className="w-full h-full rounded-full object-cover bg-deep" src={userProfile?.avatar || "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"} />
                                </div>
                                <div>
                                    <div className="font-bold text-lg md:text-xl group-hover:text-mint transition-colors">{userProfile?.name}</div>
                                    <div className="text-xs md:text-sm text-gray-400">Free Plan</div>
                                </div>
                            </div>
                            <button onClick={() => setActiveSection('pricing')} className="px-4 py-2 bg-mint/10 text-mint text-xs md:text-sm font-bold rounded-lg border border-mint/20 hover:bg-mint hover:text-deep-dark transition-all">Upgrade</button>
                        </div>
                        <button
                            onClick={async () => {
                                await import('../lib/supabase').then(m => m.supabase.auth.signOut());
                                useStore.setState({ userProfile: { name: 'Guest', avatar: '' } });
                                navigate('/');
                            }}
                            className="w-full py-3 bg-red-500/10 text-red-400 font-bold rounded-xl hover:bg-red-500 hover:text-white transition-colors border border-red-500/20"
                        >
                            Sign Out
                        </button>
                    </div>
                </section>

                {/* App Preferences */}
                <section className="bg-surface-light/10 border border-white/5 rounded-2xl p-6">
                    <h2 className="text-xl md:text-2xl font-bold mb-4 flex items-center gap-3">
                        <span className="material-symbols-rounded text-orange-400 text-2xl md:text-3xl">tune</span>
                        Preferences
                    </h2>
                    <div className="space-y-2">
                        <button onClick={() => setActiveSection('api')} className="w-full flex items-center justify-between p-4 hover:bg-white/5 rounded-lg transition-colors text-left group">
                            <span className="text-sm md:text-base font-medium group-hover:text-white text-gray-300">API Settings</span>
                            <span className="material-symbols-rounded text-gray-500 text-lg md:text-xl group-hover:text-white transition-colors">chevron_right</span>
                        </button>
                        <button onClick={() => setActiveSection('notifications')} className="w-full flex items-center justify-between p-4 hover:bg-white/5 rounded-lg transition-colors text-left group">
                            <span className="text-sm md:text-base font-medium group-hover:text-white text-gray-300">Notifications</span>
                            <span className="material-symbols-rounded text-gray-500 text-lg md:text-xl group-hover:text-white transition-colors">chevron_right</span>
                        </button>
                        <button onClick={() => setActiveSection('help')} className="w-full flex items-center justify-between p-4 hover:bg-white/5 rounded-lg transition-colors text-left group">
                            <span className="text-sm md:text-base font-medium group-hover:text-white text-gray-300">Help & Support</span>
                            <span className="material-symbols-rounded text-gray-500 text-lg md:text-xl group-hover:text-white transition-colors">chevron_right</span>
                        </button>
                    </div>
                </section>

                <div className="flex justify-center pt-8 opacity-50 pb-8">
                    <p className="text-[10px] md:text-xs text-gray-500">Version 1.0.0 • AI Business Ads</p>
                </div>
            </main>
        </div>
    );
};

export default Settings;
