import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3542;

// Increase payload limit for base64 image uploads
app.use(express.json({ limit: "25mb" }));

// Rate limit counter for client generations (3 per session/24h)
const MAX_GENERATIONS_PER_SESSION = 3;
const usageStore = new Map<string, { count: number; resetAt: number }>();

function getClientUsage(clientId: string): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const record = usageStore.get(clientId);

  if (!record || now > record.resetAt) {
    return { allowed: true, remaining: MAX_GENERATIONS_PER_SESSION };
  }

  const remaining = Math.max(0, MAX_GENERATIONS_PER_SESSION - record.count);
  return { allowed: remaining > 0, remaining };
}

function consumeClientLimit(clientId: string): number {
  const now = Date.now();
  const record = usageStore.get(clientId);

  if (!record || now > record.resetAt) {
    const resetAt = now + 24 * 60 * 60 * 1000;
    usageStore.set(clientId, { count: 1, resetAt });
    return MAX_GENERATIONS_PER_SESSION - 1;
  }

  record.count += 1;
  return Math.max(0, MAX_GENERATIONS_PER_SESSION - record.count);
}

// Initialize Gemini SDK lazily / safely
function getGeminiAI() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is missing.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// ----------------------------------------------------
// API Route: Vis Mimavizkx Social Media Captions & Aesthetic Matcher
// ----------------------------------------------------
app.post("/api/social-captions", async (req, res) => {
  const clientId = req.ip || "default-client";
  const usage = getClientUsage(clientId);

  if (!usage.allowed) {
    return res.status(429).json({
      error: "Generation limit reached (3/3 used). You have 0 generations remaining.",
      generationsLeft: 0,
      isLimitReached: true,
      captions: [
        {
          caption: "When you craft the ultimate meme and it hits the feed at peak hours 🚀🔥 #MemeLife #Mimavizkx #Viral",
          hook: "Peak meme energy achieved! 🚀",
          hashtags: ["#MemeLife", "#Mimavizkx", "#Viral"]
        },
        {
          caption: "Me pretending I have everything under control vs reality 🤖✨ #Relatable #AIHumor #Mimavizkx",
          hook: "Calculated error or master stroke? 🤔",
          hashtags: ["#Relatable", "#AIHumor", "#Mimavizkx"]
        },
        {
          caption: "100% human approved, 0% syntax error 💻⚡ #CoderHumor #Mimavizkx #Trending",
          hook: "Zero bugs detected in this vibe! 💯",
          hashtags: ["#CoderHumor", "#Mimavizkx", "#Trending"]
        }
      ],
      colorPalette: {
        textColor: "#FFD700",
        strokeColor: "#1A1A1A",
        reasoning: "High contrast Pepe Green & Midas Gold aesthetic matching Vis Mimavizkx"
      },
      recommendedFont: {
        fontFamily: "Impact, 'Arial Black', sans-serif",
        fontName: "Impact (Classic)",
        reasoning: "Bold impact meme style"
      },
      recommendedFilter: "cyberpunk",
      recommendedStickers: ["🤖", "🔥", "⚡"]
    });
  }

  try {
    const { image, context = "" } = req.body;
    if (!image) {
      return res.status(400).json({ error: "Image data or URL is required." });
    }

    const ai = getGeminiAI();

    // Prepare image inline data
    let base64Data = "";
    let mimeType = "image/jpeg";

    if (image.startsWith("data:")) {
      const matches = image.match(/^data:(image\/[a-zA-Z+]+);base64,(.+)$/);
      if (matches && matches.length === 3) {
        mimeType = matches[1];
        base64Data = matches[2];
      } else {
        base64Data = image.split(",")[1] || image;
      }
    } else if (image.startsWith("http://") || image.startsWith("https://")) {
      const imageRes = await fetch(image);
      const arrayBuffer = await imageRes.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      base64Data = buffer.toString("base64");
      const contentType = imageRes.headers.get("content-type");
      if (contentType) mimeType = contentType;
    } else {
      base64Data = image;
    }

    const systemInstruction = `You are Vis Mimavizkx AI, an elite viral social media strategist, aesthetic colorist, and non-human intelligence meme analyst.
ETHICAL MANDATE & HUMAN RIGHTS POLICY:
You MUST strictly adhere to ethical guidelines and human rights safety rules.
Do NOT generate or assist with any hate speech, violence, illegal activities, harassment, sexually explicit, or non-consensual content.
Ensure all outputs promote safe, creative, humorous, and respectful social media interactions.

TASKS:
1. Analyze the provided meme image visually.
2. Generate exactly 3 catchy, viral social media captions ready for Instagram, X/Twitter, TikTok, or Reddit. Each must include an attention-grabbing hook, emojis, and 3-5 trending hashtags.
3. Recommend an image-aware color palette matching the visual tones in the image: a text hex color and a stroke/outline hex color that will make meme text pop on this background.
4. Recommend the best matching font family for this image's mood (e.g. Impact, Comic Sans, Space Grotesk, Trebuchet, Georgia, etc.).
5. Recommend the single best filter preset for this image ('none', 'deep_fried', 'vintage', 'cyberpunk', 'grayscale', 'contrast', 'comic', or 'warm').
6. Recommend 3 emoji stickers that suit this image context.

Respond strictly in valid JSON conforming to the requested schema.`;

    const promptText = `Analyze this image and provide 3 catchy social media captions + visual design recommendations.
${context ? `Extra user context: "${context}".` : ""}`;

    const imagePart = {
      inlineData: {
        mimeType,
        data: base64Data,
      },
    };

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: {
        parts: [imagePart, { text: promptText }],
      },
      config: {
        systemInstruction,
        temperature: 0.9,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            captions: {
              type: Type.ARRAY,
              description: "Exactly 3 catchy social media captions with emojis and viral hashtags.",
              items: {
                type: Type.OBJECT,
                properties: {
                  caption: { type: Type.STRING, description: "Full caption post text including emojis and hashtags." },
                  hook: { type: Type.STRING, description: "Short viral hook opening sentence." },
                  hashtags: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: "3-5 relevant hashtags."
                  }
                },
                required: ["caption", "hook", "hashtags"]
              }
            },
            colorPalette: {
              type: Type.OBJECT,
              properties: {
                textColor: { type: Type.STRING, description: "Recommended text color hex code (e.g. #FFFFFF or #FFD700)." },
                strokeColor: { type: Type.STRING, description: "Recommended stroke/outline color hex code (e.g. #000000)." },
                reasoning: { type: Type.STRING, description: "Reason why these colors contrast nicely with the image." }
              },
              required: ["textColor", "strokeColor", "reasoning"]
            },
            recommendedFont: {
              type: Type.OBJECT,
              properties: {
                fontFamily: { type: Type.STRING, description: "CSS font family value." },
                fontName: { type: Type.STRING, description: "Display name of font." },
                reasoning: { type: Type.STRING, description: "Why this font matches the image criteria." }
              },
              required: ["fontFamily", "fontName", "reasoning"]
            },
            recommendedFilter: {
              type: Type.STRING,
              description: "One filter preset: 'none', 'deep_fried', 'vintage', 'cyberpunk', 'grayscale', 'contrast', 'comic', or 'warm'."
            },
            recommendedStickers: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Array of 3 recommended emoji stickers."
            }
          },
          required: ["captions", "colorPalette", "recommendedFont", "recommendedFilter", "recommendedStickers"]
        }
      }
    });

    const responseText = response.text || "{}";
    const parsedData = JSON.parse(responseText);

    const remaining = consumeClientLimit(clientId);

    return res.json({
      ...parsedData,
      generationsLeft: remaining,
      isLimitReached: false,
    });
  } catch (err: any) {
    console.error("Error generating social captions & aesthetics:", err);
    return res.status(500).json({
      error: err.message || "Failed to analyze image for social media captions",
      generationsLeft: 3,
      captions: [
        {
          caption: "When the algorithm gives you the perfect meme format 🤖🔥 #Mimavizkx #MemeCulture #Viral",
          hook: "Peak internet content right here! 🚀",
          hashtags: ["#Mimavizkx", "#MemeCulture", "#Viral"]
        },
        {
          caption: "Expectation vs Reality in 2026 💻✨ #Relatable #AIHumor #Mimavizkx",
          hook: "Can anyone else relate? 🤔",
          hashtags: ["#Relatable", "#AIHumor", "#Mimavizkx"]
        },
        {
          caption: "Zero bugs, maximum vibes ⚡💯 #TechMeme #Mimavizkx #Trending",
          hook: "Approved by 100% of developers! ☕",
          hashtags: ["#TechMeme", "#Mimavizkx", "#Trending"]
        }
      ],
      colorPalette: {
        textColor: "#FFFFFF",
        strokeColor: "#000000",
        reasoning: "Classic high-contrast white with black outline"
      },
      recommendedFont: {
        fontFamily: "Impact, 'Arial Black', sans-serif",
        fontName: "Impact (Classic)",
        reasoning: "Standard meme font"
      },
      recommendedFilter: "none",
      recommendedStickers: ["🤖", "🔥", "✨"]
    });
  }
});

