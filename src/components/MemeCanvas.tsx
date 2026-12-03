import React, { useRef, useEffect, useState, useImperativeHandle, forwardRef, useCallback } from 'react';
import { CustomTextNode, StickerNode, FilterPreset, AspectRatio } from '../types';

export interface MemeCanvasRef {
  exportImage: (format?: 'image/png' | 'image/jpeg') => string;
}

interface MemeCanvasProps {
  imageUrl: string;
  topText: string;
  bottomText: string;
  fontSize: number;
  textColor: string;
  strokeColor: string;
  strokeWidth: number;
  fontFamily: string;
  isUppercase: boolean;
  filterPreset: FilterPreset;
  aspectRatio: AspectRatio;
  customTextNodes: CustomTextNode[];
  stickers: StickerNode[];
  showWatermark: boolean;
  onUpdateTextNodePosition?: (id: string, x: number, y: number) => void;
  onUpdateStickerPosition?: (id: string, x: number, y: number) => void;
  selectedElementId?: string | null;
  setSelectedElementId?: (id: string | null) => void;
}

export const MemeCanvas = forwardRef<MemeCanvasRef, MemeCanvasProps>(({
  imageUrl,
  topText,
  bottomText,
  fontSize,
  textColor,
  strokeColor,
  strokeWidth,
  fontFamily,
  isUppercase,
  filterPreset,
  aspectRatio,
  customTextNodes,
  stickers,
  showWatermark,
  onUpdateTextNodePosition,
  onUpdateStickerPosition,
  selectedElementId,
  setSelectedElementId,
}, ref) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [imageObj, setImageObj] = useState<HTMLImageElement | null>(null);
  const [imageLoaded, setImageLoaded] = useState<boolean>(false);
  const [logoObj, setLogoObj] = useState<HTMLImageElement | null>(null);

  // Load App Watermark Logo Image
  useEffect(() => {
    const logo = new Image();
    logo.crossOrigin = 'anonymous';
    logo.onload = () => setLogoObj(logo);
    logo.src = '/src/assets/images/mimavizkx_logo_1785508043257.jpg';
  }, []);

  // Dragging state
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dragType, setDragType] = useState<'text' | 'sticker' | null>(null);

  // Load Image with crossOrigin handling
  useEffect(() => {
    setImageLoaded(false);
    const img = new Image();
    img.crossOrigin = 'anonymous';

    img.onload = () => {
      setImageObj(img);
      setImageLoaded(true);
    };

    img.onerror = () => {
      // Retry without crossOrigin if CORS issues occur
      const fallbackImg = new Image();
      fallbackImg.onload = () => {
        setImageObj(fallbackImg);
        setImageLoaded(true);
      };
      fallbackImg.src = imageUrl;
    };

    img.src = imageUrl;
  }, [imageUrl]);

  // Core Canvas Drawing Function
  const renderCanvas = useCallback((isExportMode: boolean = false) => {
    const canvas = canvasRef.current;
    if (!canvas || !imageObj || !imageLoaded) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Calculate canvas size based on aspect ratio or original image dimensions
    let targetWidth = imageObj.naturalWidth || 800;
    let targetHeight = imageObj.naturalHeight || 800;

    if (aspectRatio === '1:1') {
      const side = Math.max(targetWidth, targetHeight);
      targetWidth = side;
      targetHeight = side;
    } else if (aspectRatio === '4:5') {
      targetWidth = 800;
      targetHeight = 1000;
    } else if (aspectRatio === '16:9') {
      targetWidth = 1000;
      targetHeight = 562;
    } else if (aspectRatio === '9:16') {
      targetWidth = 562;
      targetHeight = 1000;
    }

    canvas.width = targetWidth;
    canvas.height = targetHeight;

    // Clear canvas
    ctx.clearRect(0, 0, targetWidth, targetHeight);

    // Apply Filter Previews before drawing image
    ctx.filter = 'none';
    if (filterPreset === 'grayscale') {
      ctx.filter = 'grayscale(100%)';
    } else if (filterPreset === 'deep_fried') {
      ctx.filter = 'contrast(220%) saturate(350%) brightness(110%)';
    } else if (filterPreset === 'vintage') {
      ctx.filter = 'sepia(60%) contrast(110%) brightness(90%)';
    } else if (filterPreset === 'cyberpunk') {
      ctx.filter = 'hue-rotate(280deg) saturate(220%) contrast(125%)';
    } else if (filterPreset === 'contrast') {
      ctx.filter = 'contrast(150%) brightness(105%)';
    } else if (filterPreset === 'comic') {
      ctx.filter = 'saturate(250%) contrast(140%)';
    } else if (filterPreset === 'warm') {
      ctx.filter = 'sepia(25%) saturate(150%) brightness(105%)';
    }

    // Draw Image (letterboxed if aspect ratio fixed)
    const imgRatio = imageObj.naturalWidth / imageObj.naturalHeight;
    const canvasRatio = targetWidth / targetHeight;

    let drawWidth = targetWidth;
    let drawHeight = targetHeight;
    let drawX = 0;
    let drawY = 0;

    if (aspectRatio !== 'original') {
      if (imgRatio > canvasRatio) {
        drawHeight = targetWidth / imgRatio;
        drawY = (targetHeight - drawHeight) / 2;
      } else {
        drawWidth = targetHeight * imgRatio;
        drawX = (targetWidth - drawWidth) / 2;
      }
      // Fill black letterbox background
      ctx.fillStyle = '#1A1A1A';
      ctx.fillRect(0, 0, targetWidth, targetHeight);
    }

    ctx.drawImage(imageObj, drawX, drawY, drawWidth, drawHeight);

    // Reset filter for text & overlays to prevent artifacts
    ctx.filter = 'none';

    // Helper: Wrap text into multi-line if too long, handling long words gracefully
    const wrapText = (text: string, maxWidth: number): string[] => {
      const words = text.split(' ');
      const lines: string[] = [];
      let currentLine = '';

      for (let i = 0; i < words.length; i++) {
        const word = words[i];
        // If a single word itself exceeds maxWidth, force-break the word
        if (ctx.measureText(word).width > maxWidth) {
          if (currentLine) {
            lines.push(currentLine);
            currentLine = '';
          }
          let subWord = '';
          for (let c = 0; c < word.length; c++) {
            if (ctx.measureText(subWord + word[c]).width > maxWidth && subWord) {
              lines.push(subWord);
              subWord = word[c];
            } else {
              subWord += word[c];
            }
          }
          if (subWord) currentLine = subWord;
          continue;
        }

        const testLine = currentLine ? `${currentLine} ${word}` : word;
        const metrics = ctx.measureText(testLine);
        if (metrics.width > maxWidth && currentLine) {
          lines.push(currentLine);
          currentLine = word;
        } else {
          currentLine = testLine;
        }
      }
      if (currentLine) lines.push(currentLine);
      return lines;
    };

    // Helper: Render Meme Text Block
    const renderMemeText = (
      text: string,
      x: number,
      y: number,
      size: number,
      color: string,
      sColor: string,
      sWidth: number,
      fFamily: string,
      upper: boolean,
      align: 'center' | 'left' = 'center',
      baseline: 'top' | 'bottom' | 'middle' = 'top'
    ) => {
      if (!text.trim()) return;

      const formattedText = upper ? text.toUpperCase() : text;
      const maxWidth = targetWidth * 0.92;
      
      let scaledFontSize = Math.max(14, Math.round((size / 600) * targetWidth));
      ctx.font = `900 ${scaledFontSize}px ${fFamily || 'Impact, sans-serif'}`;
      
      let lines = wrapText(formattedText, maxWidth);

      // Dynamically scale down font if caption has > 3 lines to prevent canvas text overflow
      if (lines.length > 3) {
        scaledFontSize = Math.max(12, Math.round(scaledFontSize * (2.8 / lines.length)));
        ctx.font = `900 ${scaledFontSize}px ${fFamily || 'Impact, sans-serif'}`;
        lines = wrapText(formattedText, maxWidth);
      }

      ctx.save();
      ctx.filter = 'none';
      ctx.textAlign = align;
      ctx.textBaseline = baseline;
      ctx.fillStyle = color || '#FFFFFF';
      ctx.strokeStyle = sColor || '#000000';
      ctx.lineWidth = Math.max(1, Math.round((sWidth / 600) * targetWidth));
      ctx.lineJoin = 'round';
      ctx.miterLimit = 2;

      // Drop shadow effect
      ctx.shadowColor = 'rgba(0, 0, 0, 0.85)';
      ctx.shadowBlur = Math.round(scaledFontSize * 0.12);
      ctx.shadowOffsetX = 2;
      ctx.shadowOffsetY = 2;

      const lineHeight = scaledFontSize * 1.15;

      let startY = y;
      if (baseline === 'bottom') {
        startY = y - (lines.length - 1) * lineHeight;
      }

      lines.forEach((line, index) => {
        const lineY = startY + index * lineHeight;
        ctx.strokeText(line, x, lineY);
        ctx.fillText(line, x, lineY);
      });

      ctx.restore();
    };

    // 1. Draw Top Text
    if (topText) {
      renderMemeText(
        topText,
        targetWidth / 2,
        targetHeight * 0.04,
        fontSize,
        textColor,
        strokeColor,
        strokeWidth,
        fontFamily,
        isUppercase,
        'center',
        'top'
      );
    }

    // 2. Draw Bottom Text
    if (bottomText) {
      renderMemeText(
        bottomText,
        targetWidth / 2,
        targetHeight * 0.94,
        fontSize,
        textColor,
        strokeColor,
        strokeWidth,
        fontFamily,
        isUppercase,
        'center',
        'bottom'
      );
    }

    // 3. Draw Extra Custom Text Nodes
    customTextNodes.forEach((node) => {
      const xPx = (node.x / 100) * targetWidth;
      const yPx = (node.y / 100) * targetHeight;

      ctx.save();
      if (node.rotation) {
        ctx.translate(xPx, yPx);
        ctx.rotate((node.rotation * Math.PI) / 180);
        ctx.translate(-xPx, -yPx);
      }

      renderMemeText(
        node.text,
        xPx,
        yPx,
        node.fontSize,
        node.color,
        node.strokeColor,
        node.strokeWidth,
        node.fontFamily,
        node.isUppercase,
        'center',
        'middle'
      );

      // Draw Selection Outline if selected (and NOT in export mode)
      if (!isExportMode && selectedElementId === node.id) {
        ctx.strokeStyle = '#FFD700';
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 4]);
        ctx.strokeRect(xPx - 100, yPx - 30, 200, 60);
        ctx.setLineDash([]);
      }

      ctx.restore();
    });

    // 4. Draw Stickers (Emojis - cleaned without outer bounding box artifacts)
    stickers.forEach((sticker) => {
      const xPx = (sticker.x / 100) * targetWidth;
      const yPx = (sticker.y / 100) * targetHeight;
      const emojiSize = Math.max(24, Math.round((sticker.size / 600) * targetWidth));

      ctx.save();
      ctx.translate(xPx, yPx);
      if (sticker.rotation) {
        ctx.rotate((sticker.rotation * Math.PI) / 180);
      }

      // Explicitly reset any filter or shadow for clean emoji rendering
      ctx.filter = 'none';
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 0;

      ctx.font = `${emojiSize}px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(sticker.emoji, 0, 0);

      // Draw Selection Outline only if explicitly selected and NOT exporting
      if (!isExportMode && selectedElementId === sticker.id) {
        ctx.strokeStyle = '#4C9A2A';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 3]);
        ctx.beginPath();
        ctx.arc(0, 0, emojiSize * 0.65, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      ctx.restore();
    });

    // 5. Draw Watermark if enabled
    if (showWatermark) {
      const wFontSize = Math.max(12, Math.round(targetWidth * 0.026));
      const badgeSize = Math.max(20, Math.round(targetWidth * 0.045));
      ctx.save();

      // Draw Logo Image if available
      if (logoObj) {
        const logoX = targetWidth - 16 - badgeSize;
        const logoY = targetHeight - 12 - badgeSize;

        ctx.save();
        ctx.shadowColor = 'rgba(0, 0, 0, 0.8)';
        ctx.shadowBlur = 6;
        
        // Circular clip for logo
        ctx.beginPath();
        ctx.arc(logoX + badgeSize / 2, logoY + badgeSize / 2, badgeSize / 2, 0, Math.PI * 2);
        ctx.closePath();
        ctx.clip();
        ctx.drawImage(logoObj, logoX, logoY, badgeSize, badgeSize);
        ctx.restore();

        // Draw Text next to logo
        ctx.font = `900 ${wFontSize}px system-ui, sans-serif`;
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#FFD700';
        ctx.shadowColor = 'rgba(0, 0, 0, 0.95)';
        ctx.shadowBlur = 4;
        ctx.fillText('Vis Mimavizkx', logoX - 8, logoY + badgeSize / 2);
      } else {
        ctx.font = `bold ${wFontSize}px sans-serif`;
        ctx.textAlign = 'right';
        ctx.textBaseline = 'bottom';
        ctx.fillStyle = 'rgba(255, 215, 0, 0.9)';
        ctx.shadowColor = 'rgba(0, 0, 0, 0.9)';
        ctx.shadowBlur = 4;
        ctx.fillText('⚡ Vis Mimavizkx', targetWidth - 16, targetHeight - 12);
      }

      ctx.restore();
    }
  }, [
    imageObj,
    imageLoaded,
    topText,
    bottomText,
    fontSize,
    textColor,
    strokeColor,
    strokeWidth,
    fontFamily,
    isUppercase,
    filterPreset,
    aspectRatio,
    customTextNodes,
    stickers,
    showWatermark,
    selectedElementId,
    logoObj,
  ]);

  // Expose clean export method to parent
  useImperativeHandle(ref, () => ({
    exportImage: (format = 'image/png') => {
      if (!canvasRef.current) return '';
      // Render without any selection boxes
      renderCanvas(true);
      const dataUrl = canvasRef.current.toDataURL(format, 0.95);
      // Re-render normal view
      renderCanvas(false);
      return dataUrl;
    },
  }), [renderCanvas]);

  // Render Canvas on state changes
  useEffect(() => {
    renderCanvas(false);
  }, [renderCanvas]);

  // Handle Dragging Interaction
  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const clickXPercent = ((e.clientX - rect.left) / rect.width) * 100;
    const clickYPercent = ((e.clientY - rect.top) / rect.height) * 100;

    // Check if clicked near a sticker
    for (const sticker of stickers) {
      const dist = Math.hypot(clickXPercent - sticker.x, clickYPercent - sticker.y);
      if (dist < 8) {
        setDraggingId(sticker.id);
        setDragType('sticker');
        if (setSelectedElementId) setSelectedElementId(sticker.id);
        return;
      }
    }

    // Check if clicked near a custom text node
    for (const node of customTextNodes) {
      const dist = Math.hypot(clickXPercent - node.x, clickYPercent - node.y);
      if (dist < 10) {
        setDraggingId(node.id);
        setDragType('text');
        if (setSelectedElementId) setSelectedElementId(node.id);
        return;
      }
    }

    // Deselect if clicked blank area
    if (setSelectedElementId) setSelectedElementId(null);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!draggingId || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const xPercent = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const yPercent = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));

    if (dragType === 'text' && onUpdateTextNodePosition) {
      onUpdateTextNodePosition(draggingId, Math.round(xPercent), Math.round(yPercent));
    } else if (dragType === 'sticker' && onUpdateStickerPosition) {
      onUpdateStickerPosition(draggingId, Math.round(xPercent), Math.round(yPercent));
    }
  };

  const handlePointerUp = () => {
    setDraggingId(null);
    setDragType(null);
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full flex items-center justify-center bg-slate-100 dark:bg-[#1A1A1A] neu-glass-inset rounded-2xl p-2 sm:p-4 border border-slate-300/80 dark:border-emerald-900/40 shadow-xl min-h-[320px] sm:min-h-[460px] overflow-hidden group select-none"
    >
      {!imageLoaded && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-white/95 dark:bg-[#1A1A1A]/95 text-[#4C9A2A] z-10">
          <div className="w-9 h-9 border-4 border-[#4C9A2A] border-t-transparent rounded-full animate-spin" />
          <span className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-emerald-400">Vis Mimavizkx Engine Loading...</span>
        </div>
      )}

      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        className="max-w-full max-h-[62vh] object-contain rounded-xl shadow-2xl cursor-grab active:cursor-grabbing border border-stone-800 touch-none"
      />
    </div>
  );
});

MemeCanvas.displayName = 'MemeCanvas';

