import React, { useState } from 'react';
import {
  Sparkles,
  Download,
  Copy,
  Type,
  Smile,
  Sliders,
  Plus,
  Trash2,
  RotateCcw,
  Check,
  Bookmark,
  Share2,
  Wand2,
  Palette,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  ExternalLink,
  Globe,
  Send,
} from 'lucide-react';
import { FONT_FAMILIES, STICKER_LIST } from '../data/templates';
import {
  CustomTextNode,
  StickerNode,
  FilterPreset,
  AspectRatio,
  AiSocialAnalysisResponse,
  SocialCaption,
} from '../types';

import {
  InstagramIcon,
  LinkedInIcon,
  FacebookIcon,
  YoutubeIcon,
  XIcon,
} from './SocialIcons';
import { shareNativeMeme, triggerNativeHaptic } from '../utils/nativeMobile';

const SOCIAL_PLATFORMS = [
  {
    id: 'instagram',
    name: 'Instagram',
    icon: InstagramIcon,
    color: 'from-purple-600 via-pink-600 to-amber-500',
    borderColor: 'border-pink-500/40 hover:border-pink-500',
    textColor: 'text-pink-400 group-hover:text-pink-300',
    domains: [
      { label: 'instagram.com', url: 'https://www.instagram.com/' },
      { label: 'instagram.in', url: 'https://www.instagram.in/' },
    ],
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    icon: LinkedInIcon,
    color: 'from-blue-700 to-blue-500',
    borderColor: 'border-blue-500/40 hover:border-blue-500',
    textColor: 'text-blue-400 group-hover:text-blue-300',
    domains: [
      { label: 'linkedin.com', url: 'https://www.linkedin.com/feed/' },
      { label: 'linkedin.in', url: 'https://www.linkedin.in/feed/' },
    ],
  },
  {
    id: 'facebook',
    name: 'Facebook',
    icon: FacebookIcon,
    color: 'from-blue-800 via-blue-600 to-indigo-600',
    borderColor: 'border-blue-600/40 hover:border-blue-600',
    textColor: 'text-blue-400 group-hover:text-blue-300',
    domains: [
      { label: 'facebook.com', url: 'https://www.facebook.com/' },
      { label: 'facebook.in', url: 'https://www.facebook.in/' },
    ],
  },
  {
    id: 'youtube',
    name: 'YouTube',
    icon: YoutubeIcon,
    color: 'from-red-700 to-rose-600',
    borderColor: 'border-red-500/40 hover:border-red-500',
    textColor: 'text-red-400 group-hover:text-red-300',
    domains: [
      { label: 'youtube.com', url: 'https://www.youtube.com/upload' },
      { label: 'youtube.in', url: 'https://www.youtube.in/upload' },
    ],
  },
  {
    id: 'x-twitter',
    name: 'X',
    icon: XIcon,
    color: 'from-stone-800 to-stone-900',
    borderColor: 'border-stone-700 hover:border-stone-500',
    textColor: 'text-stone-300 group-hover:text-white',
    domains: [
      { label: 'x.com', url: 'https://x.com/intent/post' },
      { label: 'twitter.com', url: 'https://twitter.com/intent/tweet' },
    ],
  },
];

interface MemeEditorControlsProps {
  imageUrl: string;
  getExportedImage?: () => string;
  topText: string;
  setTopText: (val: string) => void;
  bottomText: string;
  setBottomText: (val: string) => void;
  fontSize: number;
  setFontSize: (val: number) => void;
  textColor: string;
  setTextColor: (val: string) => void;
  strokeColor: string;
  setStrokeColor: (val: string) => void;
  strokeWidth: number;
  setStrokeWidth: (val: number) => void;
  fontFamily: string;
  setFontFamily: (val: string) => void;
  isUppercase: boolean;
  setIsUppercase: (val: boolean) => void;
  filterPreset: FilterPreset;
  setFilterPreset: (preset: FilterPreset) => void;
  aspectRatio: AspectRatio;
  setAspectRatio: (ratio: AspectRatio) => void;
  customTextNodes: CustomTextNode[];
  setCustomTextNodes: React.Dispatch<React.SetStateAction<CustomTextNode[]>>;
  stickers: StickerNode[];
  setStickers: React.Dispatch<React.SetStateAction<StickerNode[]>>;
  showWatermark: boolean;
  setShowWatermark: (val: boolean) => void;
  onOpenMagicCaption: () => void;
  onDownload: () => void;
  onCopyClipboard: () => void;
  onSaveMeme: () => void;
  onReset: () => void;
  selectedElementId: string | null;
}

