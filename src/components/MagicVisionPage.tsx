import React, { useState } from 'react';
import { Sparkles, Wand2, Send, RefreshCw, AlertCircle, ArrowLeft } from 'lucide-react';

interface MagicVisionPageProps {
  onApplyCaptions: (top: string, bottom: string) => void;
  onNavigateStudio: () => void;
}

const MEME_TONES = [
  { id: 'sarcastic', name: 'Sarcastic & Witty', icon: '😏', desc: 'Sharp ironic humor & dry observations' },
  { id: 'genz', name: 'Gen Z Brainrot', icon: '💀', desc: 'No cap, real ones only, fr fr vibes' },
  { id: 'crypto', name: 'Crypto & Tech Bro', icon: '🚀', desc: 'To the moon, WAGMI, AI disruption' },
  { id: 'wholesome', name: 'Wholesome Meme', icon: '🐶', desc: 'Heartwarming, relatable & friendly' },
];

export const MagicVisionPage: React.FC<MagicVisionPageProps> = ({
  onApplyCaptions,
  onNavigateStudio,
}) => {
  const [topic, setTopic] = useState<string>('');
  const [selectedTone, setSelectedTone] = useState<string>('sarcastic');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generatedCaptions, setGeneratedCaptions] = useState<{ top: string; bottom: string }[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!topic.trim() && generatedCaptions.length === 0) {
      // allow empty topic for random generation
    }
    setIsGenerating(true);
    setError(null);

    try {
      const { generateMagicVisionCaptions } = await import('../services/clientAiEngine');
      const results = await generateMagicVisionCaptions(topic.trim(), selectedTone);
      setGeneratedCaptions(results);
    } catch (err: any) {
      console.error('Magic Vision generation error:', err);
      setError(`AI generation failed: ${err.message || 'Unknown error'}. Check your internet and API key.`);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleGenerate();
  };

  return (
    <div id="magic-vision-page" className="max-w-4xl mx-auto px-4 py-6 space-y-6">

      {/* Back Button */}
      <button
        onClick={onNavigateStudio}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-200 hover:text-white text-xs font-black transition-all cursor-pointer active:scale-95 shadow-sm"
      >
        <ArrowLeft className="w-4 h-4 text-[#4C9A2A]" />
        <span>Back to Studio</span>
      </button>

      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#9B30FF]/20 text-[#9B30FF] border border-[#9B30FF]/40 text-xs font-black uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 fill-[#9B30FF]" />
          <span>MAGIC VISION AI STUDIO</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          AI Meme Caption Generator
        </h1>

        <p className="text-xs sm:text-sm text-stone-300 max-w-lg mx-auto font-medium">
          Powered by Gemini 2.0 Flash. Enter any topic and select a humor tone to get real AI-generated viral meme captions instantly.
        </p>
      </div>

      {/* Tone Selection Grid */}
      <div className="space-y-3">
        <label className="text-xs font-black uppercase tracking-wider text-stone-400">
          1. Choose Humor Persona Tone
        </label>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {MEME_TONES.map((tone) => (
            <button
              key={tone.id}
              onClick={() => setSelectedTone(tone.id)}
              className={`p-3.5 rounded-2xl text-left border transition-all cursor-pointer ${
                selectedTone === tone.id
                  ? 'border-[#9B30FF] bg-[#9B30FF]/15 shadow-md shadow-[#9B30FF]/20'
                  : 'bg-stone-900/60 border-stone-800 hover:border-stone-700'
              }`}
            >
              <span className="text-2xl block mb-1">{tone.icon}</span>
              <div className={`text-xs font-extrabold ${selectedTone === tone.id ? 'text-[#9B30FF]' : 'text-white'}`}>{tone.name}</div>
              <p className="text-[10px] text-stone-400 mt-0.5">{tone.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Topic Prompt Input */}
      <div className="space-y-3">
        <label className="text-xs font-black uppercase tracking-wider text-stone-400">
          2. Enter Scenario or Topic (optional — leave blank for random)
        </label>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="e.g. Remote work meetings, Monday mornings, AI replacing jobs..."
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-stone-950 border border-stone-800 rounded-2xl px-4 py-3 text-xs sm:text-sm text-white placeholder-stone-500 focus:outline-none focus:border-[#9B30FF] transition-colors"
          />

          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="px-6 py-3 rounded-2xl font-black text-xs sm:text-sm bg-[#9B30FF] hover:bg-purple-600 text-white shadow-lg shadow-[#9B30FF]/30 flex items-center justify-center gap-2 active:scale-95 transition-all cursor-pointer disabled:opacity-50 whitespace-nowrap"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Generating...</span>
              </>
            ) : (
              <>
                <Wand2 className="w-4 h-4" />
                <span>Generate Captions</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div className="flex items-start gap-2 bg-rose-950/60 p-3 rounded-xl border border-rose-800/80 text-rose-300 text-xs">
          <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* Empty State — Show Call to Action */}
      {generatedCaptions.length === 0 && !isGenerating && !error && (
        <div className="text-center py-16 border border-dashed border-stone-800 rounded-3xl space-y-4">
          <div className="text-4xl">🤖</div>
          <p className="text-stone-400 text-sm font-semibold">Enter a topic above and click <strong className="text-white">Generate Captions</strong></p>
          <p className="text-stone-500 text-xs">Gemini AI will create 3 unique viral meme caption pairs for you</p>
        </div>
      )}

      {/* Generated Captions Showcase */}
      {generatedCaptions.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-black uppercase tracking-wider text-stone-400">
              3. AI Generated Meme Ideas ✨
            </label>
            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="text-[11px] font-bold text-[#9B30FF] hover:text-purple-400 flex items-center gap-1 transition-colors disabled:opacity-50"
            >
              <RefreshCw className="w-3 h-3" />
              Regenerate
            </button>
          </div>

          <div className="space-y-3">
            {generatedCaptions.map((cap, idx) => (
              <div
                key={idx}
                className="bg-stone-900/60 p-4 rounded-2xl border border-stone-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-sm hover:border-[#4C9A2A] transition-all"
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-[#9B30FF]/20 text-[#9B30FF] border border-[#9B30FF]/30">
                      Option #{idx + 1}
                    </span>
                  </div>
                  <div className="text-xs sm:text-sm font-extrabold text-[#FFD700] font-impact tracking-wide uppercase">
                    ▲ {cap.top}
                  </div>
                  <div className="text-xs sm:text-sm font-extrabold text-white font-impact tracking-wide uppercase">
                    ▼ {cap.bottom}
                  </div>
                </div>

                <button
                  onClick={() => {
                    onApplyCaptions(cap.top, cap.bottom);
                    onNavigateStudio();
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-extrabold bg-[#4C9A2A] hover:bg-emerald-600 text-stone-950 flex items-center gap-1.5 shadow-md active:scale-95 transition-all cursor-pointer whitespace-nowrap"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Apply to Studio</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