// ----------------------------------------------------
// API Route: Magic Caption Generator (Multimodal Vision)
// ----------------------------------------------------
app.post("/api/magic-caption", async (req, res) => {
  try {
    const { image, tone = "Relatable & Witty", context = "" } = req.body;

    if (!image) {
      return res.status(400).json({ error: "Image data or URL is required." });
    }

    const ai = getGeminiAI();

    // Prepare image inline data
    let base64Data = "";
    let mimeType = "image/jpeg";

    if (image.startsWith("data:")) {
      const matches = image.match(/^data:(image\/[a-zA-Z+]+);base64,(.+)$/);
      if (matches && matches.length === 3) {
        mimeType = matches[1];
        base64Data = matches[2];
      } else {
        base64Data = image.split(",")[1] || image;
      }
    } else if (image.startsWith("http://") || image.startsWith("https://")) {
      // Fetch public URL to base64
      const imageRes = await fetch(image);
      const arrayBuffer = await imageRes.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      base64Data = buffer.toString("base64");
      const contentType = imageRes.headers.get("content-type");
      if (contentType) mimeType = contentType;
    } else {
      base64Data = image;
    }

    const systemInstruction = `You are Vis Mimavizkx AI, an elite internet meme creator, viral comedy genius, and non-human humor specialist.
ETHICAL MANDATE:
Strictly respect human rights and safety guidelines. Do NOT generate hateful, discriminatory, violent, or harassing content under any circumstances.

Generate exactly 5 distinct, hilarious, punchy meme captions tailored specifically to this image context.
Each caption should be formatted as a classic top-text / bottom-text pair.
Respond strictly in valid JSON using the required schema.`;

    const promptText = `Analyze this image and create 5 hilarious meme captions.
Desired Humor Tone / Vibe: ${tone}.
${context ? `Extra context provided by user: "${context}".` : ""}
Make sure the top and bottom text match standard meme formats.`;

    const imagePart = {
      inlineData: {
        mimeType,
        data: base64Data,
      },
    };

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: {
        parts: [imagePart, { text: promptText }],
      },
      config: {
        systemInstruction,
        temperature: 0.95,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          description: "List of 5 funny meme captions.",
          items: {
            type: Type.OBJECT,
            properties: {
              topText: {
                type: Type.STRING,
                description: "Upper text line of the meme (ALL CAPS preferred).",
              },
              bottomText: {
                type: Type.STRING,
                description: "Lower text line or punchline of the meme (ALL CAPS preferred).",
              },
              tone: {
                type: Type.STRING,
                description: "Humor style name (e.g. Sarcastic, Relatable, Tech Pain, Absurd, Wholesome).",
              },
              explanation: {
                type: Type.STRING,
                description: "Short 1-sentence explanation of why this joke fits the image context.",
              },
            },
            required: ["topText", "bottomText", "tone", "explanation"],
          },
        },
      },
    });

    const responseText = response.text || "[]";
    const captions = JSON.parse(responseText);

    return res.json({ captions });
  } catch (err: any) {
    console.error("Error generating magic captions:", err);
    return res.status(500).json({
      error: err.message || "Failed to generate magic captions",
      fallbackCaptions: [
        {
          topText: "WHEN THE AI SERVER FAILS",
          bottomText: "BUT YOU STILL MAKE A GREAT MEME ANYWAY",
          tone: "Relatable",
          explanation: "Fallback caption when API network issue occurs",
        },
        {
          topText: "MY LAST TWO BRAINCELLS",
          bottomText: "TRYING TO FIGURE OUT WHAT JUST HAPPENED",
          tone: "Absurd",
          explanation: "Classic internet confusion meme",
        },
        {
          topText: "ME LOOKING AT THIS IMAGE",
          bottomText: "ABSOLUTE ART",
          tone: "Wholesome",
          explanation: "Appreciation format",
        },
        {
          topText: "ME: I'LL BE PRODUCTIVE TODAY",
          bottomText: "ALSO ME AT 3 AM:",
          tone: "Sarcastic",
          explanation: "Procrastination humor",
        },
        {
          topText: "EXPECTATION vs REALITY",
          bottomText: "STILL 10/10 WOULD MEME AGAIN",
          tone: "Meta",
          explanation: "Meta meme review",
        },
      ],
    });
  }
});

