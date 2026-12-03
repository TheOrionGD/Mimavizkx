import React, { useState } from 'react';
import { Wand2, X, RefreshCw, Sparkles, Image as ImageIcon } from 'lucide-react';

interface AiImageModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectGeneratedImage: (imageUrl: string) => void;
}

export const AiImageModal: React.FC<AiImageModalProps> = ({
  isOpen,
  onClose,
  onSelectGeneratedImage,
}) => {
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState('1:1');
  const [loading, setLoading] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setLoading(true);
    setError(null);

    try {
      // Live AI Image Generation with offline fallback
      const { generateClientAiMemeImageAsync } = await import('../services/clientAiEngine');
      const imageUrl = await generateClientAiMemeImageAsync(prompt.trim(), aspectRatio);
      setGeneratedImage(imageUrl);
    } catch (err: any) {
      console.error('AI image generation error:', err);
      setError('Error generating AI image. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleApply = () => {
    if (generatedImage) {
      onSelectGeneratedImage(generatedImage);
      onClose();
    }
  };

  const PROMPT_IDEAS = [
    'A confused 19th-century oil painting gentleman looking at a smartphone',
    'A futuristic cyber dog wearing sunglasses looking disappointed',
    'A retro 80s synthwave cat sitting in front of code monitors',
    'A dramatic squirrel making a speech at a podium',
  ];

  return (
    <div id="ai-image-modal-overlay" className="fixed inset-0 z-[60] bg-slate-950/80 dark:bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div id="ai-image-modal" className="neu-glass bg-white dark:bg-[#111111] border border-slate-300 dark:border-white/10 text-slate-900 dark:text-stone-200 rounded-3xl max-w-xl w-full flex flex-col shadow-2xl overflow-hidden my-auto animate-in fade-in duration-200">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-stone-800 flex items-center justify-between bg-slate-100/90 dark:bg-stone-900/90 backdrop-blur-lg">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#9B30FF] to-[#4C9A2A] flex items-center justify-center text-stone-950 font-bold shadow-md shadow-[#9B30FF]/20">
              <Wand2 className="w-5 h-5 text-stone-950" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
                AI Meme Background Generator
              </h2>
              <p className="text-xs text-slate-500 dark:text-stone-400">Describe any robot, space, or cyber scene to create a brand new meme base image</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-500 dark:text-stone-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-stone-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 space-y-4 max-h-[75vh] overflow-y-auto pb-8">
          <div>
            <label className="text-xs font-black uppercase text-slate-500 dark:text-stone-300 mb-1.5 block">
              Describe the meme background scene:
            </label>
            <textarea
              rows={3}
              placeholder="e.g., A cybernetic robot in neon space suit looking dramatically at a glowing holographic matrix..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full bg-slate-50 dark:bg-stone-950 border border-slate-300 dark:border-stone-800 rounded-xl p-3 text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-[#4C9A2A] transition-colors resize-none"
            />
          </div>

          {/* Quick Idea Starters */}
          <div>
            <span className="text-xs font-bold text-slate-500 dark:text-stone-400 mb-1.5 block">Or click a prompt idea:</span>
            <div className="flex flex-wrap gap-1.5">
              {PROMPT_IDEAS.map((idea, i) => (
                <button
                  key={i}
                  onClick={() => setPrompt(idea)}
                  className="text-[11px] bg-slate-100 dark:bg-stone-900 hover:bg-slate-200 dark:hover:bg-stone-800 text-slate-800 dark:text-[#FFD700] px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-[#FFD700]/20 transition-colors text-left font-medium cursor-pointer"
                >
                  💡 {idea}
                </button>
              ))}
            </div>
          </div>

          {/* Aspect Ratio */}
          <div>
            <label className="text-xs font-black uppercase text-slate-500 dark:text-stone-300 mb-1.5 block">Aspect Ratio:</label>
            <div className="flex gap-2">
              {['1:1', '4:3', '16:9', '9:16'].map((ratio) => (
                <button
                  key={ratio}
                  onClick={() => setAspectRatio(ratio)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    aspectRatio === ratio
                      ? 'bg-[#4C9A2A] text-stone-950 shadow-md shadow-[#4C9A2A]/20 font-extrabold'
                      : 'bg-slate-100 dark:bg-stone-900 text-slate-600 dark:text-stone-400 border border-slate-200 dark:border-stone-800 hover:bg-slate-200 dark:hover:bg-stone-800'
                  }`}
                >
                  {ratio}
                </button>
              ))}
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <p className="text-xs text-rose-500 bg-rose-500/10 p-2.5 rounded-xl border border-rose-500/20 font-bold">
              {error}
            </p>
          )}

          {/* Generated Image Preview */}
          {generatedImage && (
            <div className="mt-4 p-3 bg-slate-100 dark:bg-stone-950 rounded-2xl border border-slate-200 dark:border-stone-800 text-center space-y-3">
              <img
                src={generatedImage}
                alt="AI Generated Background"
                className="max-h-60 mx-auto rounded-xl shadow-md object-contain"
                referrerPolicy="no-referrer"
              />
              <button
                onClick={handleApply}
                className="w-full py-2.5 rounded-xl font-black text-xs bg-[#4C9A2A] hover:bg-emerald-600 text-stone-950 flex items-center justify-center gap-2 transition-all shadow-md shadow-[#4C9A2A]/20 cursor-pointer active:scale-95"
              >
                <ImageIcon className="w-4 h-4" />
                Use This Image in Meme Editor
              </button>
            </div>
          )}

          {/* Action Button */}
          {!generatedImage && (
            <button
              onClick={handleGenerate}
              disabled={loading || !prompt.trim()}
              className="w-full py-3 rounded-xl font-black text-xs sm:text-sm bg-gradient-to-r from-[#9B30FF] via-[#4C9A2A] to-[#FFD700] hover:opacity-95 text-stone-950 shadow-lg shadow-[#9B30FF]/25 flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-95 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-stone-950" />
                  <span>Gemini Image AI generating...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-stone-950 fill-stone-950" />
                  <span>Generate Meme Image</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
