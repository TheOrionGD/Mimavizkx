import React from 'react';
import { Sparkles, ArrowRight, Wand2, Flame, Play } from 'lucide-react';
import appLogo from '../assets/images/app_icon.jpg';

interface SplashScreenProps {
  onEnter: () => void;
  onStartOnboarding: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onEnter, onStartOnboarding }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center relative z-20">
      <div className="max-w-xl mx-auto space-y-8 animate-fade-in">
        
        {/* Animated 3D Logo Container */}
        <div className="relative inline-block group">
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-[#4C9A2A] via-[#FFD700] to-[#9B30FF] opacity-75 blur-xl group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse" />
          <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-3xl bg-gradient-to-tr from-[#4C9A2A] via-[#FFD700] to-[#9B30FF] p-1 shadow-2xl overflow-hidden mx-auto">
            <img
              src={appLogo}
              alt="Vis Mimavizkx Logo"
              className="w-full h-full object-cover rounded-[22px]"
            />
          </div>
        </div>

        {/* Brand Headline & Tagline */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#4C9A2A]/15 text-[#4C9A2A] border border-[#4C9A2A]/40 text-xs font-black uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>VIS MIMAVIZKX 2026 ENGINE</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white">
            Non-Human AI <br />
            <span className="bg-gradient-to-r from-[#4C9A2A] via-amber-500 to-[#9B30FF] bg-clip-text text-transparent">
              Meme Suite & Magic Vision
            </span>
          </h1>

          <p className="text-sm sm:text-base text-stone-300 max-w-md mx-auto font-bold leading-relaxed">
            Generate viral memes, AI scene backgrounds, and magic vision social captions in milliseconds.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            onClick={onEnter}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl font-black text-sm bg-gradient-to-r from-[#4C9A2A] to-emerald-600 hover:from-emerald-600 hover:to-[#4C9A2A] text-white shadow-xl shadow-[#4C9A2A]/30 flex items-center justify-center gap-2 active:scale-95 transition-all cursor-pointer"
          >
            <Play className="w-4 h-4 fill-white" />
            <span>Launch Meme Studio</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={onStartOnboarding}
            className="w-full sm:w-auto px-6 py-4 rounded-2xl font-extrabold text-sm bg-stone-900 border-2 border-stone-700 text-stone-100 hover:border-[#9B30FF] hover:text-[#9B30FF] shadow-sm flex items-center justify-center gap-2 active:scale-95 transition-all cursor-pointer"
          >
            <Wand2 className="w-4 h-4 text-[#9B30FF]" />
            <span>Interactive Onboarding</span>
          </button>
        </div>

        {/* Micro Footer Badge */}
        <div className="pt-6 text-xs text-stone-500 font-semibold flex items-center justify-center gap-4">
          <span className="flex items-center gap-1">
            <Flame className="w-3.5 h-3.5 text-amber-500" /> 100% Free & Open Source
          </span>
          <span>•</span>
          <span>Pure Dark Theme Engine</span>
        </div>
      </div>
    </div>
  );
};
