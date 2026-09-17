import React, { useState, useRef, useEffect } from 'react';
import { MemeCanvas, MemeCanvasRef } from './components/MemeCanvas';
import { MemeEditorControls } from './components/MemeEditorControls';
import { TemplateGallery } from './components/TemplateGallery';
import { SavedMemesLibrary } from './components/SavedMemesLibrary';
import { MagicCaptionModal } from './components/MagicCaptionModal';
import { AiImageModal } from './components/AiImageModal';
import { SettingsModal } from './components/SettingsModal';
import { FloatingSettingsButton } from './components/FloatingSettingsButton';
import { POPULAR_TEMPLATES } from './data/templates';
import { CustomTextNode, StickerNode, FilterPreset, AspectRatio, SavedMeme, MemeTemplate } from './types';
import { Sparkles, Image as ImageIcon, Flame, Settings } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'editor' | 'gallery' | 'library'>('editor');

  // Theme state ('dark' | 'light')
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      return (localStorage.getItem('vis_mimematum_theme') as 'dark' | 'light') || 'dark';
    } catch {
      return 'dark';
    }
  });

  // Selected Meme Base Image & Text
  const defaultTemplate = POPULAR_TEMPLATES[0];
  const [imageUrl, setImageUrl] = useState<string>(defaultTemplate.url);
  const [topText, setTopText] = useState<string>(defaultTemplate.defaultTop || 'NEW AI MEME GENERATOR');
  const [bottomText, setBottomText] = useState<string>(defaultTemplate.defaultBottom || 'ME STILL USING PAINT IN 2026');

  // Text Styling
  const [fontSize, setFontSize] = useState<number>(42);
  const [textColor, setTextColor] = useState<string>('#ffffff');
  const [strokeColor, setStrokeColor] = useState<string>('#000000');
  const [strokeWidth, setStrokeWidth] = useState<number>(6);
  const [fontFamily, setFontFamily] = useState<string>('Impact, sans-serif');
  const [isUppercase, setIsUppercase] = useState<boolean>(true);

  // Filters & Canvas Aspect Ratio
  const [filterPreset, setFilterPreset] = useState<FilterPreset>('none');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('original');
  const [showWatermark, setShowWatermark] = useState<boolean>(true);

  // Overlays (Custom text nodes & stickers)
  const [customTextNodes, setCustomTextNodes] = useState<CustomTextNode[]>([]);
  const [stickers, setStickers] = useState<StickerNode[]>([]);
  const [selectedElementId, setSelectedElementId] = useState<string | null>(null);

  // Modals
  const [isMagicModalOpen, setIsMagicModalOpen] = useState<boolean>(false);
  const [isAiGenModalOpen, setIsAiGenModalOpen] = useState<boolean>(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);

  // Saved Memes
  const [savedMemes, setSavedMemes] = useState<SavedMeme[]>([]);

  // Toast feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const canvasRef = useRef<MemeCanvasRef | null>(null);

  // Sync theme with localStorage and root HTML element
  useEffect(() => {
    try {
      localStorage.setItem('vis_mimematum_theme', theme);
    } catch (e) {
      console.error(e);
    }
    if (theme === 'light') {
      document.documentElement.classList.add('light');
    } else {
      document.documentElement.classList.remove('light');
    }
  }, [theme]);

  // Load saved memes from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('meme_magic_saved_memes');
      if (stored) {
        setSavedMemes(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load saved memes:', e);
    }
  }, []);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Select a template from gallery
  const handleSelectTemplate = (template: MemeTemplate) => {
    setImageUrl(template.url);
    if (template.defaultTop) setTopText(template.defaultTop);
    if (template.defaultBottom) setBottomText(template.defaultBottom);
    setActiveTab('editor');
    triggerToast(`Loaded "${template.name}" into Studio!`);
  };

  // Upload custom image
  const handleUploadImage = (dataUrl: string) => {
    setImageUrl(dataUrl);
    setActiveTab('editor');
    triggerToast('Custom image loaded successfully!');
  };

  // Magic Caption Apply Callback
  const handleApplyMagicCaption = (newTop: string, newBottom: string) => {
    setTopText(newTop);
    setBottomText(newBottom);
    setActiveTab('editor');
    triggerToast('✨ Magic Captions applied!');
  };

  // Export as PNG Download
  const handleDownload = () => {
    if (!canvasRef.current) return;
    const dataUrl = canvasRef.current.exportImage('image/png');
    if (!dataUrl) return;

    const link = document.createElement('a');
    link.download = `MemeMagic-${Date.now()}.png`;
    link.href = dataUrl;
    link.click();
    triggerToast('📥 Meme downloaded as HD PNG!');
  };

  // Copy to Clipboard
  const handleCopyClipboard = async () => {
    if (!canvasRef.current) return;
    const dataUrl = canvasRef.current.exportImage('image/png');
    if (!dataUrl) return;

    try {
      const response = await fetch(dataUrl);
      const blob = await response.blob();
      await navigator.clipboard.write([
        new ClipboardItem({ 'image/png': blob })
      ]);
      triggerToast('📋 Image copied to clipboard!');
    } catch (err) {
      console.error('Clipboard copy error:', err);
      triggerToast('Failed to copy image directly to clipboard.');
    }
  };

  // Save to Local Library
  const handleSaveMeme = () => {
    if (!canvasRef.current) return;
    const dataUrl = canvasRef.current.exportImage('image/png');
    if (!dataUrl) return;

    const newSaved: SavedMeme = {
      id: `meme-${Date.now()}`,
      title: topText ? topText.slice(0, 24) : 'Custom Meme',
      dataUrl,
      createdAt: Date.now(),
    };

    const updated = [newSaved, ...savedMemes];
    setSavedMemes(updated);
    try {
      localStorage.setItem('meme_magic_saved_memes', JSON.stringify(updated));
      triggerToast('💾 Saved to local library!');
    } catch (e) {
      console.error('Save error:', e);
    }
  };

  const handleDeleteMeme = (id: string) => {
    const updated = savedMemes.filter((m) => m.id !== id);
    setSavedMemes(updated);
    try {
      localStorage.setItem('meme_magic_saved_memes', JSON.stringify(updated));
      triggerToast('Deleted from library.');
    } catch (e) {
      console.error('Delete error:', e);
    }
  };

  const handleReset = () => {
    setTopText('');
    setBottomText('');
    setCustomTextNodes([]);
    setStickers([]);
    setFilterPreset('none');
    setAspectRatio('original');
    triggerToast('Editor reset.');
  };

  const handleUpdateTextNodePosition = (id: string, x: number, y: number) => {
    setCustomTextNodes((prev) =>
      prev.map((t) => (t.id === id ? { ...t, x, y } : t))
    );
  };

  const handleUpdateStickerPosition = (id: string, x: number, y: number) => {
    setStickers((prev) =>
      prev.map((s) => (s.id === id ? { ...s, x, y } : s))
    );
  };

  const isDark = theme === 'dark';

  return (
    <div
      id="meme-magic-app"
      className={`min-h-screen flex flex-col font-sans transition-colors duration-200 overflow-x-hidden ${
        isDark
          ? 'bg-[#121212] text-[#E0E0E0] selection:bg-[#4C9A2A] selection:text-stone-950'
          : 'bg-slate-100 text-slate-800 selection:bg-[#4C9A2A] selection:text-white'
      }`}
    >
      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-3 sm:p-6 space-y-4 sm:space-y-6">
        
        {/* Toast Notification Popup */}
        {toastMessage && (
          <div className="fixed top-4 left-4 right-4 sm:left-auto sm:right-6 z-50 glass-panel border border-[#FFD700]/50 text-[#FFD700] font-bold text-xs px-4 py-2.5 rounded-xl shadow-2xl flex items-center justify-center sm:justify-start gap-2 animate-in fade-in slide-in-from-top-4 duration-200 max-w-sm mx-auto sm:mx-0">
            <Sparkles className="w-4 h-4 text-[#FFD700] fill-[#FFD700] shrink-0" />
            <span className="truncate">{toastMessage}</span>
          </div>
        )}

        {/* TAB 1: STUDIO EDITOR */}
        {activeTab === 'editor' && (
          <div className="space-y-4 sm:space-y-6">
            
            {/* Studio Hero Banner with App Icon */}
            <div className="glass-panel rounded-2xl p-3.5 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 shadow-xl">
              <div className="flex items-center gap-3 min-w-0 w-full sm:w-auto">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-tr from-[#4C9A2A] via-[#FFD700] to-[#9B30FF] p-0.5 shadow-md shadow-[#4C9A2A]/20 overflow-hidden shrink-0">
                  <img
                    src="/src/assets/images/vis_mimematum_logo_1785508043257.jpg"
                    alt="Vis Mimematum Logo"
                    className="w-full h-full object-cover rounded-[10px]"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                    <h1 className={`text-sm sm:text-lg font-black truncate ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      Vis Mimematum • AI Meme Studio
                    </h1>
                    <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#4C9A2A]/20 text-[#4C9A2A] border border-[#4C9A2A]/40 shrink-0">
                      PRO ENGINE
                    </span>
                  </div>
                  <p className={`text-[11px] sm:text-xs truncate ${isDark ? 'text-stone-400' : 'text-slate-500'}`}>
                    Drag canvas elements • Click icon for theme & settings
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 w-full sm:w-auto overflow-x-auto no-scrollbar pb-0.5 sm:pb-0 shrink-0">
                <button
                  onClick={() => setIsMagicModalOpen(true)}
                  className="px-3 sm:px-4 py-2 rounded-xl text-xs font-black bg-gradient-to-r from-[#4C9A2A] via-[#FFD700] to-[#9B30FF] text-stone-950 shadow-md shadow-[#4C9A2A]/20 flex items-center gap-1.5 hover:scale-105 transition-transform shrink-0 whitespace-nowrap"
                >
                  <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-stone-950 text-stone-950 shrink-0" />
                  <span>Magic Vision AI</span>
                </button>

                <button
                  onClick={() => setActiveTab('gallery')}
                  className={`px-3 sm:px-3.5 py-2 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition-colors shrink-0 whitespace-nowrap ${
                    isDark
                      ? 'bg-stone-900/90 hover:bg-stone-800 text-stone-200 border-stone-800'
                      : 'bg-white hover:bg-slate-100 text-slate-800 border-slate-300'
                  }`}
                >
                  <ImageIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FFD700] shrink-0" />
                  <span>Templates</span>
                </button>

                <button
                  onClick={() => setIsSettingsOpen(true)}
                  className={`px-3 sm:px-3.5 py-2 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition-colors shrink-0 whitespace-nowrap ${
                    isDark
                      ? 'bg-stone-900/90 hover:bg-stone-800 text-stone-200 border-stone-800'
                      : 'bg-white hover:bg-slate-100 text-slate-800 border-slate-300'
                  }`}
                >
                  <Settings className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#4C9A2A] shrink-0" />
                  <span>Settings</span>
                </button>
              </div>
            </div>

            {/* Editor Two-Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* Left Column: Live Meme Canvas */}
              <div className="lg:col-span-7 flex flex-col gap-4">
                <MemeCanvas
                  ref={canvasRef}
                  imageUrl={imageUrl}
                  topText={topText}
                  bottomText={bottomText}
                  fontSize={fontSize}
                  textColor={textColor}
                  strokeColor={strokeColor}
                  strokeWidth={strokeWidth}
                  fontFamily={fontFamily}
                  isUppercase={isUppercase}
                  filterPreset={filterPreset}
                  aspectRatio={aspectRatio}
                  customTextNodes={customTextNodes}
                  stickers={stickers}
                  showWatermark={showWatermark}
                  onUpdateTextNodePosition={handleUpdateTextNodePosition}
                  onUpdateStickerPosition={handleUpdateStickerPosition}
                  selectedElementId={selectedElementId}
                  setSelectedElementId={setSelectedElementId}
                />
              </div>

              {/* Right Column: Meme Editor Controls */}
              <div className="lg:col-span-5">
                <MemeEditorControls
                  imageUrl={imageUrl}
                  getExportedImage={() => canvasRef.current?.exportImage('image/png') || imageUrl}
                  topText={topText}
                  setTopText={setTopText}
                  bottomText={bottomText}
                  setBottomText={setBottomText}
                  fontSize={fontSize}
                  setFontSize={setFontSize}
                  textColor={textColor}
                  setTextColor={setTextColor}
                  strokeColor={strokeColor}
                  setStrokeColor={setStrokeColor}
                  strokeWidth={strokeWidth}
                  setStrokeWidth={setStrokeWidth}
                  fontFamily={fontFamily}
                  setFontFamily={setFontFamily}
                  isUppercase={isUppercase}
                  setIsUppercase={setIsUppercase}
                  filterPreset={filterPreset}
                  setFilterPreset={setFilterPreset}
                  aspectRatio={aspectRatio}
                  setAspectRatio={setAspectRatio}
                  customTextNodes={customTextNodes}
                  setCustomTextNodes={setCustomTextNodes}
                  stickers={stickers}
                  setStickers={setStickers}
                  showWatermark={showWatermark}
                  setShowWatermark={setShowWatermark}
                  onOpenMagicCaption={() => setIsMagicModalOpen(true)}
                  onDownload={handleDownload}
                  onCopyClipboard={handleCopyClipboard}
                  onSaveMeme={handleSaveMeme}
                  onReset={handleReset}
                  selectedElementId={selectedElementId}
                />
              </div>

            </div>
          </div>
        )}

        {/* TAB 2: TEMPLATE GALLERY */}
        {activeTab === 'gallery' && (
          <TemplateGallery
            onSelectTemplate={handleSelectTemplate}
            onUploadImage={handleUploadImage}
            onOpenAiGen={() => setIsAiGenModalOpen(true)}
          />
        )}

        {/* TAB 3: SAVED MEMES LIBRARY */}
        {activeTab === 'library' && (
          <SavedMemesLibrary
            savedMemes={savedMemes}
            onDeleteMeme={handleDeleteMeme}
            onLoadMeme={(dataUrl) => {
              setImageUrl(dataUrl);
              setActiveTab('editor');
              triggerToast('Loaded meme into editor!');
            }}
            onGoToStudio={() => setActiveTab('editor')}
          />
        )}

      </main>

      {/* Floating Settings Action Icon Button */}
      <FloatingSettingsButton
        onClick={() => setIsSettingsOpen(true)}
        theme={theme}
      />

      {/* Settings & App Hub Dialog Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        theme={theme}
        setTheme={setTheme}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenMagicCaption={() => setIsMagicModalOpen(true)}
        onOpenAiGen={() => setIsAiGenModalOpen(true)}
        showWatermark={showWatermark}
        setShowWatermark={setShowWatermark}
      />

      {/* Magic Caption Modal */}
      <MagicCaptionModal
        isOpen={isMagicModalOpen}
        onClose={() => setIsMagicModalOpen(false)}
        imageUrl={imageUrl}
        onApplyCaption={handleApplyMagicCaption}
      />

      {/* AI Image Generation Modal */}
      <AiImageModal
        isOpen={isAiGenModalOpen}
        onClose={() => setIsAiGenModalOpen(false)}
        onSelectImage={(newUrl) => {
          setImageUrl(newUrl);
          setActiveTab('editor');
          triggerToast('✨ AI Background loaded into Studio!');
        }}
      />
    </div>
  );
}

