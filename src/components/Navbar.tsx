import React from 'react';
import { Sparkles, Image as ImageIcon, Bookmark, PlusCircle, Wand2 } from 'lucide-react';

interface NavbarProps {
  activeTab: 'editor' | 'gallery' | 'library';
  setActiveTab: (tab: 'editor' | 'gallery' | 'library') => void;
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
    <header id="main-navbar" className="sticky top-0 z-40 neu-glass border-b border-white/10 text-[#E0E0E0] px-3 sm:px-4 py-3">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2.5">
        {/* Brand Logo & Name */}
        <div 
          className="flex items-center gap-2.5 cursor-pointer group"
          onClick={() => setActiveTab('editor')}
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#4C9A2A] via-[#FFD700] to-[#9B30FF] p-0.5 shadow-md shadow-[#4C9A2A]/20 group-hover:scale-105 transition-transform overflow-hidden">
            <img 
              src="/src/assets/images/vis_mimematum_logo_1785508043257.jpg" 
              alt="Vis Mimematum Logo" 
              className="w-full h-full object-cover rounded-[9px]" 
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-black text-xl tracking-tight text-[#E0E0E0] group-hover:text-[#4C9A2A] transition-colors">
                Vis Mimematum
              </span>
              <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#4C9A2A]/20 text-[#4C9A2A] border border-[#4C9A2A]/40">
                PRO ENGINE
              </span>
            </div>
            <p className="text-[11px] text-stone-400 hidden sm:block font-medium">Non-Human AI Meme Engine & Viral Suite</p>
          </div>
        </div>

        {/* Core Navigation Tabs */}
        <div className="flex items-center neu-glass-inset p-1 rounded-xl">
          <button
            id="nav-editor-tab"
            onClick={() => setActiveTab('editor')}
            className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'editor'
                ? 'bg-[#4C9A2A] text-stone-950 shadow-md shadow-[#4C9A2A]/30'
                : 'text-stone-300 hover:text-white hover:bg-stone-800/60'
            }`}
          >
            <PlusCircle className="w-4 h-4" />
            <span>Studio</span>
          </button>

          <button
            id="nav-gallery-tab"
            onClick={() => setActiveTab('gallery')}
            className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'gallery'
                ? 'bg-[#4C9A2A] text-stone-950 shadow-md shadow-[#4C9A2A]/30'
                : 'text-stone-300 hover:text-white hover:bg-stone-800/60'
            }`}
          >
            <ImageIcon className="w-4 h-4" />
            <span>Templates</span>
          </button>

          <button
            id="nav-library-tab"
            onClick={() => setActiveTab('library')}
            className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'library'
                ? 'bg-[#4C9A2A] text-stone-950 shadow-md shadow-[#4C9A2A]/30'
                : 'text-stone-300 hover:text-white hover:bg-stone-800/60'
            }`}
          >
            <Bookmark className="w-4 h-4" />
            <span>Saved Memes</span>
          </button>
        </div>

        {/* AI Action Quick Buttons */}
        <div className="flex items-center gap-2">
          <button
            id="btn-magic-caption-trigger"
            onClick={onOpenMagicCaption}
            className="flex items-center gap-2 px-3 sm:px-3.5 py-2 rounded-xl text-xs sm:text-sm font-black bg-[#FFD700] hover:bg-amber-300 text-stone-950 shadow-lg shadow-[#FFD700]/20 active:scale-95 transition-all neu-glass-btn border-amber-300/50"
          >
            <Sparkles className="w-4 h-4 text-stone-950 fill-stone-950" />
            <span>Magic Vision</span>
          </button>

          <button
            id="btn-ai-gen-trigger"
            onClick={onOpenAiGen}
            className="hidden md:flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-[#9B30FF]/20 hover:bg-[#9B30FF]/30 text-[#9B30FF] border border-[#9B30FF]/40 transition-all active:scale-95 neu-glass-btn"
          >
            <Wand2 className="w-4 h-4 text-[#9B30FF]" />
            <span>Gen Background</span>
          </button>
        </div>
      </div>
    </header>
  );
};