export const MemeEditorControls: React.FC<MemeEditorControlsProps> = ({
  imageUrl,
  getExportedImage,
  topText,
  setTopText,
  bottomText,
  setBottomText,
  fontSize,
  setFontSize,
  textColor,
  setTextColor,
  strokeColor,
  setStrokeColor,
  strokeWidth,
  setStrokeWidth,
  fontFamily,
  setFontFamily,
  isUppercase,
  setIsUppercase,
  filterPreset,
  setFilterPreset,
  aspectRatio,
  setAspectRatio,
  customTextNodes,
  setCustomTextNodes,
  stickers,
  setStickers,
  showWatermark,
  setShowWatermark,
  onOpenMagicCaption,
  onDownload,
  onCopyClipboard,
  onSaveMeme,
  onReset,
  selectedElementId,
}) => {
  const [activeTab, setActiveTab] = useState<'social' | 'text' | 'stickers' | 'filters'>('social');
  const [copiedToast, setCopiedToast] = useState(false);
  const [savedToast, setSavedToast] = useState(false);
  const [captionCopiedIdx, setCaptionCopiedIdx] = useState<number | null>(null);

  // Social Captions & Aesthetic AI State
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AiSocialAnalysisResponse | null>(null);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [generationsLeft, setGenerationsLeft] = useState<number>(3);
  const [socialToast, setSocialToast] = useState<string | null>(null);
  const [domainTld, setDomainTld] = useState<'.com' | '.in'>('.com');

  const handleQuickPostRedirect = (platformName: string, domainUrl: string, domainLabel: string) => {
    // 1. Auto Download High Resolution Meme
    onDownload();

    // 2. Auto Copy Caption & Hashtags
    const textToCopy =
      analysisResult?.captions?.[0]?.caption ||
      `${topText} ${bottomText} #Mimavizkx #AIMeme #Viral`.trim();
    if (textToCopy) {
      navigator.clipboard.writeText(textToCopy);
    }

    // 3. Trigger User Feedback
    setSocialToast(`🚀 High-Res Image Downloaded & Caption Copied! Redirecting to ${platformName} (${domainLabel})...`);
    setTimeout(() => setSocialToast(null), 5000);

    // 4. Open Social Media Domain in New Tab for direct user posting
    setTimeout(() => {
      window.open(domainUrl, '_blank', 'noopener,noreferrer');
    }, 350);
  };

  const handleCopy = () => {
    onCopyClipboard();
    setCopiedToast(true);
    setTimeout(() => setCopiedToast(false), 2000);
  };

  const handleSave = () => {
    triggerNativeHaptic('selection');
    onSaveMeme();
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2000);
  };

  const handleNativeShare = async () => {
    triggerNativeHaptic('medium');
    const imageToShare = getExportedImage ? getExportedImage() : imageUrl;
    await shareNativeMeme(
      'Vis Mimavizkx Meme',
      `Check out this meme: "${topText} ${bottomText}"`,
      imageToShare
    );
  };

  const handleCopyCaptionText = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCaptionCopiedIdx(index);
    setTimeout(() => setCaptionCopiedIdx(null), 2000);
  };

  // Analyze Meme with Gemini API for 3 Social Captions + Aesthetic Recommendations
  const handleAnalyzeForSocialCaptions = async () => {
    setIsAnalyzing(true);
    setAnalysisError(null);

    try {
      const { generateClientSocialAnalysis, imageUrlToBase64 } = await import('../services/clientAiEngine');

      // Try to pass the actual image to Gemini for real image-aware analysis
      let imageBase64: string | undefined;
      let imageMimeType: string | undefined;

      if (imageUrl) {
        try {
          const imgData = await imageUrlToBase64(imageUrl);
          imageBase64 = imgData.base64;
          imageMimeType = imgData.mimeType;
        } catch {
          console.warn('Could not convert image to base64, analyzing text only');
        }
      }

      const data = await generateClientSocialAnalysis(topText, bottomText, imageBase64, imageMimeType);
      setAnalysisResult(data);
      if (data.generationsLeft !== undefined) {
        setGenerationsLeft(data.generationsLeft);
      }
    } catch (err: any) {
      console.error('Social Analysis error:', err);
      setAnalysisError(`AI analysis failed: ${err.message || 'Unknown error'}. Check your internet connection.`);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleApplyColorPalette = (txtColor: string, strkColor: string) => {
    setTextColor(txtColor);
    setStrokeColor(strkColor);
  };

  const handleApplyFont = (fontVal: string) => {
    setFontFamily(fontVal);
  };

  const handleApplyCaptionToMeme = (captionText: string, hookText: string) => {
    // If hook is short, put hook on top and caption snippet on bottom
    if (hookText && hookText.length > 3) {
      setTopText(hookText);
      const cleanBottom = captionText
        .replace(hookText, '')
        .replace(/#\w+/g, '')
        .trim();
      setBottomText(cleanBottom.slice(0, 80) || 'VIRAL MIMAVIZKX ENERGY');
    } else {
      setTopText(captionText.slice(0, 50));
      setBottomText(captionText.slice(50, 100));
    }
  };

  const handleApplyFullAiAesthetic = () => {
    if (!analysisResult) return;
    if (analysisResult.colorPalette) {
      setTextColor(analysisResult.colorPalette.textColor);
      setStrokeColor(analysisResult.colorPalette.strokeColor);
    }
    if (analysisResult.recommendedFont?.fontFamily) {
      setFontFamily(analysisResult.recommendedFont.fontFamily);
    }
    if (analysisResult.recommendedFilter) {
      setFilterPreset(analysisResult.recommendedFilter as FilterPreset);
    }
  };

  const handleAddCustomText = () => {
    const newNode: CustomTextNode = {
      id: `text-${Date.now()}`,
      text: 'DRAG ME ANYWHERE',
      x: 50,
      y: 50,
      fontSize: 36,
      color: textColor || '#ffffff',
      strokeColor: strokeColor || '#000000',
      strokeWidth: 4,
      fontFamily: fontFamily,
      isUppercase: true,
      rotation: 0,
    };
    setCustomTextNodes((prev) => [...prev, newNode]);
  };

  const handleAddSticker = (emoji: string) => {
    const newSticker: StickerNode = {
      id: `sticker-${Date.now()}`,
      emoji,
      x: 50,
      y: 50,
      size: 60,
      rotation: 0,
    };
    setStickers((prev) => [...prev, newSticker]);
  };

  const handleRemoveSticker = (id: string) => {
    setStickers((prev) => prev.filter((s) => s.id !== id));
  };

  const handleRemoveCustomText = (id: string) => {
    setCustomTextNodes((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div id="meme-editor-controls" className="bg-[#1A1A1A] border border-stone-800 rounded-2xl p-3 sm:p-5 flex flex-col justify-between space-y-4 shadow-2xl">
      
      {/* Magic Caption Prompt Banner */}
      <button
        id="btn-magic-caption-banner"
        onClick={onOpenMagicCaption}
        className="w-full p-3 sm:p-3.5 rounded-xl bg-gradient-to-r from-[#4C9A2A] via-emerald-600 to-[#9B30FF] hover:opacity-95 text-white font-extrabold text-sm shadow-xl shadow-[#4C9A2A]/20 flex flex-col xs:flex-row items-start xs:items-center justify-between gap-2.5 group transition-all active:scale-[0.98]"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-stone-950/30 flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5 text-[#FFD700] fill-[#FFD700] animate-pulse" />
          </div>
          <div className="text-left min-w-0">
            <div className="text-xs font-black uppercase tracking-wider text-[#FFD700] truncate">⚡ Magic Vision AI</div>
            <div className="text-[11px] font-semibold text-stone-200 truncate">Analyze image & auto-suggest meme text</div>
          </div>
        </div>
        <span className="text-xs bg-stone-950 text-[#FFD700] font-bold px-3 py-1.5 rounded-lg group-hover:scale-105 transition-transform border border-[#FFD700]/30 shrink-0 whitespace-nowrap">
          Generate Captions &rarr;
        </span>
      </button>

      {/* Control Tabs Header - Mobile First Scrollable Bar */}
      <div className="flex bg-stone-950 p-1 rounded-xl border border-stone-800 no-scrollbar overflow-x-auto gap-1">
        <button
          onClick={() => setActiveTab('social')}
          className={`min-h-[44px] flex-1 shrink-0 py-2 px-2.5 sm:px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all whitespace-nowrap ${
            activeTab === 'social'
              ? 'bg-[#4C9A2A] text-stone-950 shadow-md font-extrabold'
              : 'text-stone-400 hover:text-white'
          }`}
        >
          <MessageSquare className="w-4 h-4 shrink-0" />
          <span className="hidden sm:inline">Social Captions & AI</span>
          <span className="sm:hidden">Social AI</span>
        </button>

        <button
          onClick={() => setActiveTab('text')}
          className={`min-h-[44px] flex-1 shrink-0 py-2 px-2.5 sm:px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all whitespace-nowrap ${
            activeTab === 'text'
              ? 'bg-[#4C9A2A] text-stone-950 shadow-md font-extrabold'
              : 'text-stone-400 hover:text-white'
          }`}
        >
          <Type className="w-4 h-4 shrink-0" />
          <span className="hidden sm:inline">Text & Fonts</span>
          <span className="sm:hidden">Text</span>
        </button>

        <button
          onClick={() => setActiveTab('stickers')}
          className={`min-h-[44px] flex-1 shrink-0 py-2 px-2.5 sm:px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all whitespace-nowrap ${
            activeTab === 'stickers'
              ? 'bg-[#4C9A2A] text-stone-950 shadow-md font-extrabold'
              : 'text-stone-400 hover:text-white'
          }`}
        >
          <Smile className="w-4 h-4 shrink-0" />
          <span>Stickers ({stickers.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('filters')}
          className={`min-h-[44px] flex-1 shrink-0 py-2 px-2.5 sm:px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all whitespace-nowrap ${
            activeTab === 'filters'
              ? 'bg-[#4C9A2A] text-stone-950 shadow-md font-extrabold'
              : 'text-stone-400 hover:text-white'
          }`}
        >
          <Sliders className="w-4 h-4 shrink-0" />
          <span className="hidden sm:inline">Filters & Size</span>
          <span className="sm:hidden">Filters</span>
        </button>
      </div>

      {/* TAB 0: SOCIAL MEDIA CAPTIONS & AI AESTHETICS */}
      {activeTab === 'social' && (
        <div className="space-y-4 text-xs">
          <div className="bg-stone-950 p-3.5 rounded-xl border border-stone-800 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-extrabold text-sm text-[#E0E0E0] block">Viral Social Captions & Aesthetic Matcher</span>
                <span className="text-[11px] text-stone-400">Generates 3 ready-to-post social captions with hashtags + image-matched colors & fonts.</span>
              </div>
              <div className="text-right">
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#FFD700]/15 text-[#FFD700] border border-[#FFD700]/30 block">
                  Limits: {generationsLeft} / 3 Left
                </span>
              </div>
            </div>

            <button
              onClick={handleAnalyzeForSocialCaptions}
              disabled={isAnalyzing || (generationsLeft <= 0 && !analysisResult)}
              className="w-full min-h-[44px] py-2.5 px-4 rounded-xl font-black text-xs sm:text-sm bg-[#9B30FF] hover:bg-purple-600 text-white shadow-lg shadow-[#9B30FF]/25 flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isAnalyzing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Analyzing Image Content with Gemini AI...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-[#FFD700]" />
                  <span>Generate 3 Social Captions & Match Image Palette</span>
                </>
              )}
            </button>

            {analysisError && (
              <div className="flex items-start gap-2 bg-rose-950/60 p-2.5 rounded-lg border border-rose-800/80 text-rose-300 text-[11px]">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span>{analysisError}</span>
              </div>
            )}
          </div>

          {/* ANALYSIS RESULTS DISPLAY */}
          {analysisResult && (
            <div className="space-y-3">
              {/* 1. 3 Social Media Captions */}
              <div className="space-y-2">
                <span className="font-bold text-[#FFD700] uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5" /> 3 Catchy Social Media Captions
                </span>

                {analysisResult.captions?.map((cap, idx) => (
                  <div key={idx} className="bg-stone-950 p-3 rounded-xl border border-stone-800 space-y-2.5">
                    <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-2">
                      <span className="font-extrabold text-[#4C9A2A] text-xs break-words min-w-0 flex-1">Option #{idx + 1}: {cap.hook}</span>
                      <div className="flex items-center gap-1.5 shrink-0 self-end xs:self-auto">
                        <button
                          onClick={() => handleApplyCaptionToMeme(cap.caption, cap.hook)}
                          className="flex items-center gap-1 text-[10px] sm:text-[11px] font-black px-2 sm:px-2.5 py-1 rounded-lg bg-[#4C9A2A] hover:bg-emerald-400 text-stone-950 shadow transition-all active:scale-95 whitespace-nowrap"
                          title="Set this text as Top and Bottom meme overlay"
                        >
                          <Wand2 className="w-3 h-3 shrink-0" />
                          <span className="hidden sm:inline">Apply as Meme Text</span>
                          <span className="sm:hidden">Apply Text</span>
                        </button>
                        <button
                          onClick={() => handleCopyCaptionText(cap.caption, idx)}
                          className="flex items-center gap-1 text-[10px] sm:text-[11px] font-bold px-2 sm:px-2.5 py-1 rounded-lg bg-stone-900 hover:bg-stone-800 text-[#FFD700] border border-[#FFD700]/30 transition-all active:scale-95 whitespace-nowrap"
                        >
                          {captionCopiedIdx === idx ? (
                            <>
                              <CheckCircle2 className="w-3 h-3 text-[#4C9A2A] shrink-0" />
                              <span className="text-[#4C9A2A]">Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3 shrink-0" />
                              <span className="hidden sm:inline">Copy Caption</span>
                              <span className="sm:hidden">Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    <p className="text-stone-200 font-medium text-xs bg-stone-900/80 p-2 rounded-lg border border-stone-800/60 leading-relaxed">
                      {cap.caption}
                    </p>

                    <div className="flex flex-wrap gap-1">
                      {cap.hashtags?.map((tag, tIdx) => (
                        <span key={tIdx} className="text-[10px] text-purple-400 font-mono bg-purple-950/40 px-2 py-0.5 rounded border border-purple-800/40">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Master Apply AI Aesthetic Theme Button */}
              <button
                onClick={handleApplyFullAiAesthetic}
                className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#4C9A2A] via-[#FFD700] to-[#9B30FF] text-stone-950 font-black text-xs shadow-lg flex items-center justify-center gap-2 hover:opacity-95 transition-all active:scale-95"
              >
                <Sparkles className="w-4 h-4 fill-stone-950" />
                <span>Apply Full AI Aesthetic (Colors + Font + Filter)</span>
              </button>

              {/* 2. Aesthetic Color Palette Recommendation */}
              {analysisResult.colorPalette && (
                <div className="bg-stone-950 p-3 rounded-xl border border-stone-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#4C9A2A] text-xs flex items-center gap-1.5">
                      <Palette className="w-3.5 h-3.5" /> Image-Aware Colors
                    </span>
                    <button
                      onClick={() => handleApplyColorPalette(analysisResult.colorPalette.textColor, analysisResult.colorPalette.strokeColor)}
                      className="px-2.5 py-1 rounded-lg bg-[#4C9A2A] text-stone-950 font-bold text-[11px] hover:bg-emerald-400 transition-all"
                    >
                      Apply Colors to Meme
                    </button>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5">
                      <div className="w-5 h-5 rounded border border-white" style={{ backgroundColor: analysisResult.colorPalette.textColor }} />
                      <span className="font-mono text-[11px] text-stone-300">Text: {analysisResult.colorPalette.textColor}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-5 h-5 rounded border border-white" style={{ backgroundColor: analysisResult.colorPalette.strokeColor }} />
                      <span className="font-mono text-[11px] text-stone-300">Stroke: {analysisResult.colorPalette.strokeColor}</span>
                    </div>
                  </div>
                  <p className="text-[11px] text-stone-400 italic">{analysisResult.colorPalette.reasoning}</p>
                </div>
              )}

              {/* 3. Recommended Font & Filter */}
              <div className="grid grid-cols-2 gap-2">
                {analysisResult.recommendedFont && (
                  <div className="bg-stone-950 p-3 rounded-xl border border-stone-800 space-y-1.5">
                    <span className="font-bold text-[#FFD700] text-[11px] block">Recommended Font</span>
                    <div className="text-xs font-bold text-white">{analysisResult.recommendedFont.fontName}</div>
                    <p className="text-[10px] text-stone-400">{analysisResult.recommendedFont.reasoning}</p>
                    <button
                      onClick={() => handleApplyFont(analysisResult.recommendedFont.fontFamily)}
                      className="w-full py-1 text-[10px] font-bold bg-stone-900 hover:bg-stone-800 text-[#FFD700] rounded border border-[#FFD700]/30"
                    >
                      Apply Font
                    </button>
                  </div>
                )}

                {analysisResult.recommendedFilter && (
                  <div className="bg-stone-950 p-3 rounded-xl border border-stone-800 space-y-1.5">
                    <span className="font-bold text-[#9B30FF] text-[11px] block">Recommended Filter</span>
                    <div className="text-xs font-bold text-white uppercase">{analysisResult.recommendedFilter}</div>
                    <button
                      onClick={() => setFilterPreset(analysisResult.recommendedFilter)}
                      className="w-full py-1 text-[10px] font-bold bg-stone-900 hover:bg-stone-800 text-[#9B30FF] rounded border border-[#9B30FF]/30"
                    >
                      Apply Filter
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* AI Analysis Caption Options End */}
        </div>
      )}

      {/* TAB 1: TEXT CONTROLS */}
      {activeTab === 'text' && (
        <div className="space-y-4 text-xs">
          {/* Top Text Input */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="font-bold text-slate-800 dark:text-[#E0E0E0]">TOP CAPTION</label>
              {topText && (
                <button onClick={() => setTopText('')} className="text-[10px] text-slate-500 hover:text-rose-500">
                  Clear
                </button>
              )}
            </div>
            <input
              type="text"
              placeholder="Enter top text line..."
              value={topText}
              onChange={(e) => setTopText(e.target.value)}
              className="w-full bg-slate-50 dark:bg-stone-950 border border-slate-300 dark:border-stone-800 rounded-xl px-3 py-2.5 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-stone-600 font-impact focus:outline-none focus:border-[#4C9A2A] uppercase shadow-inner"
            />
          </div>

          {/* Bottom Text Input */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="font-bold text-slate-800 dark:text-[#E0E0E0]">BOTTOM CAPTION</label>
              {bottomText && (
                <button onClick={() => setBottomText('')} className="text-[10px] text-slate-500 hover:text-rose-500">
                  Clear
                </button>
              )}
            </div>
            <input
              type="text"
              placeholder="Enter bottom text line..."
              value={bottomText}
              onChange={(e) => setBottomText(e.target.value)}
              className="w-full bg-slate-50 dark:bg-stone-950 border border-slate-300 dark:border-stone-800 rounded-xl px-3 py-2.5 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-stone-600 font-impact focus:outline-none focus:border-[#4C9A2A] uppercase shadow-inner"
            />
          </div>

          {/* Font & Uppercase Settings */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="font-bold text-slate-700 dark:text-stone-400">Font Family</label>
                <span className="text-[10px] text-[#4C9A2A] font-bold">20 Fonts</span>
              </div>
              <select
                value={fontFamily}
                onChange={(e) => setFontFamily(e.target.value)}
                style={{ fontFamily }}
                className="w-full min-h-[42px] bg-slate-50 dark:bg-stone-950 border border-slate-300 dark:border-stone-800 rounded-lg p-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#4C9A2A] transition-colors cursor-pointer"
              >
                {FONT_FAMILIES.map((f) => (
                  <option
                    key={f.name}
                    value={f.value}
                    style={{ fontFamily: f.value }}
                  >
                    {f.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="font-bold text-slate-700 dark:text-stone-400 block mb-1">Text Style</label>
              <button
                onClick={() => setIsUppercase(!isUppercase)}
                className={`w-full min-h-[40px] p-2 rounded-lg border text-xs font-bold transition-all ${
                  isUppercase
                    ? 'bg-[#FFD700]/20 text-amber-700 dark:text-[#FFD700] border-[#FFD700]/40'
                    : 'bg-slate-50 dark:bg-stone-950 text-slate-600 dark:text-stone-400 border-slate-300 dark:border-stone-800'
                }`}
              >
                {isUppercase ? 'ALL CAPS (Meme)' : 'Normal Case'}
              </button>
            </div>
          </div>

          {/* Color & Stroke Options */}
          <div className="grid grid-cols-2 gap-2 bg-slate-50 dark:bg-stone-950 p-3 rounded-xl border border-slate-200 dark:border-stone-800">
            <div>
              <label className="font-bold text-slate-700 dark:text-stone-400 block mb-1">Text Color</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={textColor}
                  onChange={(e) => setTextColor(e.target.value)}
                  className="w-8 h-8 rounded-lg cursor-pointer bg-transparent border-0"
                />
                <span className="font-mono text-slate-800 dark:text-stone-300 uppercase text-xs font-bold">{textColor}</span>
              </div>
            </div>

            <div>
              <label className="font-bold text-slate-700 dark:text-stone-400 block mb-1">Outline Color</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={strokeColor}
                  onChange={(e) => setStrokeColor(e.target.value)}
                  className="w-8 h-8 rounded-lg cursor-pointer bg-transparent border-0"
                />
                <span className="font-mono text-slate-800 dark:text-stone-300 uppercase text-xs font-bold">{strokeColor}</span>
              </div>
            </div>
          </div>

          {/* Sliders: Size & Stroke */}
          <div className="space-y-3 bg-slate-50 dark:bg-stone-950 p-3 rounded-xl border border-slate-200 dark:border-stone-800">
            <div>
              <div className="flex justify-between text-slate-700 dark:text-stone-400 font-bold mb-1">
                <span>Font Size</span>
                <span>{fontSize}px</span>
              </div>
              <input
                type="range"
                min={20}
                max={90}
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
                className="w-full accent-[#4C9A2A] cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-slate-700 dark:text-stone-400 font-bold mb-1">
                <span>Outline Width</span>
                <span>{strokeWidth}px</span>
              </div>
              <input
                type="range"
                min={0}
                max={12}
                value={strokeWidth}
                onChange={(e) => setStrokeWidth(Number(e.target.value))}
                className="w-full accent-[#4C9A2A] cursor-pointer"
              />
            </div>
          </div>

          {/* Add Custom Movable Text Node */}
          <button
            onClick={handleAddCustomText}
            className="w-full min-h-[44px] py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-stone-900 dark:hover:bg-stone-800 text-[#9B30FF] rounded-xl font-bold flex items-center justify-center gap-1.5 border border-[#9B30FF]/30 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Add Free-Floating Movable Text Box</span>
          </button>

          {/* List Custom Text Nodes */}
          {customTextNodes.length > 0 && (
            <div className="space-y-2 pt-1">
              <span className="font-bold text-slate-700 dark:text-stone-400">Custom Movable Text Nodes:</span>
              {customTextNodes.map((node) => (
                <div key={node.id} className="flex items-center gap-2 bg-slate-50 dark:bg-stone-950 p-2 rounded-lg border border-slate-200 dark:border-stone-800">
                  <input
                    type="text"
                    value={node.text}
                    onChange={(e) => {
                      const val = e.target.value;
                      setCustomTextNodes((prev) =>
                        prev.map((t) => (t.id === node.id ? { ...t, text: val } : t))
                      );
                    }}
                    className="flex-1 bg-white dark:bg-stone-900 border border-slate-300 dark:border-stone-800 rounded px-2 py-1 text-slate-900 dark:text-white font-impact uppercase text-xs"
                  />
                  <button
                    onClick={() => handleRemoveCustomText(node.id)}
                    className="p-1.5 text-rose-500 hover:bg-rose-500/10 rounded"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: STICKERS & EMOJIS */}
      {activeTab === 'stickers' && (
        <div className="space-y-4 text-xs">
          <div>
            <label className="font-bold text-stone-300 mb-2 block">
              Click an emoji sticker to add onto your meme:
            </label>
            <div className="grid grid-cols-6 sm:grid-cols-8 gap-2 bg-stone-950 p-3 rounded-xl border border-stone-800">
              {STICKER_LIST.map((emoji, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAddSticker(emoji)}
                  className="min-h-[44px] text-2xl hover:scale-125 transition-transform p-1 rounded-lg hover:bg-stone-800 flex items-center justify-center"
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>

          {stickers.length > 0 && (
            <div className="space-y-2">
              <span className="font-bold text-stone-400">Active Stickers ({stickers.length}):</span>
              <div className="space-y-2 max-h-44 overflow-y-auto no-scrollbar">
                {stickers.map((st) => (
                  <div key={st.id} className="flex items-center justify-between bg-stone-950 p-2 rounded-lg border border-stone-800">
                    <span className="text-xl">{st.emoji}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-stone-500">Size</span>
                      <input
                        type="range"
                        min={20}
                        max={120}
                        value={st.size}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setStickers((prev) =>
                            prev.map((s) => (s.id === st.id ? { ...s, size: val } : s))
                          );
                        }}
                        className="w-20 accent-[#4C9A2A]"
                      />
                      <button
                        onClick={() => handleRemoveSticker(st.id)}
                        className="p-1.5 text-rose-400 hover:bg-rose-500/20 rounded"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: FILTERS & ASPECT RATIO */}
      {activeTab === 'filters' && (
        <div className="space-y-4 text-xs">
          <div>
            <label className="font-bold text-stone-300 mb-2 block">Filter Preset:</label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'none', label: 'Original' },
                { id: 'deep_fried', label: '🔥 Deep Fried' },
                { id: 'vintage', label: '🎞️ Vintage Sepia' },
                { id: 'cyberpunk', label: '🌌 Cyberpunk' },
                { id: 'grayscale', label: '🖤 Grayscale' },
                { id: 'contrast', label: '⚡ High Contrast' },
                { id: 'comic', label: '🎨 Comic Pop' },
                { id: 'warm', label: '☀️ Warm Glow' },
              ].map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFilterPreset(f.id as FilterPreset)}
                  className={`min-h-[44px] p-2 rounded-lg text-xs font-semibold border transition-all text-left ${
                    filterPreset === f.id
                      ? 'bg-[#9B30FF] text-white border-purple-400 shadow-md font-bold'
                      : 'bg-stone-950 text-stone-400 border-stone-800 hover:bg-stone-800'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="font-bold text-stone-300 mb-2 block">Canvas Aspect Ratio:</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'original', label: 'Original' },
                { id: '1:1', label: '1:1 Square' },
                { id: '4:5', label: '4:5 Portrait' },
                { id: '16:9', label: '16:9 Landscape' },
                { id: '9:16', label: '9:16 Story/Reels' },
              ].map((r) => (
                <button
                  key={r.id}
                  onClick={() => setAspectRatio(r.id as AspectRatio)}
                  className={`min-h-[44px] p-2 rounded-lg text-xs font-semibold border transition-all text-center ${
                    aspectRatio === r.id
                      ? 'bg-[#4C9A2A] text-stone-950 border-emerald-400 shadow-md font-bold'
                      : 'bg-stone-950 text-stone-400 border-stone-800 hover:bg-stone-800'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          {/* Watermark Toggle */}
          <div className="flex items-center justify-between bg-stone-950 p-3 rounded-xl border border-stone-800">
            <div>
              <span className="font-bold text-stone-300 block">Vis Mimavizkx Watermark</span>
              <span className="text-[10px] text-stone-500">Adds subtle "⚡ Vis Mimavizkx" badge</span>
            </div>
            <button
              onClick={() => setShowWatermark(!showWatermark)}
              className={`w-11 h-6 rounded-full transition-colors p-1 flex items-center ${
                showWatermark ? 'bg-[#FFD700] justify-end' : 'bg-stone-800 justify-start'
              }`}
            >
              <div className="w-4 h-4 rounded-full bg-stone-950" />
            </button>
          </div>
        </div>
      )}

      {/* EXPORT ACTION BUTTONS */}
      <div className="pt-2 border-t border-stone-800 space-y-2">
        {/* Active Toast Alert for Social Posting */}
        {socialToast && (
          <div className="p-3 rounded-xl bg-gradient-to-r from-[#4C9A2A]/20 via-[#FFD700]/10 to-[#9B30FF]/20 border border-[#4C9A2A]/60 text-[#FFD700] text-xs font-black flex items-center gap-2 animate-in fade-in zoom-in-95 duration-200 shadow-xl">
            <CheckCircle2 className="w-5 h-5 text-[#4C9A2A] shrink-0" />
            <span className="leading-snug">{socialToast}</span>
          </div>
        )}

        <button
          id="btn-download-meme"
          onClick={onDownload}
          className="w-full min-h-[48px] py-3 rounded-xl font-black text-sm bg-[#4C9A2A] hover:bg-emerald-500 text-stone-950 shadow-lg shadow-[#4C9A2A]/20 flex items-center justify-center gap-2 transition-all active:scale-95"
        >
          <Download className="w-5 h-5 stroke-[3]" />
          <span>Download High-Res Meme (PNG)</span>
        </button>

        {/* Quick Direct Post Social Profile Buttons */}
        <div className="bg-stone-950/80 p-2.5 rounded-xl border border-stone-800/80 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-bold text-stone-400">
            <span className="flex items-center gap-1 text-[#FFD700]">
              <Send className="w-3 h-3 text-[#FFD700]" />
              Quick Post to Profile:
            </span>
            <div className="flex items-center gap-1 text-[10px]">
              <button
                onClick={() => setDomainTld('.com')}
                className={`px-1.5 py-0.5 rounded ${domainTld === '.com' ? 'bg-[#4C9A2A] text-stone-950 font-black' : 'text-stone-500 hover:text-stone-300'}`}
              >
                .com
              </button>
              <button
                onClick={() => setDomainTld('.in')}
                className={`px-1.5 py-0.5 rounded ${domainTld === '.in' ? 'bg-[#4C9A2A] text-stone-950 font-black' : 'text-stone-500 hover:text-stone-300'}`}
              >
                .in
              </button>
            </div>
          </div>

          <div className="grid grid-cols-5 gap-1.5 overflow-hidden">
            {SOCIAL_PLATFORMS.map((platform) => {
              const domainObj = platform.domains.find((d) => d.label.endsWith(domainTld)) || platform.domains[0];
              const IconComponent = platform.icon;
              return (
                <button
                  key={platform.id}
                  onClick={() => handleQuickPostRedirect(platform.name, domainObj.url, domainObj.label)}
                  className={`group p-1.5 sm:p-2 rounded-xl bg-stone-900 hover:bg-stone-800 border ${platform.borderColor} text-center flex flex-col items-center justify-center gap-1 transition-all hover:scale-105 active:scale-95 shadow-sm overflow-hidden min-w-0`}
                  title={`Download image & post to ${platform.name} (${domainObj.label})`}
                >
                  <div className={`${platform.textColor} transition-colors flex items-center justify-center shrink-0`}>
                    <IconComponent className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                  </div>
                  <div className="flex items-center justify-center gap-0.5 w-full min-w-0">
                    <span className="text-[8px] sm:text-[9px] font-bold text-stone-400 group-hover:text-stone-200 truncate">
                      {platform.name}
                    </span>
                    <ExternalLink className="hidden sm:inline-block w-2.5 h-2.5 text-stone-500 group-hover:text-stone-300 shrink-0" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <button
            id="btn-copy-clipboard"
            onClick={handleCopy}
            className="min-h-[44px] py-2.5 bg-stone-900 hover:bg-stone-800 text-stone-200 rounded-xl font-bold text-xs flex items-center justify-center gap-1 transition-all border border-stone-800 touch-target"
          >
            {copiedToast ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#4C9A2A]" />
                <span className="text-[#4C9A2A]">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[#9B30FF]" />
                <span className="hidden sm:inline">Copy</span>
                <span className="sm:hidden text-[10px]">Copy</span>
              </>
            )}
          </button>

          <button
            id="btn-native-share"
            onClick={handleNativeShare}
            className="min-h-[44px] py-2.5 bg-[#2563EB]/20 hover:bg-[#2563EB]/30 text-blue-400 rounded-xl font-bold text-xs flex items-center justify-center gap-1 transition-all border border-blue-500/40 touch-target"
          >
            <Share2 className="w-3.5 h-3.5 text-blue-400" />
            <span className="hidden sm:inline">Share Meme</span>
            <span className="sm:hidden text-[10px]">Share</span>
          </button>

          <button
            id="btn-save-library"
            onClick={handleSave}
            className="min-h-[44px] py-2.5 bg-stone-900 hover:bg-stone-800 text-stone-200 rounded-xl font-bold text-xs flex items-center justify-center gap-1 transition-all border border-stone-800 touch-target"
          >
            {savedToast ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#FFD700]" />
                <span className="text-[#FFD700]">Saved!</span>
              </>
            ) : (
              <>
                <Bookmark className="w-3.5 h-3.5 text-[#FFD700]" />
                <span className="hidden sm:inline">Save</span>
                <span className="sm:hidden text-[10px]">Save</span>
              </>
            )}
          </button>
        </div>

        {/* Reset */}
        <button
          onClick={onReset}
          className="w-full py-2 text-stone-500 hover:text-stone-300 text-[11px] font-semibold flex items-center justify-center gap-1"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset Text & Overlays</span>
        </button>
      </div>
    </div>
  );
};

