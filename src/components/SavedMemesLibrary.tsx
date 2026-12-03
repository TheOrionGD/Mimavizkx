import React from 'react';
import { Download, Trash2, ExternalLink, Bookmark, Sparkles } from 'lucide-react';
import { SavedMeme } from '../types';

interface SavedMemesLibraryProps {
  savedMemes: SavedMeme[];
  onDeleteMeme: (id: string) => void;
  onLoadMeme: (dataUrl: string) => void;
  onGoToStudio: () => void;
}

export const SavedMemesLibrary: React.FC<SavedMemesLibraryProps> = ({
  savedMemes,
  onDeleteMeme,
  onLoadMeme,
  onGoToStudio,
}) => {
  const handleDownload = (meme: SavedMeme) => {
    const link = document.createElement('a');
    link.download = `MemeMagic-${meme.title || 'Meme'}-${Date.now()}.png`;
    link.href = meme.dataUrl;
    link.click();
  };

  return (
    <div id="saved-memes-library" className="space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-amber-500 dark:text-amber-400" />
            <span>Saved Memes Library</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Your custom created memes saved locally in browser memory</p>
        </div>
        <button
          onClick={onGoToStudio}
          className="px-4 py-2 rounded-xl text-xs font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 flex items-center gap-1.5 transition-all shadow-md shadow-amber-500/20"
        >
          <Sparkles className="w-3.5 h-3.5 fill-slate-950" />
          <span>Create New Meme</span>
        </button>
      </div>

      {savedMemes.length === 0 ? (
        <div className="text-center py-16 neu-glass bg-white/70 dark:bg-slate-900/60 rounded-2xl border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 space-y-4 shadow-sm">
          <Bookmark className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto" />
          <div>
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">No Saved Memes Yet</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto mt-1">
              Create a meme in the Studio and click "Save to Library" to keep a permanent copy here!
            </p>
          </div>
          <button
            onClick={onGoToStudio}
            className="px-5 py-2.5 rounded-xl font-bold text-xs bg-purple-600 hover:bg-purple-500 text-white transition-all shadow-md shadow-purple-500/20"
          >
            Open Studio Editor
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {savedMemes.map((meme) => (
            <div
              key={meme.id}
              className="neu-glass bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between group hover:border-slate-300 dark:hover:border-slate-700 transition-all"
            >
              <div className="relative aspect-square bg-slate-100 dark:bg-slate-950 flex items-center justify-center p-2">
                <img
                  src={meme.dataUrl}
                  alt={meme.title}
                  className="max-h-full max-w-full object-contain rounded-lg shadow-md"
                />
              </div>

              <div className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold text-slate-900 dark:text-slate-200 truncate">{meme.title || 'Custom Meme'}</span>
                  <span className="text-[10px] text-slate-400 dark:text-slate-500">
                    {new Date(meme.createdAt).toLocaleDateString()}
                  </span>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <button
                    onClick={() => handleDownload(meme)}
                    className="flex-1 py-1.5 bg-emerald-50 dark:bg-slate-800 hover:bg-emerald-100 dark:hover:bg-slate-700 text-emerald-700 dark:text-emerald-300 rounded-lg text-xs font-bold flex items-center justify-center gap-1 transition-all border border-emerald-200/60 dark:border-transparent"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </button>

                  <button
                    onClick={() => onLoadMeme(meme.dataUrl)}
                    className="py-1.5 px-3 bg-purple-50 dark:bg-slate-800 hover:bg-purple-100 dark:hover:bg-slate-700 text-purple-700 dark:text-purple-300 rounded-lg text-xs font-bold flex items-center gap-1 transition-all border border-purple-200/60 dark:border-transparent"
                    title="Load back into studio"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>

                  <button
                    onClick={() => onDeleteMeme(meme.id)}
                    className="p-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-rose-100 dark:hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 rounded-lg transition-all border border-slate-200 dark:border-transparent"
                    title="Delete saved meme"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
