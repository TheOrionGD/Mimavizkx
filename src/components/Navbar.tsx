import React from 'react';
import { Home, Sparkles, Image as ImageIcon, User, PlusCircle, Wand2, Sun, Moon } from 'lucide-react';
import { PageViewType } from './CinematicParticleCanvas';
import appLogo from '../assets/images/app_icon.jpg';

interface NavbarProps {
  activeTab: PageViewType;
  setActiveTab: (tab: PageViewType) => void;
  onOpenMagicCaption: () => void;
  onOpenAiGen: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenMagicCaption,
  onOpenAiGen,
}) => {
  return (
    <header
      id="main-navbar"
      className="sticky top-0 z-40 border-b border-stone-800 text-white px-3 sm:px-4 py-2.5 bg-[#111111]/95 backdrop-blur-xl shadow-md"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2.5">
        
        {/* Brand Logo & Name */}
        <div 
          className="flex items-center gap-2 sm:gap-2.5 cursor-pointer group"
          onClick={() => setActiveTab('home')}
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-tr from-[#4C9A2A] via-[#FFD700] to-[#9B30FF] p-0.5 shadow-md shadow-[#4C9A2A]/20 group-hover:scale-105 transition-transform overflow-hidden shrink-0">
            <img 
              src={appLogo} 
              alt="Vis Mimavizkx Logo" 
              className="w-full h-full object-cover rounded-[9px]" 
            />
          </div>
          <div>
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="font-black text-base sm:text-xl tracking-tight text-white group-hover:text-[#4C9A2A] transition-colors">
                Vis Mimavizkx
              </span>
              <span className="hidden sm:inline-block text-[9px] sm:text-[10px] font-extrabold uppercase tracking-wider px-1.5 sm:px-2 py-0.5 rounded-full bg-[#4C9A2A]/20 text-[#4C9A2A] border border-[#4C9A2A]/40">
                PRO ENGINE
              </span>
            </div>
          </div>
        </div>

        {/* Desktop Core Navigation Tabs (Hidden on mobile < 768px, replaced by MobileBottomNav) */}
        <div className="hidden md:flex items-center neu-glass-inset p-1 rounded-xl">
          <button
            id="nav-home-tab"
            onClick={() => setActiveTab('home')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all shrink-0 ${
              activeTab === 'home'
                ? 'bg-[#4C9A2A] text-stone-950 shadow-md shadow-[#4C9A2A]/30'
                : 'text-stone-300 hover:text-white hover:bg-stone-800/60'
            }`}
          >
            <Home className="w-4 h-4" />
            <span>Home</span>
          </button>

          <button
            id="nav-editor-tab"
            onClick={() => setActiveTab('editor')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all shrink-0 ${
              activeTab === 'editor'
                ? 'bg-[#4C9A2A] text-stone-950 shadow-md shadow-[#4C9A2A]/30'
                : 'text-slate-600 dark:text-stone-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-stone-800/60'
            }`}
          >
            <PlusCircle className="w-4 h-4" />
            <span>Studio</span>
          </button>

          <button
            id="nav-gallery-tab"
            onClick={() => setActiveTab('gallery')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all shrink-0 ${
              activeTab === 'gallery'
                ? 'bg-[#4C9A2A] text-stone-950 shadow-md shadow-[#4C9A2A]/30'
                : 'text-slate-600 dark:text-stone-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-stone-800/60'
            }`}
          >
            <ImageIcon className="w-4 h-4" />
            <span>Templates</span>
          </button>

          <button
            id="nav-magic-tab"
            onClick={() => setActiveTab('magic')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all shrink-0 ${
              activeTab === 'magic'
                ? 'bg-[#9B30FF] text-white shadow-md shadow-[#9B30FF]/30'
                : 'text-slate-600 dark:text-stone-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-stone-800/60'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Magic Vision</span>
          </button>

          <button
            id="nav-profile-tab"
            onClick={() => setActiveTab('profile')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all shrink-0 ${
              activeTab === 'profile'
                ? 'bg-[#FFD700] text-stone-950 shadow-md shadow-[#FFD700]/30'
                : 'text-slate-600 dark:text-stone-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-stone-800/60'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Profile</span>
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            id="btn-ai-gen-trigger"
            onClick={onOpenAiGen}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-[#9B30FF]/20 hover:bg-[#9B30FF]/30 text-[#9B30FF] border border-[#9B30FF]/40 transition-all active:scale-95 neu-glass-btn touch-target"
          >
            <Wand2 className="w-3.5 h-3.5 text-[#9B30FF]" />
            <span className="hidden sm:inline">Gen Background</span>
            <span className="sm:hidden text-[10px]">AI Gen</span>
          </button>
        </div>
      </div>
    </header>
  );
};
