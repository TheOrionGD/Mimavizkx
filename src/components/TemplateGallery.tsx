import React, { useState } from 'react';
import { Search, Upload, Wand2, Sparkles, Image as ImageIcon } from 'lucide-react';
import { POPULAR_TEMPLATES } from '../data/templates';
import { MemeTemplate } from '../types';

interface TemplateGalleryProps {
  onSelectTemplate: (template: MemeTemplate) => void;
  onUploadImage: (dataUrl: string) => void;
  onOpenAiGen: () => void;
}

export const TemplateGallery: React.FC<TemplateGalleryProps> = ({
  onSelectTemplate,
  onUploadImage,
  onOpenAiGen,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', 'Trending', 'Classic', 'Animals', 'Work & Tech', 'Reactions'];

  const filteredTemplates = POPULAR_TEMPLATES.filter((tpl) => {
    const matchesCategory = selectedCategory === 'All' || tpl.category === selectedCategory;
    const matchesSearch =
      tpl.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tpl.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          onUploadImage(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          onUploadImage(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div id="template-gallery" className="space-y-6">
      
      {/* Upload Zone & AI Background Generator Header */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Upload Custom Image Box */}
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          className="neu-glass bg-white/80 dark:bg-slate-900 border-2 border-dashed border-slate-300 dark:border-slate-800 hover:border-amber-500/80 rounded-2xl p-6 text-center flex flex-col items-center justify-center gap-3 transition-all group cursor-pointer relative overflow-hidden shadow-sm"
        >
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="absolute inset-0 opacity-0 cursor-pointer z-10"
          />
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Upload className="w-6 h-6 text-amber-500 dark:text-amber-400" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-300 transition-colors">
              Upload Your Own Image
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Drag & drop image here or click to browse files</p>
          </div>
        </div>

        {/* Generate AI Meme Background */}
        <div
          onClick={onOpenAiGen}
          className="neu-glass bg-gradient-to-br from-purple-500/10 via-amber-500/5 to-purple-500/10 dark:from-slate-900 dark:via-purple-950/40 dark:to-slate-900 border border-purple-500/30 hover:border-purple-500/80 rounded-2xl p-6 text-center flex flex-col items-center justify-center gap-3 transition-all group cursor-pointer shadow-sm"
        >
          <div className="w-12 h-12 rounded-2xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Wand2 className="w-6 h-6 text-purple-600 dark:text-purple-300" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors flex items-center justify-center gap-1.5">
              <span>Generate AI Meme Image</span>
              <Sparkles className="w-3.5 h-3.5 text-purple-500 dark:text-purple-400" />
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Describe any scene to create a brand new custom template</p>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 neu-glass bg-white/90 dark:bg-slate-900/80 p-3 rounded-2xl border border-slate-200 dark:border-slate-800">
        
        {/* Category Tabs - Horizontally Scrollable on Mobile */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5 w-full sm:w-auto shrink-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search templates..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl pl-9 pr-3 py-1.5 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-amber-400 transition-colors"
          />
        </div>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
        {filteredTemplates.map((template) => (
          <div
            key={template.id}
            onClick={() => onSelectTemplate(template)}
            className="group neu-glass bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-500/60 rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl hover:shadow-amber-500/10 transition-all flex flex-col justify-between"
          >
            <div className="relative aspect-square overflow-hidden bg-slate-100 dark:bg-slate-950">
              <img
                src={template.url}
                alt={template.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                referrerPolicy="no-referrer"
              />
              <span className="absolute top-2 left-2 text-[9px] sm:text-[10px] font-extrabold uppercase tracking-wider px-1.5 sm:px-2 py-0.5 rounded-md bg-white/90 dark:bg-slate-950/80 backdrop-blur-md text-amber-600 dark:text-amber-300 border border-amber-500/30 truncate max-w-[85%]">
                {template.category}
              </span>
            </div>

            <div className="p-2.5 sm:p-3 bg-white dark:bg-slate-900 flex items-center justify-between border-t border-slate-200 dark:border-slate-800/80 min-w-0">
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200 group-hover:text-amber-600 dark:group-hover:text-amber-300 transition-colors truncate min-w-0 flex-1">
                {template.name}
              </span>
              <span className="text-[10px] text-amber-500 dark:text-amber-400 font-semibold group-hover:translate-x-0.5 transition-transform shrink-0 ml-1">
                Use &rarr;
              </span>
            </div>
          </div>
        ))}
      </div>

      {filteredTemplates.length === 0 && (
        <div className="text-center py-12 bg-white/60 dark:bg-slate-900/50 rounded-2xl border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 space-y-2">
          <ImageIcon className="w-8 h-8 text-slate-400 dark:text-slate-600 mx-auto" />
          <p className="text-sm font-semibold">No meme templates found matching "{searchQuery}"</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
            }}
            className="text-xs text-amber-500 dark:text-amber-400 hover:underline"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
};