// ----------------------------------------------------
// API Route: AI Meme Background Generator
// ----------------------------------------------------
app.post("/api/generate-ai-meme-image", async (req, res) => {
  try {
    const { prompt, aspectRatio = "1:1" } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required." });
    }

    const ai = getGeminiAI();

    // Check for unsafe or policy-violating prompts
    const memePrompt = `Meme stock template image: ${prompt}. Clean blank meme base background suitable for text overlays, cinematic or dramatic meme composition, high visual appeal, centered action. ETHICAL REQUIREMENT: Do not generate illegal, hateful, sexually explicit, harassing, or violent imagery. Respect human rights and safety guidelines.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-lite-image",
      contents: {
        parts: [{ text: memePrompt }],
      },
      config: {
        imageConfig: {
          aspectRatio: aspectRatio as any,
        },
      },
    });

    let imageUrl = "";
    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          imageUrl = `data:${part.inlineData.mimeType || "image/png"};base64,${part.inlineData.data}`;
          break;
        }
      }
    }

    if (!imageUrl) {
      return res.status(500).json({ error: "No image output received from AI." });
    }

    return res.json({ imageUrl });
  } catch (err: any) {
    console.error("Error generating AI image:", err);
    return res.status(500).json({ error: err.message || "Failed to generate AI background image" });
  }
});

// ----------------------------------------------------
// Express & Vite Server Setup
// ----------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`\n🚀 Vis Mimavizkx Server active & ready!`);
    console.log(`   ➜  Local:   http://localhost:${PORT}/`);
    console.log(`   ➜  Network: http://127.0.0.1:${PORT}/\n`);
  });
}

startServer();

