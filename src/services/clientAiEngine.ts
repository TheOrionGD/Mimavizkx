// 100% Pure Client-Side AI Engine for Vis Mimavizkx
// Real Gemini 2.0 Flash API + Pollinations AI Image Generation

import { AiSocialAnalysisResponse } from '../types';
import { GEMINI_API_KEY } from '../config/aiConfig';

export interface MagicCaptionItem {
  topText: string;
  bottomText: string;
  tone: string;
  explanation: string;
}

export { GEMINI_API_KEY };

// -----------------------------------------------------------------------
// Gemini REST helper - works in Capacitor WebView (no Node SDK needed)
// -----------------------------------------------------------------------
const GEMINI_ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`;

async function callGemini(prompt: string, imageBase64?: string, imageMimeType?: string): Promise<string> {
  const parts: object[] = [];
  if (imageBase64 && imageMimeType) {
    parts.push({ inlineData: { mimeType: imageMimeType, data: imageBase64 } });
  }
  parts.push({ text: prompt });

  const body = {
    contents: [{ role: 'user', parts }],
    generationConfig: { temperature: 1.0, maxOutputTokens: 512 },
  };

  const response = await fetch(GEMINI_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Gemini API error ${response.status}: ${errText}`);
  }

  const data = await response.json();
  const text: string = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
  if (!text) throw new Error('Gemini returned empty response');
  return text.trim();
}

// Strip markdown code fences that Gemini sometimes wraps JSON in
function parseGeminiJson<T>(raw: string): T {
  const stripped = raw
    .replace(/^```(?:json)?\r?\n?/i, '')
    .replace(/\r?\n?```$/i, '')
    .trim();
  return JSON.parse(stripped) as T;
}

