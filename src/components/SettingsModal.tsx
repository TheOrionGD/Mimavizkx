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
  Trash2,
  ExternalLink,
} from 'lucide-react';
import {
  InstagramIcon,
  LinkedInIcon,
  FacebookIcon,
  YoutubeIcon,
  XIcon,
} from './SocialIcons';
import { SavedMeme } from '../types';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme: 'dark' | 'light';
  setTheme: (theme: 'dark' | 'light') => void;
  savedMemes?: SavedMeme[];
  onDeleteMeme?: (id: string) => void;
  onLoadMeme?: (dataUrl: string) => void;
  onGoToStudio?: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  theme,
  setTheme,
  savedMemes = [],
  onDeleteMeme,
  onLoadMeme,
  onGoToStudio,
}) => {
  if (!isOpen) return null;

  const isDark = theme === 'dark';

  return (
    <div
      id="settings-modal-overlay"
      className="fixed inset-0 z-[60] bg-slate-950/80 dark:bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="settings-modal"
        className="relative w-full max-w-lg rounded-3xl overflow-hidden flex flex-col my-auto transition-all duration-200 neu-glass bg-white dark:bg-[#111111] border border-slate-300 dark:border-white/10 text-slate-900 dark:text-stone-200 shadow-2xl max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Section */}
        <div className="p-4 border-b border-slate-200 dark:border-white/10 flex items-center justify-between bg-slate-100/90 dark:bg-stone-900/90 backdrop-blur-xl">
          <div className="flex items-center gap-2.5">
            <div className="relative w-9 h-9 rounded-xl bg-gradient-to-tr from-[#4C9A2A] via-[#FFD700] to-[#9B30FF] p-0.5 shadow-md shadow-[#4C9A2A]/20 overflow-hidden shrink-0">
              <img
                src="/src/assets/images/mimavizkx_logo_1785508043257.jpg"
                alt="Vis Mimavizkx Logo"
                className="w-full h-full object-cover rounded-[9px]"
              />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-1.5">
                <span>App Settings & Hub</span>
                <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded-full bg-[#4C9A2A]/20 text-[#4C9A2A] border border-[#4C9A2A]/40">
                  PRO
                </span>
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-stone-400">
                System preferences, theme mode & creator tools
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-500 dark:text-stone-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-stone-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 space-y-6 overflow-y-auto max-h-[70vh] pb-8">
          
          {/* 1. Theme Preference Selection */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-stone-400">
                🎨 Theme Mode
              </label>
              <span className="text-xs font-bold text-[#4C9A2A]">
                {isDark ? '🌙 Dark Active' : '☀️ Light Active'}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {/* Light Theme Option */}
              <button
                onClick={() => setTheme('light')}
                className={`p-3.5 rounded-2xl border flex flex-col items-center gap-2 text-center transition-all cursor-pointer ${
                  !isDark
                    ? 'bg-amber-500/10 border-amber-500 text-slate-900 font-extrabold shadow-md'
                    : 'bg-stone-900/60 border-stone-800 text-stone-400 hover:bg-stone-800'
                }`}
              >
                <div className="w-9 h-9 rounded-xl bg-amber-100 flex items-center justify-center text-amber-600 shadow-sm">
                  <Sun className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-extrabold text-xs flex items-center justify-center gap-1">
                    <span>Light Theme</span>
                    {!isDark && <Check className="w-3.5 h-3.5 text-amber-600" />}
                  </div>
                  <p className="text-[10px] text-slate-500 dark:text-stone-400">Daylight studio clarity</p>
                </div>
              </button>

              {/* Dark Theme Option */}
              <button
                onClick={() => setTheme('dark')}
                className={`p-3.5 rounded-2xl border flex flex-col items-center gap-2 text-center transition-all cursor-pointer ${
                  isDark
                    ? 'bg-[#4C9A2A]/15 border-[#4C9A2A] text-white font-extrabold shadow-md'
                    : 'bg-slate-100 border-slate-200 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <div className="w-9 h-9 rounded-xl bg-stone-950 flex items-center justify-center text-[#FFD700] shadow-sm">
                  <Moon className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-extrabold text-xs flex items-center justify-center gap-1">
                    <span>Dark Theme</span>
                    {isDark && <Check className="w-3.5 h-3.5 text-[#4C9A2A]" />}
                  </div>
                  <p className="text-[10px] text-slate-500 dark:text-stone-400">OLED Cyber eye-safe</p>
                </div>
              </button>
            </div>
          </div>

          {/* 2. Quick Action Buttons */}
          <div className="space-y-3">
            <label className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-stone-400">
              ⚡ Navigation & Actions
            </label>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => {
                  if (onGoToStudio) onGoToStudio();
                  onClose();
                }}
                className="p-3 rounded-2xl bg-[#4C9A2A] hover:bg-emerald-600 text-stone-950 font-extrabold text-xs flex items-center justify-center gap-2 shadow-md cursor-pointer transition-all"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Open Meme Studio</span>
              </button>

              <button
                onClick={onClose}
                className="p-3 rounded-2xl bg-slate-200 dark:bg-stone-800 text-slate-800 dark:text-stone-200 hover:bg-slate-300 dark:hover:bg-stone-700 font-extrabold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                <Check className="w-4 h-4 text-[#4C9A2A]" />
                <span>Done</span>
              </button>
            </div>
          </div>

          {/* 3. Saved Memes Showcase (If Available) */}
          {savedMemes.length > 0 && (
            <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-stone-800">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-stone-400">
                  Saved Memes ({savedMemes.length})
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {savedMemes.slice(0, 4).map((meme) => (
                  <div
                    key={meme.id}
                    className="p-2 rounded-xl bg-slate-100 dark:bg-stone-950 border border-slate-200 dark:border-stone-800 flex items-center gap-2"
                  >
                    <img src={meme.dataUrl} alt={meme.title} className="w-10 h-10 object-contain rounded-lg" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-slate-800 dark:text-stone-200 truncate">{meme.title || 'Meme'}</p>
                    </div>
                    {onLoadMeme && (
                      <button
                        onClick={() => {
                          onLoadMeme(meme.dataUrl);
                          onClose();
                        }}
                        className="p-1 rounded bg-[#4C9A2A]/20 text-[#4C9A2A]"
                        title="Load"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
