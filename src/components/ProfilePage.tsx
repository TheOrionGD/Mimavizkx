import React, { useState, useRef } from 'react';
import { User, Award, Flame, Sparkles, Bookmark, Download, Trash2, Settings, ShieldCheck, Zap, ArrowLeft, Camera } from 'lucide-react';
import { SavedMeme } from '../types';
import appLogo from '../assets/images/app_icon.jpg';

interface ProfilePageProps {
  savedMemes: SavedMeme[];
  onDeleteMeme: (id: string) => void;
  onLoadMeme: (dataUrl: string) => void;
  onGoToStudio: () => void;
  onOpenSettings: () => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({
  savedMemes,
  onDeleteMeme,
  onLoadMeme,
  onGoToStudio,
  onOpenSettings,
}) => {
  const memesCount = savedMemes.length;
  const viralScore = Math.min(99, 72 + memesCount * 5);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [avatarUrl, setAvatarUrl] = useState<string>(() => {
    try {
      return localStorage.getItem('mimavizkx_avatar') || appLogo;
    } catch {
      return appLogo;
    }
  });

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (result) {
        setAvatarUrl(result);
        try {
          localStorage.setItem('mimavizkx_avatar', result);
        } catch (err) {
          console.error(err);
        }
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div id="creator-profile-page" className="max-w-5xl mx-auto px-4 py-6 space-y-6">
      
      {/* Top Left Back Button */}
      <div className="flex items-center justify-between">
        <button
          onClick={onGoToStudio}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-200 hover:text-white text-xs font-black transition-all cursor-pointer active:scale-95 shadow-sm"
        >
          <ArrowLeft className="w-4 h-4 text-[#4C9A2A]" />
          <span>Back to Studio</span>
        </button>
      </div>

      {/* Hidden File Input for Avatar Upload */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />

      {/* Profile Header Box */}
      <div className="neu-glass p-6 sm:p-8 rounded-3xl border border-stone-800 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
          
          {/* Avatar Icon */}
          <div className="relative group cursor-pointer" onClick={handleAvatarClick} title="Click to change profile picture">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-gradient-to-tr from-[#4C9A2A] via-[#FFD700] to-[#9B30FF] p-1 shadow-xl overflow-hidden relative">
              <img
                src={avatarUrl}
                alt="Creator Avatar"
                className="w-full h-full object-cover rounded-[20px]"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = appLogo;
                }}
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-[20px]">
                <Camera className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-emerald-500 border-2 border-stone-900 flex items-center justify-center text-stone-950 font-black text-xs shadow-md">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>

          <div className="space-y-1.5 flex-1">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Meme Master Creator</h1>
              <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-[#4C9A2A]/20 text-[#4C9A2A] border border-[#4C9A2A]/40">
                PRO ENGINE USER
              </span>
            </div>

            <p className="text-xs text-slate-500 dark:text-stone-400 font-medium">
              Non-Human AI Meme Creator • Joined September 2026
            </p>

            {/* Badges showcase */}
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
              <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/30 flex items-center gap-1">
                <Flame className="w-3 h-3 text-amber-500" /> Viral Streak 🔥
              </span>
              <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/30 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-purple-500" /> Magic Vision Opt-In
              </span>
            </div>
          </div>

          <button
            onClick={onOpenSettings}
            className="px-4 py-2.5 rounded-2xl neu-glass text-xs font-extrabold text-slate-800 dark:text-stone-200 hover:text-[#4C9A2A] flex items-center gap-2 border border-slate-200/80 dark:border-white/10 shadow-sm active:scale-95 transition-all cursor-pointer"
          >
            <Settings className="w-4 h-4" />
            <span>Preferences</span>
          </button>
        </div>

        {/* Creator Stats Overview */}
        <div className="grid grid-cols-3 gap-3 pt-2 border-t border-slate-200/80 dark:border-stone-800">
          <div className="p-3 text-center bg-slate-100/70 dark:bg-stone-900/60 rounded-2xl">
            <span className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">{memesCount}</span>
            <p className="text-[10px] font-bold text-slate-500 dark:text-stone-400 uppercase">Memes Created</p>
          </div>

          <div className="p-3 text-center bg-slate-100/70 dark:bg-stone-900/60 rounded-2xl">
            <span className="text-xl sm:text-2xl font-black text-amber-500">{viralScore}%</span>
            <p className="text-[10px] font-bold text-slate-500 dark:text-stone-400 uppercase">Viral Score</p>
          </div>

          <div className="p-3 text-center bg-slate-100/70 dark:bg-stone-900/60 rounded-2xl">
            <span className="text-xl sm:text-2xl font-black text-[#4C9A2A]">PRO</span>
            <p className="text-[10px] font-bold text-slate-500 dark:text-stone-400 uppercase">Engine Tier</p>
          </div>
        </div>
      </div>

      {/* Saved Memes Library Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-amber-500" />
            <h2 className="text-lg font-black text-slate-900 dark:text-white">Your Saved Creations</h2>
          </div>

          <button
            onClick={onGoToStudio}
            className="px-4 py-2 rounded-xl text-xs font-extrabold bg-[#4C9A2A] hover:bg-emerald-600 text-stone-950 flex items-center gap-1.5 shadow-md active:scale-95 transition-all cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 fill-stone-950" />
            <span>Create Meme</span>
          </button>
        </div>

        {savedMemes.length === 0 ? (
          <div className="text-center py-12 neu-glass p-6 rounded-2xl border border-slate-200/80 dark:border-white/10 text-slate-500 dark:text-stone-400 space-y-3">
            <p className="text-xs font-semibold">No saved memes in your profile library yet.</p>
            <button
              onClick={onGoToStudio}
              className="text-xs font-bold text-[#4C9A2A] hover:underline"
            >
              Open Studio to create your first meme &rarr;
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {savedMemes.map((meme) => (
              <div
                key={meme.id}
                className="neu-glass rounded-2xl overflow-hidden border border-slate-200/80 dark:border-white/10 shadow-sm space-y-2 p-3"
              >
                <div className="aspect-square bg-slate-100 dark:bg-stone-950 rounded-xl overflow-hidden flex items-center justify-center">
                  <img src={meme.dataUrl} alt={meme.title} className="max-h-full max-w-full object-contain" />
                </div>

                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="font-extrabold text-slate-900 dark:text-white truncate">{meme.title || 'Meme'}</span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => onLoadMeme(meme.dataUrl)}
                      className="p-1 rounded bg-slate-200 dark:bg-stone-800 text-purple-600 dark:text-purple-300 hover:scale-105"
                      title="Load in Studio"
                    >
                      <Zap className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onDeleteMeme(meme.id)}
                      className="p-1 rounded bg-slate-200 dark:bg-stone-800 text-rose-500 hover:scale-105"
                      title="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
