import React, { useState } from 'react';
import { Sparkles, X, RefreshCw, Check, Zap, MessageSquare, Lightbulb, AlertCircle } from 'lucide-react';
import { CaptionSuggestion } from '../types';
import { TONE_OPTIONS } from '../data/templates';

interface MagicCaptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageUrl: string;
  onApplyCaptions: (topText: string, bottomText: string) => void;
}

export const MagicCaptionModal: React.FC<MagicCaptionModalProps> = ({
  isOpen,
  onClose,
  imageUrl,
  onApplyCaptions,
}) => {
  const [selectedTone, setSelectedTone] = useState<string>(TONE_OPTIONS[0].id);
  const [customContext, setCustomContext] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [captions, setCaptions] = useState<CaptionSuggestion[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  if (!isOpen) return null;

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);

    try {
      const { generateClientMagicCaptions, imageUrlToBase64 } = await import('../services/clientAiEngine');

      // Try to pass the actual meme image to Gemini for real multimodal analysis
      let imageBase64: string | undefined;
      let imageMimeType: string | undefined;

      if (imageUrl) {
        try {
          const imgData = await imageUrlToBase64(imageUrl);
          imageBase64 = imgData.base64;
          imageMimeType = imgData.mimeType;
        } catch {
          // Image fetch may fail due to CORS — Gemini will still work text-only
          console.warn('Could not convert image to base64, generating text-only captions');
        }
      }

      const generated = await generateClientMagicCaptions(
        selectedTone,
        customContext.trim(),
        imageBase64,
        imageMimeType
      );
      setCaptions(generated);
    } catch (err: any) {
      console.error('Magic caption error:', err);
      setError(`AI caption generation failed: ${err.message || 'Unknown error'}. Check your API key and internet connection.`);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectCaption = (item: CaptionSuggestion) => {
    onApplyCaptions(item.topText, item.bottomText);
    onClose();
  };

  const handleCopyCaption = (item: CaptionSuggestion, idx: number) => {
    const fullText = `${item.topText}\n${item.bottomText}`;
    navigator.clipboard.writeText(fullText);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  return (
    <div id="magic-caption-modal-overlay" className="fixed inset-0 z-[60] bg-slate-950/80 dark:bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div id="magic-caption-modal" className="neu-glass bg-white dark:bg-[#111111] border border-slate-300 dark:border-white/10 text-slate-900 dark:text-stone-200 rounded-3xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden my-auto animate-in fade-in duration-200">
        
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-stone-800 flex items-center justify-between bg-slate-100/90 dark:bg-stone-900/90 backdrop-blur-lg">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FFD700] to-[#4C9A2A] flex items-center justify-center text-stone-950 font-extrabold shadow-lg shadow-[#4C9A2A]/20">
              <Sparkles className="w-5 h-5 fill-stone-950 text-stone-950" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
                Magic Vision AI Engine
              </h2>
              <p className="text-xs text-slate-500 dark:text-stone-400">Gemini analyzes visual details & creates 5 viral meme captions</p>
            </div>
          </div>
          <button
            id="btn-close-magic-modal"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-500 dark:text-stone-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-stone-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 flex-1 custom-scrollbar pb-10">
          
          {/* Top Preview & Settings */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 bg-slate-100/80 dark:bg-stone-950/70 p-3.5 rounded-2xl border border-slate-200 dark:border-stone-800">
            {/* Image Preview */}
            <div className="sm:col-span-1 flex flex-col items-center justify-center bg-white dark:bg-stone-900/80 rounded-xl p-2 border border-slate-200 dark:border-stone-800">
              <img
                src={imageUrl}
                alt="Target meme image"
                className="max-h-24 sm:max-h-36 object-contain rounded-md shadow-sm"
                referrerPolicy="no-referrer"
              />
              <span className="text-[10px] sm:text-[11px] text-slate-500 dark:text-stone-400 mt-1 font-semibold">Target Image</span>
            </div>

            {/* Custom Options */}
            <div className="sm:col-span-2 space-y-3 flex flex-col justify-between">
              <div>
                <label className="text-xs font-black uppercase text-slate-500 dark:text-stone-300 mb-1.5 flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-[#FFD700] shrink-0" />
                  <span>Select Humor Vibe / Tone</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                  {TONE_OPTIONS.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setSelectedTone(t.id)}
                      className={`text-left px-2.5 py-1.5 rounded-xl text-xs font-semibold transition-all truncate cursor-pointer ${
                        selectedTone === t.id
                          ? 'bg-[#4C9A2A] text-stone-950 font-extrabold shadow-md shadow-[#4C9A2A]/20'
                          : 'bg-white dark:bg-stone-900 text-slate-700 dark:text-stone-300 hover:bg-slate-200 dark:hover:bg-stone-800 border border-slate-200 dark:border-stone-800'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-500 dark:text-stone-400 mb-1 block">
                  Optional Topic / Context Hint:
                </label>
                <input
                  type="text"
                  placeholder="e.g. Work deadline, Monday morning..."
                  value={customContext}
                  onChange={(e) => setCustomContext(e.target.value)}
                  className="w-full bg-white dark:bg-stone-900 border border-slate-300 dark:border-stone-700 rounded-xl px-3 py-1.5 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-[#4C9A2A]"
                />
              </div>

              <button
                onClick={handleGenerate}
                disabled={loading}
                className="w-full py-2.5 px-4 rounded-xl font-black text-xs bg-gradient-to-r from-[#FFD700] to-[#4C9A2A] hover:opacity-95 text-stone-950 shadow-md flex items-center justify-center gap-2 active:scale-95 transition-all cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-stone-950" />
                    <span>Analyzing & Generating...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 fill-stone-950" />
                    <span>Generate AI Captions</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Feedback error notice */}
          {error && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-xs font-bold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Captions Results */}
          {captions.length > 0 && (
            <div className="space-y-3">
              <span className="text-xs font-black uppercase text-slate-500 dark:text-stone-400 block">
                Suggested Viral Captions (Click to Apply)
              </span>

              <div className="space-y-2.5">
                {captions.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-slate-50 dark:bg-stone-900 border border-slate-200 dark:border-stone-800 hover:border-[#4C9A2A] transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 group shadow-sm"
                  >
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-[#4C9A2A]/20 text-[#4C9A2A] border border-[#4C9A2A]/40">
                          {item.tone}
                        </span>
                        <span className="text-[11px] text-slate-500 dark:text-stone-400 font-medium">{item.explanation}</span>
                      </div>
                      <div className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white font-impact tracking-wide">
                        TOP: {item.topText}
                      </div>
                      <div className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white font-impact tracking-wide">
                        BOTTOM: {item.bottomText}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => handleCopyCaption(item, idx)}
                        className="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-200 dark:bg-stone-800 hover:bg-slate-300 dark:hover:bg-stone-700 text-slate-800 dark:text-stone-200 transition-colors"
                      >
                        {copiedIdx === idx ? 'Copied!' : 'Copy'}
                      </button>

                      <button
                        onClick={() => handleSelectCaption(item)}
                        className="px-4 py-1.5 rounded-xl text-xs font-extrabold bg-[#4C9A2A] hover:bg-emerald-600 text-stone-950 shadow-md flex items-center gap-1 active:scale-95 transition-all cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Apply</span>
                      </button>
                    </div>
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
