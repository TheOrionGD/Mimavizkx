import React, { useState } from 'react';
import { Wand2, X, RefreshCw, Sparkles, Image as ImageIcon } from 'lucide-react';

interface AiImageModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectImage: (imageUrl: string) => void;
}

export const AiImageModal: React.FC<AiImageModalProps> = ({
  isOpen,
  onClose,
  onSelectImage,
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
      const response = await fetch('/api/generate-ai-meme-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: prompt.trim(),
          aspectRatio,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate AI meme background');
      }

      setGeneratedImage(data.imageUrl);
    } catch (err: any) {
      console.error('AI image generation error:', err);
      setError(err.message || 'Error generating image with Gemini AI.');
    } finally {
      setLoading(false);
    }
  };

  const handleApply = () => {
    if (generatedImage) {
      onSelectImage(generatedImage);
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
    <div id="ai-image-modal-overlay" className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div id="ai-image-modal" className="glass-modal rounded-2xl max-w-xl w-full flex flex-col shadow-2xl overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-stone-800 flex items-center justify-between bg-stone-900/90 backdrop-blur-lg">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#9B30FF] to-[#4C9A2A] flex items-center justify-center text-stone-950 font-bold shadow-md shadow-[#9B30FF]/20">
              <Wand2 className="w-5 h-5 text-stone-950" />
            </div>
            <div>
              <h2 className="text-lg font-black text-[#E0E0E0] flex items-center gap-2">
                AI Meme Background Generator
              </h2>
              <p className="text-xs text-stone-400">Describe any robot, space, or cyber scene to create a brand new meme base image</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-stone-400 hover:text-white hover:bg-stone-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 space-y-4">
          <div>
            <label className="text-xs font-bold text-stone-300 mb-1.5 block">
              Describe the meme background scene:
            </label>
            <textarea
              rows={3}
              placeholder="e.g., A cybernetic robot in neon space suit looking dramatically at a glowing holographic matrix..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full bg-stone-950 border border-stone-800 rounded-xl p-3 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-[#4C9A2A] transition-colors resize-none"
            />
          </div>

          {/* Quick Idea Starters */}
          <div>
            <span className="text-[11px] font-bold text-stone-400 mb-1.5 block">Or click a prompt idea:</span>
            <div className="flex flex-wrap gap-1.5">
              {PROMPT_IDEAS.map((idea, i) => (
                <button
                  key={i}
                  onClick={() => setPrompt(idea)}
                  className="text-[11px] bg-stone-900/90 hover:bg-stone-800 text-[#FFD700] px-2.5 py-1 rounded-lg border border-[#FFD700]/20 transition-colors text-left font-medium"
                >
                  💡 {idea}
                </button>
              ))}
            </div>
          </div>

          {/* Aspect Ratio */}
          <div>
            <label className="text-xs font-bold text-stone-300 mb-1.5 block">Aspect Ratio:</label>
            <div className="flex gap-2">
              {['1:1', '4:3', '16:9', '9:16'].map((ratio) => (
                <button
                  key={ratio}
                  onClick={() => setAspectRatio(ratio)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    aspectRatio === ratio
                      ? 'bg-[#4C9A2A] text-stone-950 shadow-md shadow-[#4C9A2A]/20'
                      : 'bg-stone-900 text-stone-400 hover:bg-stone-800'
                  }`}
                >
                  {ratio}
                </button>
              ))}
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <p className="text-xs text-rose-400 bg-rose-500/10 p-2.5 rounded-lg border border-rose-500/20">
              {error}
            </p>
          )}

          {/* Generated Image Preview */}
          {generatedImage && (
            <div className="mt-4 p-3 bg-stone-950 rounded-xl border border-stone-800 text-center space-y-3">
              <img
                src={generatedImage}
                alt="AI Generated Background"
                className="max-h-60 mx-auto rounded-lg shadow-md object-contain"
                referrerPolicy="no-referrer"
              />
              <button
                onClick={handleApply}
                className="w-full py-2.5 rounded-xl font-black text-xs bg-[#4C9A2A] hover:bg-emerald-400 text-stone-950 flex items-center justify-center gap-2 transition-all shadow-md shadow-[#4C9A2A]/20"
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
              className="w-full py-3 rounded-xl font-black text-sm bg-gradient-to-r from-[#9B30FF] via-[#4C9A2A] to-[#FFD700] hover:opacity-95 text-stone-950 shadow-lg shadow-[#9B30FF]/25 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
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
