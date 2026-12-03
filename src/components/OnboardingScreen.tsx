import React, { useState } from 'react';
import { Sparkles, ArrowRight, Wand2, Image as ImageIcon, Share2, CheckCircle2, ChevronRight, Play } from 'lucide-react';

interface OnboardingScreenProps {
  onComplete: () => void;
  onSkip: () => void;
}

const ONBOARDING_STEPS = [
  {
    step: 1,
    title: 'AI Meme Canvas & Drag Controls',
    tagline: 'STUDIO ENGINE',
    icon: ImageIcon,
    accentColor: 'from-[#4C9A2A] to-emerald-500',
    badgeColor: 'bg-[#4C9A2A]/20 text-[#4C9A2A] border-[#4C9A2A]/40',
    description: 'Drag text overlays, insert custom stickers, tweak Impact typography, font sizes, strokes, and instant aspect ratios.',
    bullets: [
      'Interactive drag & drop canvas overlay engine',
      'High-impact meme typography and filter presets',
      'Custom sticker catalog with Pepe, Doge & Wojak',
    ],
  },
  {
    step: 2,
    title: 'Magic Vision AI & Background Gen',
    tagline: 'MULTIMODAL AI',
    icon: Wand2,
    accentColor: 'from-amber-500 to-[#FFD700]',
    badgeColor: 'bg-amber-500/20 text-amber-600 dark:text-amber-400 border-amber-500/40',
    description: 'Describe any wild scene to render custom AI background templates, or analyze image context for viral auto-captions.',
    bullets: [
      'AI prompt background generation',
      'Tone-matched viral captions (Sarcastic, Gen Z, Tech)',
      'Multi-image vision context analyzer',
    ],
  },
  {
    step: 3,
    title: 'Viral Social Suite & Instant Export',
    tagline: 'GLOBAL DISTRIBUTION',
    icon: Share2,
    accentColor: 'from-[#9B30FF] to-purple-600',
    badgeColor: 'bg-[#9B30FF]/20 text-[#9B30FF] border-[#9B30FF]/40',
    description: 'One-click copy to clipboard, high quality PNG downloads, local saved library, and direct viral post shortcuts for X, Instagram & LinkedIn.',
    bullets: [
      'Optimized PNG export with optional watermark',
      'Local browser saved library for your creations',
      'Direct social media posting hub shortcuts',
    ],
  },
];

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ onComplete, onSkip }) => {
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const currentStep = ONBOARDING_STEPS[currentStepIndex];
  const IconComponent = currentStep.icon;

  const isLastStep = currentStepIndex === ONBOARDING_STEPS.length - 1;

  const handleNext = () => {
    if (isLastStep) {
      onComplete();
    } else {
      setCurrentStepIndex((prev) => prev + 1);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 relative z-20">
      <div className="max-w-xl w-full bg-[#1c1c1e] p-6 sm:p-8 rounded-3xl space-y-6 shadow-2xl border border-stone-800">
        
        {/* Header Progress Stepper */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {ONBOARDING_STEPS.map((s, idx) => (
              <div
                key={s.step}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === currentStepIndex
                    ? 'w-8 bg-[#4C9A2A]'
                    : idx < currentStepIndex
                    ? 'w-3 bg-amber-500'
                    : 'w-3 bg-stone-800'
                }`}
              />
            ))}
          </div>

          <button
            onClick={onSkip}
            className="text-xs font-bold text-stone-400 hover:text-white transition-colors"
          >
            Skip Intro
          </button>
        </div>

        {/* Step Badge & Icon */}
        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between">
            <span className={`text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full border ${currentStep.badgeColor}`}>
              {currentStep.tagline} • STEP {currentStep.step} OF 3
            </span>

            <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${currentStep.accentColor} p-0.5 shadow-lg flex items-center justify-center`}>
              <div className="w-full h-full bg-stone-950 rounded-[14px] flex items-center justify-center">
                <IconComponent className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            {currentStep.title}
          </h2>

          <p className="text-sm text-stone-300 font-medium leading-relaxed">
            {currentStep.description}
          </p>
        </div>

        {/* Bullet Points */}
        <div className="space-y-2.5 bg-stone-900/90 p-4 rounded-2xl border border-stone-800">
          {currentStep.bullets.map((bullet, idx) => (
            <div key={idx} className="flex items-center gap-2.5 text-xs font-bold text-stone-100">
              <CheckCircle2 className="w-4 h-4 text-[#4C9A2A] shrink-0" />
              <span>{bullet}</span>
            </div>
          ))}
        </div>

        {/* Controls Bar */}
        <div className="flex items-center justify-between pt-2">
          {currentStepIndex > 0 ? (
            <button
              onClick={() => setCurrentStepIndex((prev) => prev - 1)}
              className="px-4 py-2.5 rounded-xl text-xs font-bold text-stone-400 hover:text-white transition-colors"
            >
              Back
            </button>
          ) : (
            <div />
          )}

          <button
            onClick={handleNext}
            className="px-6 py-3 rounded-xl font-extrabold text-xs bg-[#4C9A2A] hover:bg-emerald-600 text-white shadow-md shadow-[#4C9A2A]/30 flex items-center gap-1.5 transition-all cursor-pointer active:scale-95"
          >
            <span>{isLastStep ? 'Launch Studio Engine' : 'Next Step'}</span>
            {isLastStep ? <Play className="w-3.5 h-3.5 fill-white" /> : <ChevronRight className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
};
