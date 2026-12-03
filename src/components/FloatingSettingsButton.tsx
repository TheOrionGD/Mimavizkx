import React from 'react';
import { Settings, Sparkles } from 'lucide-react';

interface FloatingSettingsButtonProps {
  onClick: () => void;
  theme: 'dark' | 'light';
}

export const FloatingSettingsButton: React.FC<FloatingSettingsButtonProps> = ({
  onClick,
  theme,
}) => {
  const isDark = theme === 'dark';

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center gap-2 group">
      {/* Floating Label Tooltip on Hover */}
      <div
        className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-black text-xs transition-all duration-200 group-hover:scale-105 neu-glass ${
          isDark
            ? 'text-[#E0E0E0]'
            : 'text-slate-800'
        }`}
      >
        <Sparkles className="w-3.5 h-3.5 text-[#FFD700]" />
        <span>Settings & Hub</span>
      </div>

      {/* Main Floating Logo Button */}
      <button
        id="btn-floating-settings-icon"
        onClick={onClick}
        aria-label="Open Settings and App Hub"
        className="relative w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#4C9A2A] via-[#FFD700] to-[#9B30FF] p-0.5 shadow-2xl shadow-[#4C9A2A]/40 group-hover:scale-110 active:scale-95 transition-all duration-200 cursor-pointer overflow-visible"
      >
        {/* Logo Image Preview */}
        <div className="w-full h-full bg-stone-950 rounded-[14px] overflow-hidden relative">
          <img
            src="/src/assets/images/mimavizkx_logo_1785508043257.jpg"
            alt="Vis Mimavizkx Icon"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
          />
        </div>

        {/* Floating Settings Gear Badge Overlay */}
        <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-[#18181b] border-2 border-[#FFD700] flex items-center justify-center text-[#FFD700] shadow-md animate-pulse">
          <Settings className="w-3.5 h-3.5" />
        </div>
      </button>
    </div>
  );
};
