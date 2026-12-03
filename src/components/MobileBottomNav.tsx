import React from 'react';
import { Home, PlusCircle, Image as ImageIcon, Sparkles, User } from 'lucide-react';
import { PageViewType } from './CinematicParticleCanvas';
import { triggerNativeHaptic } from '../utils/nativeMobile';

interface MobileBottomNavProps {
  activeTab: PageViewType;
  setActiveTab: (tab: PageViewType) => void;
}

const NAV_ITEMS: { id: PageViewType; label: string; icon: React.ElementType; badgeColor: string }[] = [
  { id: 'home', label: 'Home', icon: Home, badgeColor: 'bg-[#4C9A2A]' },
  { id: 'editor', label: 'Studio', icon: PlusCircle, badgeColor: 'bg-[#4C9A2A]' },
  { id: 'gallery', label: 'Templates', icon: ImageIcon, badgeColor: 'bg-amber-500' },
  { id: 'magic', label: 'Magic AI', icon: Sparkles, badgeColor: 'bg-[#9B30FF]' },
  { id: 'profile', label: 'Profile', icon: User, badgeColor: 'bg-[#FFD700]' },
];

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ activeTab, setActiveTab }) => {
  const handleTabClick = (tabId: PageViewType) => {
    triggerNativeHaptic('selection');
    setActiveTab(tabId);
  };

  return (
    <nav
      id="mobile-bottom-navbar"
      className="md:hidden fixed bottom-0 left-0 right-0 w-full z-50 bg-[#111111]/95 backdrop-blur-xl border-t border-stone-800 shadow-[0_-4px_25px_rgba(0,0,0,0.5)] px-2 pt-2 pb-safe-or-2"
      aria-label="Mobile Navigation"
      style={{ paddingBottom: 'calc(0.5rem + env(safe-area-inset-bottom, 0px))' }}
    >
      <div className="flex items-center justify-around max-w-md mx-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => handleTabClick(item.id)}
              className={`flex flex-col items-center justify-center py-1 px-3 rounded-2xl transition-all duration-200 min-h-[48px] min-w-[54px] active:scale-90 cursor-pointer ${
                isActive
                  ? 'text-[#4C9A2A] font-black'
                  : 'text-stone-400 font-semibold hover:text-stone-200'
              }`}
            >
              <div className="relative">
                <Icon
                  className={`w-5 h-5 transition-transform duration-200 ${
                    isActive ? 'scale-115 text-[#4C9A2A] dark:text-[#4C9A2A]' : ''
                  }`}
                />
                {isActive && (
                  <span
                    className={`absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full ${item.badgeColor} animate-pulse`}
                  />
                )}
              </div>
              <span className={`text-[10px] tracking-tight mt-1 ${isActive ? 'font-black text-[#4C9A2A]' : 'font-medium'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
