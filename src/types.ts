export interface MemeTemplate {
  id: string;
  name: string;
  category: 'Trending' | 'Classic' | 'Animals' | 'Work & Tech' | 'Reactions' | 'AI Generated' | 'Robots & Cyber';
  url: string;
  defaultTop?: string;
  defaultBottom?: string;
}

export interface CaptionSuggestion {
  topText: string;
  bottomText: string;
  tone: string;
  explanation: string;
}

export interface SocialCaption {
  caption: string;
  hook: string;
  hashtags: string[];
}

export interface ColorPaletteSuggestion {
  textColor: string;
  strokeColor: string;
  reasoning: string;
}

export interface FontSuggestion {
  fontFamily: string;
  fontName: string;
  reasoning: string;
}

export interface AiSocialAnalysisResponse {
  captions: SocialCaption[];
  colorPalette: ColorPaletteSuggestion;
  recommendedFont: FontSuggestion;
  recommendedFilter: FilterPreset;
  recommendedStickers: string[];
  generationsLeft: number;
  isLimitReached?: boolean;
}

export interface CustomTextNode {
  id: string;
  text: string;
  x: number; // percentage 0 - 100
  y: number; // percentage 0 - 100
  fontSize: number; // in px at base scale
  color: string;
  strokeColor: string;
  strokeWidth: number;
  fontFamily: string;
  isUppercase: boolean;
  rotation: number;
}

export interface StickerNode {
  id: string;
  emoji: string;
  x: number; // percentage 0 - 100
  y: number; // percentage 0 - 100
  size: number;
  rotation: number;
}

export type FilterPreset =
  | 'none'
  | 'deep_fried'
  | 'vintage'
  | 'cyberpunk'
  | 'grayscale'
  | 'contrast'
  | 'comic'
  | 'warm';

export type AspectRatio = 'original' | '1:1' | '4:5' | '16:9' | '9:16';

export interface SavedMeme {
  id: string;
  title: string;
  dataUrl: string;
  createdAt: number;
  templateUrl?: string;
}

