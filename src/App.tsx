import React, { useState, useRef, useEffect } from 'react';
import { SpatialCanvas } from './components/SpatialCanvas';
import { PageViewType } from './components/CinematicParticleCanvas';
import { Navbar } from './components/Navbar';
import { MobileBottomNav } from './components/MobileBottomNav';
import { SplashScreen } from './components/SplashScreen';
import { OnboardingScreen } from './components/OnboardingScreen';
import { HomePage } from './components/HomePage';
import { MagicVisionPage } from './components/MagicVisionPage';
import { ProfilePage } from './components/ProfilePage';
import { MemeCanvas, MemeCanvasRef } from './components/MemeCanvas';
import { MemeEditorControls } from './components/MemeEditorControls';
import { TemplateGallery } from './components/TemplateGallery';
import { MagicCaptionModal } from './components/MagicCaptionModal';
import { AiImageModal } from './components/AiImageModal';
import { SettingsModal } from './components/SettingsModal';
import { FloatingSettingsButton } from './components/FloatingSettingsButton';
import { POPULAR_TEMPLATES } from './data/templates';
import { CustomTextNode, StickerNode, FilterPreset, AspectRatio, SavedMeme, MemeTemplate } from './types';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import { hideNativeSplashScreen, syncNativeStatusBar, triggerNativeHaptic, shareNativeMeme } from './utils/nativeMobile';

