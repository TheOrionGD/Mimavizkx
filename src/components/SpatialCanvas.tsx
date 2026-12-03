import React, { useState, useRef, ReactNode } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, ArrowLeft, Sparkles, User, Sun, Moon } from 'lucide-react';
import { CinematicParticleCanvas, PageViewType } from './CinematicParticleCanvas';

interface SpatialCanvasProps {
  children: ReactNode;
  pageView: PageViewType;
  theme: 'dark' | 'light';
  setTheme: (t: 'dark' | 'light') => void;
  onNavigateProfile?: () => void;
  onNavigateHome?: () => void;
}

export const SpatialCanvas: React.FC<SpatialCanvasProps> = ({
  children,
  pageView,
  theme,
  setTheme,
  onNavigateProfile,
  onNavigateHome,
}) => {
  const [scale, setScale] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement | null>(null);

  const isDark = theme === 'dark';

  const resetView = () => {
    setScale(1);
    setPan({ x: 0, y: 0 });
  };

  // Mouse wheel zoom logic
  const handleWheel = (e: React.WheelEvent) => {
    // Only zoom if Ctrl is pressed or if scrolling background
    if (e.ctrlKey) {
      e.preventDefault();
      const zoomFactor = e.deltaY < 0 ? 1.05 : 0.95;
      setScale((prev) => Math.min(Math.max(0.7, prev * zoomFactor), 1.4));
    }
  };

  // Drag pan logic
  const handleMouseDown = (e: React.MouseEvent) => {
    // Only pan if clicking direct background or container
    if ((e.target as HTMLElement).closest('button, input, select, textarea, canvas, a, .interactive-card')) {
      return;
    }
    setIsDragging(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPan({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <div
      ref={containerRef}
      onWheel={handleWheel}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      className={`min-h-screen w-full relative overflow-x-hidden transition-colors duration-300 select-none bg-[#111111] text-[#FFFFFF] ${
        isDragging ? 'cursor-grabbing' : ''
      }`}
    >
      {/* Dynamic 3D Cinematic Particle Canvas Field */}
      <CinematicParticleCanvas pageView={pageView} particleCount={70} />

      {/* Floating Spatial Controls Bar (Desktop Only) */}
      <div className="hidden md:flex fixed bottom-6 left-6 z-50 items-center space-x-2.5 pointer-events-auto">
        {/* Zoom Controls */}
        <div className="flex items-center neu-glass rounded-2xl p-1 shadow-lg space-x-1 border border-white/10">
          <button
            onClick={() => setScale((s) => Math.min(1.35, s + 0.1))}
            className="p-1.5 rounded-xl text-stone-300 hover:text-[#4C9A2A] hover:bg-stone-800 transition-all"
            title="Zoom In"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <div className="text-[11px] font-bold text-stone-300 w-9 text-center font-mono">
            {Math.round(scale * 100)}%
          </div>
          <button
            onClick={() => setScale((s) => Math.max(0.75, s - 0.1))}
            className="p-1.5 rounded-xl text-stone-300 hover:text-[#4C9A2A] hover:bg-stone-800 transition-all"
            title="Zoom Out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>

          {(scale !== 1 || pan.x !== 0 || pan.y !== 0) && (
            <>
              <div className="w-px h-4 bg-stone-700 mx-0.5" />
              <button
                onClick={resetView}
                className="p-1.5 rounded-xl text-[#4C9A2A] hover:bg-emerald-950/30 transition-all flex items-center gap-1 text-xs font-bold"
                title="Reset View"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="text-[10px] hidden sm:inline">Reset</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Main Canvas Viewport Transform Layer */}
      <div
        className="w-full min-h-screen relative origin-center transition-transform duration-200 ease-out z-10"
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${scale})`,
        }}
      >
        {children}
      </div>
    </div>
  );
};
