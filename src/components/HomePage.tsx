import React, { useState } from 'react';
import { Sparkles, Flame, Wand2, Image as ImageIcon, PlusCircle, ArrowRight, TrendingUp, Zap, Star, Bookmark, Play } from 'lucide-react';
import { POPULAR_TEMPLATES } from '../data/templates';
import { MemeTemplate, SavedMeme } from '../types';

interface HomePageProps {
  onNavigateEditor: () => void;
  onNavigateTemplates: () => void;
  onNavigateMagic: () => void;
  onNavigateProfile: () => void;
  onSelectTemplate: (tpl: MemeTemplate) => void;
  savedMemes: SavedMeme[];
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigateEditor,
  onNavigateTemplates,
  onNavigateMagic,
  onNavigateProfile,
  onSelectTemplate,
  savedMemes,
}) => {
  const [quickPrompt, setQuickPrompt] = useState<string>('');

  const featuredTemplates = POPULAR_TEMPLATES.slice(0, 4);

  const handleLaunchPrompt = () => {
    onNavigateMagic();
  };

  return (
    <div id="home-dashboard" className="space-y-8 max-w-7xl mx-auto px-3 sm:px-4 py-6">
      
      {/* Hero Banner Box */}
      <div className="relative neu-glass rounded-3xl p-6 sm:p-10 overflow-hidden border border-slate-200/80 dark:border-white/10 shadow-xl bg-gradient-to-r from-amber-500/10 via-[#4C9A2A]/10 to-[#9B30FF]/10">
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4C9A2A]/20 text-[#4C9A2A] border border-[#4C9A2A]/40 text-xs font-black uppercase tracking-wider">
            <Flame className="w-3.5 h-3.5 fill-[#4C9A2A]" />
            <span>VIRAL MEME ENGINE 2026</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-none">
            Create Viral AI Memes <br />
            <span className="bg-gradient-to-r from-[#4C9A2A] via-amber-500 to-[#9B30FF] bg-clip-text text-transparent">
              In Seconds, Not Hours
            </span>
          </h1>

          <p className="text-xs sm:text-sm text-slate-600 dark:text-stone-300 font-medium leading-relaxed">
            Multi-modal vision analysis, custom sticker overlays, high impact typography, and instant cross-platform social distribution.
          </p>

          {/* Quick AI Vision Prompt Launcher */}
          <div className="pt-2 flex flex-col sm:flex-row items-center gap-2">
            <div className="relative w-full flex-1">
              <Sparkles className="w-4 h-4 text-amber-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Describe a funny meme scenario or topic..."
                value={quickPrompt}
                onChange={(e) => setQuickPrompt(e.target.value)}
                className="w-full bg-white dark:bg-stone-950 border border-slate-300 dark:border-stone-800 rounded-2xl pl-10 pr-4 py-3 text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-[#4C9A2A] transition-all shadow-inner"
              />
            </div>

            <button
              onClick={handleLaunchPrompt}
              className="w-full sm:w-auto px-6 py-3 rounded-2xl font-black text-xs sm:text-sm bg-[#FFD700] hover:bg-amber-300 text-stone-950 shadow-lg shadow-[#FFD700]/20 flex items-center justify-center gap-1.5 active:scale-95 transition-all cursor-pointer whitespace-nowrap"
            >
              <Wand2 className="w-4 h-4 text-stone-950" />
              <span>Magic Vision AI</span>
            </button>
          </div>
        </div>
      </div>

      {/* Quick Access Feature Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        <div
          onClick={onNavigateEditor}
          className="neu-glass p-5 rounded-2xl border border-slate-200/80 dark:border-white/10 hover:border-[#4C9A2A] transition-all cursor-pointer group space-y-3 shadow-sm"
        >
          <div className="w-10 h-10 rounded-xl bg-[#4C9A2A]/20 border border-[#4C9A2A]/30 flex items-center justify-center group-hover:scale-110 transition-transform">
            <PlusCircle className="w-5 h-5 text-[#4C9A2A]" />
          </div>
          <div>
            <h3 className="font-extrabold text-sm text-slate-900 dark:text-white group-hover:text-[#4C9A2A] transition-colors">
              Meme Studio Editor
            </h3>
            <p className="text-xs text-slate-500 dark:text-stone-400">Open full canvas editor with text overlays, stickers & aspect controls</p>
          </div>
        </div>

        <div
          onClick={onNavigateTemplates}
          className="neu-glass p-5 rounded-2xl border border-slate-200/80 dark:border-white/10 hover:border-amber-500 transition-all cursor-pointer group space-y-3 shadow-sm"
        >
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center group-hover:scale-110 transition-transform">
            <ImageIcon className="w-5 h-5 text-amber-500" />
          </div>
          <div>
            <h3 className="font-extrabold text-sm text-slate-900 dark:text-white group-hover:text-amber-500 transition-colors">
              Template Gallery
            </h3>
            <p className="text-xs text-slate-500 dark:text-stone-400">Browse classic & trending meme formats or upload custom templates</p>
          </div>
        </div>

        <div
          onClick={onNavigateProfile}
          className="neu-glass p-5 rounded-2xl border border-slate-200/80 dark:border-white/10 hover:border-[#9B30FF] transition-all cursor-pointer group space-y-3 shadow-sm"
        >
          <div className="w-10 h-10 rounded-xl bg-[#9B30FF]/20 border border-[#9B30FF]/30 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Bookmark className="w-5 h-5 text-[#9B30FF]" />
          </div>
          <div>
            <h3 className="font-extrabold text-sm text-slate-900 dark:text-white group-hover:text-[#9B30FF] transition-colors">
              Creator Profile & Memes
            </h3>
            <p className="text-xs text-slate-500 dark:text-stone-400">View your saved meme collection, viral score, and creator stats</p>
          </div>
        </div>
      </div>

      {/* Featured Meme Templates Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-amber-500" />
            <h2 className="text-lg font-black text-slate-900 dark:text-white">Trending Meme Templates</h2>
          </div>

          <button
            onClick={onNavigateTemplates}
            className="text-xs font-bold text-[#4C9A2A] hover:underline flex items-center gap-1"
          >
            <span>View All Templates ({POPULAR_TEMPLATES.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {featuredTemplates.map((template) => (
            <div
              key={template.id}
              onClick={() => {
                onSelectTemplate(template);
                onNavigateEditor();
              }}
              className="group neu-glass rounded-2xl overflow-hidden cursor-pointer border border-slate-200/80 dark:border-white/10 hover:border-[#4C9A2A] transition-all shadow-sm flex flex-col justify-between"
            >
              <div className="relative aspect-square overflow-hidden bg-slate-100 dark:bg-stone-950">
                <img
                  src={template.url}
                  alt={template.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-2 left-2 text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md bg-white/90 dark:bg-stone-950/80 backdrop-blur-md text-[#4C9A2A] border border-[#4C9A2A]/30">
                  {template.category}
                </span>
              </div>

              <div className="p-3 bg-white dark:bg-stone-900 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800 dark:text-stone-200 group-hover:text-[#4C9A2A] transition-colors truncate">
                  {template.name}
                </span>
                <span className="text-[10px] text-amber-500 font-bold shrink-0 ml-1">Use &rarr;</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
