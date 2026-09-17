import React from 'react';
import {
  X,
  Sun,
  Moon,
  Sparkles,
  Wand2,
  Image as ImageIcon,
  Bookmark,
  PlusCircle,
  Settings,
  ShieldCheck,
  Check,
  Globe,
  Flame,
  Download,
  Share2,
} from 'lucide-react';
import {
  InstagramIcon,
  LinkedInIcon,
  FacebookIcon,
  YoutubeIcon,
  XIcon,
} from './SocialIcons';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme: 'dark' | 'light';
  setTheme: (theme: 'dark' | 'light') => void;
  activeTab: 'editor' | 'gallery' | 'library';
  setActiveTab: (tab: 'editor' | 'gallery' | 'library') => void;
  onOpenMagicCaption: () => void;
  onOpenAiGen: () => void;
  showWatermark: boolean;
  setShowWatermark: (val: boolean) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  theme,
  setTheme,
  activeTab,
  setActiveTab,
  onOpenMagicCaption,
  onOpenAiGen,
  showWatermark,
  setShowWatermark,
}) => {
  if (!isOpen) return null;

  const isDark = theme === 'dark';

  return (
    <div
      id="settings-modal-overlay"
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-2.5 sm:p-3 overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="settings-modal"
        className={`relative w-full max-w-[517px] rounded-2xl overflow-hidden flex flex-col my-auto transition-all duration-200 neu-glass ${
          isDark
            ? 'text-[#E0E0E0]'
            : 'text-slate-800'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Section - 23% reduced sizing with Frosted Glass Header */}
        <div
          className={`p-3.5 sm:p-4 border-b flex items-center justify-between backdrop-blur-xl ${
            isDark
              ? 'bg-stone-900/60 border-white/10'
              : 'bg-white/60 border-black/5'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <div className="relative w-9 h-9 rounded-lg bg-gradient-to-tr from-[#4C9A2A] via-[#FFD700] to-[#9B30FF] p-0.5 shadow-md shadow-[#4C9A2A]/20 overflow-hidden shrink-0">
              <img
                src="/src/assets/images/vis_mimematum_logo_1785508043257.jpg"
                alt="Vis Mimematum Logo"
                className="w-full h-full object-cover rounded-[7px]"
              />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h2
                  className={`text-base font-black leading-tight ${
                    isDark ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  Vis Mimematum
                </h2>
                <span className="text-[9px] font-black uppercase px-1.5 py-0.5 rounded-full bg-[#4C9A2A]/20 text-[#4C9A2A] border border-[#4C9A2A]/40">
                  PRO 2026
                </span>
              </div>
              <p
                className={`text-[10px] ${
                  isDark ? 'text-stone-400' : 'text-slate-500'
                }`}
              >
                Settings & AI Viral Control Hub
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className={`p-1.5 rounded-lg transition-colors ${
              isDark
                ? 'hover:bg-stone-800 text-stone-400 hover:text-white'
                : 'hover:bg-slate-200 text-slate-500 hover:text-slate-800'
            }`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body - 23% reduced padding and vertical gap */}
        <div className="p-3.5 sm:p-4 space-y-4 max-h-[68vh] overflow-y-auto">
          {/* 1. Theme Selection */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label
                className={`text-[10px] font-black uppercase tracking-wider ${
                  isDark ? 'text-stone-400' : 'text-slate-500'
                }`}
              >
                🎨 Theme Preference
              </label>
              <span className="text-[10px] font-bold text-[#4C9A2A]">
                {isDark ? '🌙 Dark Active' : '☀️ Light Active'}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {/* Dark Theme Card */}
              <button
                onClick={() => setTheme('dark')}
                className={`p-3 rounded-xl border flex flex-col items-center gap-1.5 text-center transition-all ${
                  isDark
                    ? 'bg-stone-900 border-[#4C9A2A] text-white shadow-md shadow-[#4C9A2A]/20'
                    : 'bg-slate-100 border-slate-200 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <div className="w-8 h-8 rounded-lg bg-stone-950 flex items-center justify-center text-[#FFD700]">
                  <Moon className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-extrabold text-xs flex items-center justify-center gap-1">
                    <span>Dark Theme</span>
                    {isDark && <Check className="w-3.5 h-3.5 text-[#4C9A2A]" />}
                  </div>
                  <p className="text-[10px] opacity-75">
                    OLED Cyber Void • Eye-safe canvas
                  </p>
                </div>
              </button>

              {/* Light Theme Card */}
              <button
                onClick={() => setTheme('light')}
                className={`p-3 rounded-xl border flex flex-col items-center gap-1.5 text-center transition-all ${
                  !isDark
                    ? 'bg-slate-100 border-[#4C9A2A] text-slate-900 shadow-md shadow-[#4C9A2A]/20 font-bold'
                    : 'bg-stone-900 border-stone-800 text-stone-400 hover:bg-stone-800'
                }`}
              >
                <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center text-amber-600">
                  <Sun className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-extrabold text-xs flex items-center justify-center gap-1">
                    <span>Light Theme</span>
                    {!isDark && <Check className="w-3.5 h-3.5 text-[#4C9A2A]" />}
                  </div>
                  <p className="text-[10px] opacity-75">
                    Clean Studio Slate • Daylight mode
                  </p>
                </div>
              </button>
            </div>
          </div>

          {/* 2. Social Media Hub Icons */}
          <div className="space-y-2">
            <label
              className={`text-[10px] font-black uppercase tracking-wider block ${
                isDark ? 'text-stone-400' : 'text-slate-500'
              }`}
            >
              📱 Social Media Profiles & Quick Share
            </label>
            <div className="grid grid-cols-5 gap-1.5 p-1.5 rounded-2xl neu-glass-inset">
              {[
                { name: 'Instagram', icon: InstagramIcon, url: 'https://www.instagram.com/', color: 'hover:text-pink-400 border-pink-500/30' },
                { name: 'LinkedIn', icon: LinkedInIcon, url: 'https://www.linkedin.com/feed/', color: 'hover:text-blue-400 border-blue-500/30' },
                { name: 'Facebook', icon: FacebookIcon, url: 'https://www.facebook.com/', color: 'hover:text-blue-500 border-blue-600/30' },
                { name: 'YouTube', icon: YoutubeIcon, url: 'https://www.youtube.com/upload', color: 'hover:text-red-400 border-red-500/30' },
                { name: 'X', icon: XIcon, url: 'https://x.com/intent/post', color: 'hover:text-white border-stone-600' },
              ].map((social) => {
                const IconComp = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-2 rounded-xl flex flex-col items-center justify-center gap-1 transition-all neu-glass-btn ${social.color} ${
                      isDark ? 'text-stone-300' : 'text-slate-700'
                    }`}
                    title={`Open ${social.name}`}
                  >
                    <IconComp className="w-4 h-4" />
                    <span className="text-[9px] font-bold">{social.name}</span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* 3. Primary Navigation */}
          <div className="space-y-2">
            <label
              className={`text-[10px] font-black uppercase tracking-wider block ${
                isDark ? 'text-stone-400' : 'text-slate-500'
              }`}
            >
              🧭 Navigation Sections
            </label>

            <div className="grid grid-cols-3 gap-1.5">
              <button
                onClick={() => {
                  setActiveTab('editor');
                  onClose();
                }}
                className={`p-2.5 rounded-xl font-bold text-xs flex flex-col items-center gap-1 transition-all neu-glass-btn ${
                  activeTab === 'editor'
                    ? 'bg-[#4C9A2A] text-stone-950 border-[#4C9A2A] shadow-md shadow-[#4C9A2A]/30'
                    : isDark
                    ? 'text-stone-200'
                    : 'text-slate-700'
                }`}
              >
                <PlusCircle className="w-4 h-4" />
                <span>Studio</span>
              </button>

              <button
                onClick={() => {
                  setActiveTab('gallery');
                  onClose();
                }}
                className={`p-2.5 rounded-xl font-bold text-xs flex flex-col items-center gap-1 transition-all neu-glass-btn ${
                  activeTab === 'gallery'
                    ? 'bg-[#4C9A2A] text-stone-950 border-[#4C9A2A] shadow-md shadow-[#4C9A2A]/30'
                    : isDark
                    ? 'text-stone-200'
                    : 'text-slate-700'
                }`}
              >
                <ImageIcon className="w-4 h-4" />
                <span>Templates</span>
              </button>

              <button
                onClick={() => {
                  setActiveTab('library');
                  onClose();
                }}
                className={`p-2.5 rounded-xl font-bold text-xs flex flex-col items-center gap-1 transition-all neu-glass-btn ${
                  activeTab === 'library'
                    ? 'bg-[#4C9A2A] text-stone-950 border-[#4C9A2A] shadow-md shadow-[#4C9A2A]/30'
                    : isDark
                    ? 'text-stone-200'
                    : 'text-slate-700'
                }`}
              >
                <Bookmark className="w-4 h-4" />
                <span>Saved Memes</span>
              </button>
            </div>
          </div>

          {/* 4. AI Powered Tools */}
          <div className="space-y-2">
            <label
              className={`text-[10px] font-black uppercase tracking-wider block ${
                isDark ? 'text-stone-400' : 'text-slate-500'
              }`}
            >
              ⚡ AI Vision Features
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                onClick={() => {
                  onClose();
                  onOpenMagicCaption();
                }}
                className="p-2.5 rounded-xl bg-gradient-to-r from-[#4C9A2A] via-[#FFD700] to-[#9B30FF] text-stone-950 font-black text-xs flex items-center justify-between shadow-md shadow-[#4C9A2A]/20 hover:scale-[1.01] transition-transform"
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 fill-stone-950" />
                  <div className="text-left">
                    <div className="font-black text-xs">Magic Vision AI</div>
                    <div className="text-[9px] opacity-80 font-normal">
                      Scan image & generate memes
                    </div>
                  </div>
                </div>
                <span className="text-xs">✨</span>
              </button>

              <button
                onClick={() => {
                  onClose();
                  onOpenAiGen();
                }}
                className={`p-2.5 rounded-xl border font-black text-xs flex items-center justify-between transition-all hover:scale-[1.01] ${
                  isDark
                    ? 'bg-stone-900 border-[#9B30FF]/50 text-[#9B30FF]'
                    : 'bg-purple-50 border-purple-200 text-purple-700'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Wand2 className="w-4 h-4 text-[#9B30FF]" />
                  <div className="text-left">
                    <div className="font-black text-xs">AI Background Gen</div>
                    <div className="text-[9px] opacity-80 font-normal">
                      Generate robot / space scenes
                    </div>
                  </div>
                </div>
                <span className="text-xs">🎨</span>
              </button>
            </div>
          </div>

          {/* 5. Canvas & Export Settings */}
          <div className="space-y-2">
            <label
              className={`text-[10px] font-black uppercase tracking-wider block ${
                isDark ? 'text-stone-400' : 'text-slate-500'
              }`}
            >
              🛡️ Watermark & Export
            </label>

            <div
              className={`p-2.5 rounded-xl border flex items-center justify-between ${
                isDark
                  ? 'bg-stone-900/80 border-stone-800'
                  : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#4C9A2A]" />
                <div>
                  <span
                    className={`font-bold text-xs block ${
                      isDark ? 'text-white' : 'text-slate-800'
                    }`}
                  >
                    Vis Logo Watermark
                  </span>
                  <span
                    className={`text-[10px] ${
                      isDark ? 'text-stone-400' : 'text-slate-500'
                    }`}
                  >
                    Embed branding badge on exported meme canvas
                  </span>
                </div>
              </div>

              <input
                type="checkbox"
                checked={showWatermark}
                onChange={(e) => setShowWatermark(e.target.checked)}
                className="w-4 h-4 accent-[#4C9A2A] rounded cursor-pointer"
              />
            </div>
          </div>

          {/* 6. Footer Content Inside Settings Dialog */}
          <div
            className={`p-3 rounded-xl border text-center space-y-1.5 ${
              isDark
                ? 'bg-stone-950 border-stone-800/80 text-stone-400'
                : 'bg-slate-100 border-slate-200 text-slate-600'
            }`}
          >
            <div className="flex items-center justify-center gap-1.5">
              <div className="w-5 h-5 rounded overflow-hidden border border-[#FFD700]">
                <img
                  src="/src/assets/images/vis_mimematum_logo_1785508043257.jpg"
                  alt="Vis Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <span
                className={`font-black text-xs ${
                  isDark ? 'text-[#E0E0E0]' : 'text-slate-800'
                }`}
              >
                Vis Mimematum Engine v2026.8
              </span>
            </div>
            <p className="text-[10px] leading-relaxed max-w-xs mx-auto opacity-80">
              AI Vision Meme Generator. Direct social posting & auto image downloads.
            </p>
          </div>
        </div>

        {/* Modal Footer CTA */}
        <div
          className={`p-3 border-t flex items-center justify-between ${
            isDark
              ? 'bg-stone-900 border-stone-800'
              : 'bg-slate-50 border-slate-200'
          }`}
        >
          <span className="text-[11px] text-[#4C9A2A] font-bold flex items-center gap-1">
            <Check className="w-3.5 h-3.5" /> Auto-Saved
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg text-xs font-black bg-[#4C9A2A] hover:bg-emerald-500 text-stone-950 shadow-md shadow-[#4C9A2A]/20 transition-all"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
