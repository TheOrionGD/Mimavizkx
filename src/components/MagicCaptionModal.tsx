import React, { useState } from 'react';
import { Sparkles, X, RefreshCw, Check, Zap, MessageSquare, Lightbulb, AlertCircle } from 'lucide-react';
import { CaptionSuggestion } from '../types';
import { TONE_OPTIONS } from '../data/templates';

interface MagicCaptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageUrl: string;
  onApplyCaption: (topText: string, bottomText: string) => void;
}

export const MagicCaptionModal: React.FC<MagicCaptionModalProps> = ({
  isOpen,
  onClose,
  imageUrl,
  onApplyCaption,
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
      const response = await fetch('/api/magic-caption', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          image: imageUrl,
          tone: selectedTone,
          context: customContext.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.fallbackCaptions) {
          setCaptions(data.fallbackCaptions);
          setError('AI service limit reached; displaying fallback hilarity options!');
        } else {
          throw new Error(data.error || 'Failed to fetch AI captions');
        }
      } else if (data.captions && Array.isArray(data.captions)) {
        setCaptions(data.captions);
      } else {
        throw new Error('Invalid response structure from server');
      }
    } catch (err: any) {
      console.error('Magic caption error:', err);
      setError(err.message || 'Error reaching Magic Caption AI server.');
      // Provide instant backup captions so user is never stranded
      setCaptions([
        {
          topText: 'WHEN THE CODE FINALLY RUNS',
          bottomText: 'WITHOUT ANY SYNTAX ERRORS',
          tone: 'Relatable',
          explanation: 'Triumphant coding victory',
        },
        {
          topText: 'ME: JUST ONE MORE MINUTE',
          bottomText: '3 HOURS LATER:',
          tone: 'Sarcastic',
          explanation: 'Classic time-management struggle',
        },
        {
          topText: 'NO THOUGHTS',
          bottomText: 'HEAD EMPTY',
          tone: 'Absurd',
          explanation: 'Relatable blank-stare humor',
        },
        {
          topText: 'EXPECTATION',
          bottomText: 'VS REALITY',
          tone: 'Classic',
          explanation: 'Universal comparison format',
        },
        {
          topText: 'ME LOOKING AT THIS',
          bottomText: 'ABSOLUTE PERFECTION',
          tone: 'Wholesome',
          explanation: 'Pure positive appreciation',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectCaption = (item: CaptionSuggestion) => {
    onApplyCaption(item.topText, item.bottomText);
    onClose();
  };

  const handleCopy = (e: React.MouseEvent, item: CaptionSuggestion, idx: number) => {
    e.stopPropagation();
    const fullText = `${item.topText}\n${item.bottomText}`;
    navigator.clipboard.writeText(fullText);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  return (
    <div id="magic-caption-modal-overlay" className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div id="magic-caption-modal" className="glass-modal rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-200">
        
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-stone-800 flex items-center justify-between bg-stone-900/90 backdrop-blur-lg">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FFD700] to-[#4C9A2A] flex items-center justify-center text-stone-950 font-extrabold shadow-lg shadow-[#4C9A2A]/20">
              <Sparkles className="w-5 h-5 fill-stone-950 text-stone-950" />
            </div>
            <div>
              <h2 className="text-lg font-black text-[#E0E0E0] flex items-center gap-2">
                Magic Vision AI Engine
              </h2>
              <p className="text-xs text-stone-400">Gemini analyzes visual details & creates 5 viral meme captions</p>
            </div>
          </div>
          <button
            id="btn-close-magic-modal"
            onClick={onClose}
            className="p-2 rounded-lg text-stone-400 hover:text-white hover:bg-stone-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 flex-1 custom-scrollbar">
          
          {/* Top Preview & Settings */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 bg-stone-950/70 p-3 sm:p-3.5 rounded-xl border border-stone-800">
            {/* Image Preview */}
            <div className="sm:col-span-1 flex flex-col items-center justify-center bg-stone-900/80 rounded-lg p-2 border border-stone-800">
              <img
                src={imageUrl}
                alt="Target meme image"
                className="max-h-24 sm:max-h-36 object-contain rounded-md shadow-sm"
                referrerPolicy="no-referrer"
              />
              <span className="text-[10px] sm:text-[11px] text-stone-400 mt-1 font-medium">Target Image</span>
            </div>

            {/* Custom Options */}
            <div className="sm:col-span-2 space-y-3 flex flex-col justify-between">
              <div>
                <label className="text-xs font-bold text-stone-300 mb-1.5 flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-[#FFD700] shrink-0" />
                  <span>Select Humor Vibe / Tone</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                  {TONE_OPTIONS.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setSelectedTone(t.id)}
                      className={`text-left px-2 sm:px-2.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold transition-all truncate ${
                        selectedTone === t.id
                          ? 'bg-[#4C9A2A] text-stone-950 font-bold shadow-md shadow-[#4C9A2A]/20'
                          : 'bg-stone-900 text-stone-300 hover:bg-stone-800'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-stone-300 mb-1 flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-[#9B30FF]" />
                  Optional Scene Context / Keyword
                </label>
                <input
                  type="text"
                  placeholder="e.g., Mondays at work, my cat stealing food, coding bug..."
                  value={customContext}
                  onChange={(e) => setCustomContext(e.target.value)}
                  className="w-full bg-stone-900 border border-stone-800 rounded-lg px-3 py-2 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-[#4C9A2A] transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Action Button */}
          <div className="flex justify-center">
            <button
              id="btn-generate-magic-captions"
              onClick={handleGenerate}
              disabled={loading}
              className="w-full sm:w-auto px-6 py-3 rounded-xl font-black text-sm bg-gradient-to-r from-[#4C9A2A] via-[#FFD700] to-[#9B30FF] text-stone-950 shadow-lg shadow-[#4C9A2A]/20 flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-stone-950" />
                  <span>Gemini Vision Analyzing Image...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 fill-stone-950 text-stone-950" />
                  <span>{captions.length > 0 ? 'Regenerate 5 New Captions' : 'Analyze & Suggest 5 Captions'}</span>
                </>
              )}
            </button>
          </div>

          {/* Error / Alert notice if any */}
          {error && (
            <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl flex items-start gap-2.5 text-xs text-amber-200">
              <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Caption Suggestions List */}
          {captions.length > 0 && (
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Lightbulb className="w-4 h-4 text-amber-400" />
                  Click any caption to instantly overlay on your meme:
                </h3>
                <span className="text-[11px] text-amber-400 font-semibold">{captions.length} Options Generated</span>
              </div>

              <div className="space-y-2.5">
                {captions.map((item, idx) => (
                  <div
                    key={idx}
                    id={`caption-suggestion-card-${idx}`}
                    onClick={() => handleSelectCaption(item)}
                    className="group bg-slate-950 hover:bg-slate-800/90 border border-slate-800 hover:border-amber-500/50 rounded-xl p-3.5 transition-all cursor-pointer relative shadow-md hover:shadow-amber-500/10 flex flex-col gap-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md bg-purple-500/20 text-purple-300 border border-purple-500/30">
                        {item.tone || 'Funny'}
                      </span>

                      <button
                        onClick={(e) => handleCopy(e, item, idx)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 bg-slate-800 hover:bg-slate-700 rounded-md text-slate-300 text-xs flex items-center gap-1"
                        title="Copy text"
                      >
                        {copiedIdx === idx ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-[10px] text-emerald-400">Copied</span>
                          </>
                        ) : (
                          <span className="text-[10px]">Copy Text</span>
                        )}
                      </button>
                    </div>

                    <div className="font-impact text-center space-y-1 my-1 tracking-wide">
                      <div className="text-amber-300 text-sm sm:text-base drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] uppercase">
                        {item.topText}
                      </div>
                      {item.bottomText && (
                        <div className="text-white text-sm sm:text-base drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] uppercase">
                          {item.bottomText}
                        </div>
                      )}
                    </div>

                    <p className="text-[11px] text-slate-400 italic border-t border-slate-800/80 pt-1.5 flex items-center justify-between">
                      <span>💡 {item.explanation}</span>
                      <span className="text-[10px] text-amber-400/80 font-semibold group-hover:translate-x-1 transition-transform">
                        Apply &rarr;
                      </span>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Initial State Helper */}
          {!loading && captions.length === 0 && (
            <div className="text-center py-8 text-slate-500 space-y-2">
              <Sparkles className="w-8 h-8 text-amber-400/40 mx-auto" />
              <p className="text-sm">Click "Analyze & Suggest 5 Captions" to have Gemini create custom meme jokes tailored to your image.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