export default function App() {
  // Page Navigation State ('splash' | 'onboarding' | 'home' | 'editor' | 'magic' | 'gallery' | 'profile')
  const [pageView, setPageView] = useState<PageViewType>('splash');

  // Pure Dark Theme State
  const [theme, setTheme] = useState<'dark'>('dark');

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

  // Hide native mobile splash screen on mount
  useEffect(() => {
    hideNativeSplashScreen();
  }, []);

  // Sync theme with root HTML element and native status bar
  useEffect(() => {
    document.documentElement.classList.remove('light');
    document.documentElement.classList.add('dark');
    syncNativeStatusBar('dark');
  }, []);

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
    setPageView('editor');
    triggerToast(`Loaded "${template.name}" into Studio!`);
  };

  // Upload custom background image
  const handleUploadCustomImage = (dataUrl: string) => {
    setImageUrl(dataUrl);
    setPageView('editor');
    triggerToast('Custom image loaded into Studio!');
  };

  // Download exported canvas image
  const handleDownload = () => {
    if (!canvasRef.current) return;
    const dataUrl = canvasRef.current.exportImage('image/png');
    const link = document.createElement('a');
    link.download = `Mimavizkx-Meme-${Date.now()}.png`;
    link.href = dataUrl;
    link.click();
    triggerToast('Meme exported and downloaded successfully!');
  };

  // Copy exported canvas image to clipboard
  const handleCopyClipboard = async () => {
    if (!canvasRef.current) return;
    try {
      const dataUrl = canvasRef.current.exportImage('image/png');
      const response = await fetch(dataUrl);
      const blob = await response.blob();
      await navigator.clipboard.write([
        new ClipboardItem({ [blob.type]: blob }),
      ]);
      triggerToast('Meme image copied to clipboard!');
    } catch (err) {
      console.error('Failed to copy to clipboard:', err);
      triggerToast('Copy failed. Use download button instead.');
    }
  };

  // Save meme to local storage library
  const handleSaveMeme = () => {
    if (!canvasRef.current) return;
    const dataUrl = canvasRef.current.exportImage('image/png');
    const newMeme: SavedMeme = {
      id: `meme_${Date.now()}`,
      dataUrl,
      title: topText.slice(0, 24) || 'Custom Meme',
      createdAt: Date.now(),
      templateUrl: imageUrl,
    };
    const updated = [newMeme, ...savedMemes];
    setSavedMemes(updated);
    try {
      localStorage.setItem('meme_magic_saved_memes', JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save to localStorage:', e);
    }
    triggerToast('Meme saved to Creator Library!');
  };

  // Delete saved meme
  const handleDeleteSavedMeme = (id: string) => {
    const updated = savedMemes.filter((m) => m.id !== id);
    setSavedMemes(updated);
    try {
      localStorage.setItem('meme_magic_saved_memes', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
    triggerToast('Meme removed from Library.');
  };

  // Reset editor settings to default
  const handleResetEditor = () => {
    setTopText('NEW AI MEME GENERATOR');
    setBottomText('ME STILL USING PAINT IN 2026');
    setFontSize(42);
    setTextColor('#ffffff');
    setStrokeColor('#000000');
    setStrokeWidth(6);
    setFontFamily('Impact, sans-serif');
    setIsUppercase(true);
    setFilterPreset('none');
    setAspectRatio('original');
    setCustomTextNodes([]);
    setStickers([]);
    setSelectedElementId(null);
    triggerToast('Studio editor reset to default state.');
  };

  // Apply Magic Vision AI generated captions
  const handleApplyMagicCaptions = (top: string, bottom: string) => {
    setTopText(top);
    setBottomText(bottom);
    setIsMagicModalOpen(false);
    triggerToast('Magic Vision AI captions applied to canvas!');
  };

  // Position update helpers for text overlay nodes and stickers
  const handleUpdateTextNodePosition = (id: string, x: number, y: number) => {
    setCustomTextNodes((prev) =>
      prev.map((node) => (node.id === id ? { ...node, x, y } : node))
    );
  };

  const handleUpdateStickerPosition = (id: string, x: number, y: number) => {
    setStickers((prev) =>
      prev.map((st) => (st.id === id ? { ...st, x, y } : st))
    );
  };

  const showNav = pageView !== 'splash' && pageView !== 'onboarding';

  return (
    <SpatialCanvas
      pageView={pageView}
      theme={theme}
      setTheme={setTheme}
      onNavigateProfile={() => setPageView('profile')}
      onNavigateHome={() => setPageView('home')}
    >
      {/* Show Navbar on all views except Splash and Onboarding */}
      {showNav && (
        <Navbar
          activeTab={pageView}
          setActiveTab={(tab) => setPageView(tab)}
          onOpenMagicCaption={() => setIsMagicModalOpen(true)}
          onOpenAiGen={() => setIsAiGenModalOpen(true)}
        />
      )}

      {/* Toast Feedback Notification Banner */}
      {toastMessage && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#4C9A2A] text-stone-[#111111] font-black text-xs shadow-2xl animate-bounce border border-emerald-300">
          <CheckCircle2 className="w-4 h-4 fill-stone-950 text-[#4C9A2A]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* PAGE VIEW ROUTING WITH MOBILE SAFE BOTTOM PADDING */}
      <main className={`w-full ${showNav ? 'pb-24 md:pb-8' : ''}`}>
        {pageView === 'splash' && (
          <SplashScreen
            onEnter={() => setPageView('home')}
            onStartOnboarding={() => setPageView('onboarding')}
          />
        )}

        {pageView === 'onboarding' && (
          <OnboardingScreen
            onComplete={() => setPageView('home')}
            onSkip={() => setPageView('home')}
          />
        )}

        {pageView === 'home' && (
          <HomePage
            onNavigateEditor={() => setPageView('editor')}
            onNavigateTemplates={() => setPageView('gallery')}
            onNavigateMagic={() => setPageView('magic')}
            onNavigateProfile={() => setPageView('profile')}
            onSelectTemplate={handleSelectTemplate}
            savedMemes={savedMemes}
          />
        )}

        {pageView === 'editor' && (
          <div id="meme-studio-workspace" className="max-w-7xl mx-auto px-3 sm:px-4 py-4 sm:py-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
              
              {/* Left Column: Meme Canvas Preview */}
              <div className="lg:col-span-6 xl:col-span-7 space-y-2.5 lg:sticky lg:top-20">
                <div className="flex items-center justify-between px-1">
                  <h2 className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-stone-400 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#4C9A2A]" />
                    <span>Live Studio Canvas</span>
                  </h2>
                  <span className="text-[10px] font-bold text-slate-500 dark:text-stone-400">
                    Touch elements to drag & position
                  </span>
                </div>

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

              {/* Right Column: Meme Editor Control Panels */}
              <div className="lg:col-span-6 xl:col-span-5">
                <MemeEditorControls
                  imageUrl={imageUrl}
                  getExportedImage={() => canvasRef.current?.exportImage('image/png') || ''}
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
                  onReset={handleResetEditor}
                  selectedElementId={selectedElementId}
                />
              </div>
            </div>
          </div>
        )}

        {pageView === 'gallery' && (
          <div className="max-w-7xl mx-auto px-3 sm:px-4 py-4 sm:py-6">
            <TemplateGallery
              onSelectTemplate={handleSelectTemplate}
              onUploadImage={handleUploadCustomImage}
              onOpenAiGen={() => setIsAiGenModalOpen(true)}
            />
          </div>
        )}

        {pageView === 'magic' && (
          <MagicVisionPage
            onApplyCaptions={handleApplyMagicCaptions}
            onNavigateStudio={() => setPageView('editor')}
          />
        )}

        {pageView === 'profile' && (
          <ProfilePage
            savedMemes={savedMemes}
            onDeleteMeme={handleDeleteSavedMeme}
            onLoadMeme={(dataUrl) => {
              setImageUrl(dataUrl);
              setPageView('editor');
              triggerToast('Loaded meme into Studio Editor!');
            }}
            onGoToStudio={() => setPageView('editor')}
            onOpenSettings={() => setIsSettingsOpen(true)}
          />
        )}
      </main>

      {/* Native Mobile Bottom Bar (Hidden on desktop md:) */}
      {showNav && (
        <MobileBottomNav
          activeTab={pageView}
          setActiveTab={(tab) => setPageView(tab)}
        />
      )}

      {/* Floating Quick Settings Button (Desktop & Tablet) */}
      {showNav && (
        <div className="hidden sm:block">
          <FloatingSettingsButton
            onClick={() => setIsSettingsOpen(true)}
            theme={theme}
          />
        </div>
      )}

      {/* MODAL POPUPS */}
      <MagicCaptionModal
        isOpen={isMagicModalOpen}
        onClose={() => setIsMagicModalOpen(false)}
        onApplyCaptions={handleApplyMagicCaptions}
        imageUrl={imageUrl}
      />

      <AiImageModal
        isOpen={isAiGenModalOpen}
        onClose={() => setIsAiGenModalOpen(false)}
        onSelectGeneratedImage={(genUrl) => {
          setImageUrl(genUrl);
          setIsAiGenModalOpen(false);
          setPageView('editor');
          triggerToast('AI generated background image loaded!');
        }}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        theme={theme}
        setTheme={setTheme}
        savedMemes={savedMemes}
        onDeleteMeme={handleDeleteSavedMeme}
        onLoadMeme={(dataUrl) => {
          setImageUrl(dataUrl);
          setIsSettingsOpen(false);
          setPageView('editor');
          triggerToast('Loaded saved meme into Studio!');
        }}
        onGoToStudio={() => {
          setIsSettingsOpen(false);
          setPageView('editor');
        }}
      />
    </SpatialCanvas>
  );
}