// -----------------------------------------------------------------------
// 1. Live AI Meme Background Generator (Pollinations AI - free, no auth)
// -----------------------------------------------------------------------
export async function generateClientAiMemeImageAsync(
  prompt: string,
  aspectRatio: string = '1:1'
): Promise<string> {
  let width = 1024;
  let height = 1024;
  if (aspectRatio === '16:9') { width = 1280; height = 720; }
  else if (aspectRatio === '9:16') { width = 720; height = 1280; }
  else if (aspectRatio === '4:3') { width = 1024; height = 768; }

  const seed = Math.floor(Math.random() * 999999);
  const encodedPrompt = encodeURIComponent(
    `meme background template image, ${prompt}, cinematic lighting, high quality, centered composition, clean background`
  );
  const liveAiUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=${width}&height=${height}&seed=${seed}&nologo=true&enhance=true`;

  return new Promise<string>((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    const timeout = setTimeout(() => reject(new Error('AI image generation timeout after 30s')), 30000);
    img.onload = () => { clearTimeout(timeout); resolve(liveAiUrl); };
    img.onerror = () => { clearTimeout(timeout); reject(new Error('Pollinations image load failed')); };
    img.src = liveAiUrl;
  });
}

// -----------------------------------------------------------------------
// 2. Real Gemini Magic Caption Generator (multimodal: image + tone + context)
// -----------------------------------------------------------------------
export async function generateClientMagicCaptions(
  tone: string = 'Relatable & Witty',
  context: string = '',
  imageBase64?: string,
  imageMimeType: string = 'image/jpeg'
): Promise<MagicCaptionItem[]> {
  const contextHint = context.trim() ? `Context/topic hint: "${context}"` : '';
  const imageNote = imageBase64 ? 'I am providing a meme image. Analyze what is shown in the image.' : '';

  const prompt = `You are a professional viral meme caption writer.
${imageNote}
${contextHint}
Humor tone requested: ${tone}

Generate exactly 5 unique, punchy meme caption pairs. Each TOP and BOTTOM text must be max 10 words, funny, and suitable as meme overlay text.

Return ONLY a valid JSON array (absolutely no markdown, no code fences, no explanation outside the JSON):
[
  { "topText": "...", "bottomText": "...", "tone": "${tone}", "explanation": "one-line reason" },
  { "topText": "...", "bottomText": "...", "tone": "${tone}", "explanation": "one-line reason" },
  { "topText": "...", "bottomText": "...", "tone": "${tone}", "explanation": "one-line reason" },
  { "topText": "...", "bottomText": "...", "tone": "${tone}", "explanation": "one-line reason" },
  { "topText": "...", "bottomText": "...", "tone": "${tone}", "explanation": "one-line reason" }
]`;

  const raw = await callGemini(prompt, imageBase64, imageMimeType);
  return parseGeminiJson<MagicCaptionItem[]>(raw);
}

// -----------------------------------------------------------------------
// 3. Real Gemini Social Caption & Aesthetic Analyzer
// -----------------------------------------------------------------------
export async function generateClientSocialAnalysis(
  topText: string,
  bottomText: string,
  imageBase64?: string,
  imageMimeType: string = 'image/jpeg'
): Promise<AiSocialAnalysisResponse> {
  const memeText = `${topText} / ${bottomText}`.trim() || 'UNTITLED MEME';
  const imageNote = imageBase64 ? 'I am providing the meme image - analyze its visual style, dominant colors and mood.' : '';

  const prompt = `You are a viral social media content strategist and meme analytics expert.
${imageNote}
Meme text: "${memeText}"

Based on the meme text${imageBase64 ? ' and image' : ''}, generate:
1. Three distinct social media captions with relevant hashtags and engaging hooks.
2. Best text color and stroke/outline color for this meme (as hex codes).
3. Best font from: Impact, Anton, Bangers, Orbitron, "Press Start 2P", Oswald.
4. Best visual filter: one of [none, deep_fried, vintage, cyberpunk, grayscale, contrast, comic, warm].

Return ONLY valid JSON (no markdown, no code fences, no extra text):
{
  "captions": [
    { "caption": "full caption text with hashtags", "hook": "short engaging hook", "hashtags": ["#tag1", "#tag2", "#tag3", "#tag4"] },
    { "caption": "...", "hook": "...", "hashtags": ["#tag1", "#tag2", "#tag3", "#tag4"] },
    { "caption": "...", "hook": "...", "hashtags": ["#tag1", "#tag2", "#tag3", "#tag4"] }
  ],
  "colorPalette": { "textColor": "#HEXCODE", "strokeColor": "#HEXCODE", "reasoning": "brief explanation" },
  "recommendedFont": { "fontFamily": "exact CSS font-family value", "fontName": "Human Readable Name", "reasoning": "brief explanation" },
  "recommendedFilter": "none",
  "recommendedStickers": ["emoji1", "emoji2", "emoji3"],
  "generationsLeft": 999,
  "isLimitReached": false
}`;

  const raw = await callGemini(prompt, imageBase64, imageMimeType);
  return parseGeminiJson<AiSocialAnalysisResponse>(raw);
}

// -----------------------------------------------------------------------
// 4. Real Gemini Magic Vision: Topic → 3 Meme Caption Pairs
// -----------------------------------------------------------------------
export async function generateMagicVisionCaptions(
  topic: string,
  toneId: string
): Promise<{ top: string; bottom: string }[]> {
  const toneMap: Record<string, string> = {
    sarcastic: 'sharp sarcastic irony and dry wit observations',
    genz: 'Gen Z brainrot slang: no cap, fr fr, its giving, lowkey, NPC energy, slay',
    crypto: 'crypto/tech bro energy: to the moon, WAGMI, this is the way, AI disruption, diamond hands',
    wholesome: 'wholesome, heartwarming, universally relatable and uplifting',
  };
  const toneDesc = toneMap[toneId] || 'relatable and witty';

  const prompt = `You are a viral meme writer specializing in ${toneDesc} humor.
Topic: "${topic || 'everyday relatable life moments'}"

Create exactly 3 completely different meme caption pairs. Rules:
- Each TOP and BOTTOM text: max 10 words, immediately funny
- Use ${toneDesc} style consistently
- All 3 must have distinctly different angles/jokes

Return ONLY a valid JSON array (no markdown, no code fences, nothing outside the JSON):
[
  { "top": "TOP TEXT HERE", "bottom": "BOTTOM TEXT HERE" },
  { "top": "DIFFERENT TOP", "bottom": "DIFFERENT BOTTOM" },
  { "top": "ANOTHER TOP", "bottom": "ANOTHER BOTTOM" }
]`;

  const raw = await callGemini(prompt);
  return parseGeminiJson<{ top: string; bottom: string }[]>(raw);
}

// -----------------------------------------------------------------------
// Helper: Convert image URL/dataURL to base64 for Gemini multimodal
// -----------------------------------------------------------------------
export async function imageUrlToBase64(url: string): Promise<{ base64: string; mimeType: string }> {
  if (url.startsWith('data:')) {
    const [meta, base64] = url.split(',');
    const mimeType = meta.match(/data:([^;]+)/)?.[1] ?? 'image/jpeg';
    return { base64, mimeType };
  }

  // For external URLs, fetch and convert
  const response = await fetch(url, { mode: 'cors' });
  if (!response.ok) throw new Error(`Failed to fetch image for AI: ${response.status}`);
  const blob = await response.blob();
  const mimeType = blob.type || 'image/jpeg';

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      resolve({ base64: dataUrl.split(',')[1], mimeType });
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}
