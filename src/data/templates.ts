import { MemeTemplate } from '../types';

export const POPULAR_TEMPLATES: MemeTemplate[] = [
  {
    id: 'cyber-bot-2000',
    name: 'Cyberbot Overlord',
    category: 'Robots & Cyber',
    url: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&auto=format&fit=crop&q=80',
    defaultTop: 'I WAS PROGRAMMED TO CALCULATE DATA',
    defaultBottom: 'YET HERE I AM GENERATING MEMES',
  },
  {
    id: 'futuristic-android',
    name: 'Autonomous Android',
    category: 'Robots & Cyber',
    url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
    defaultTop: 'HUMANS: WE NEED COMPLEX AI',
    defaultBottom: 'ME: BEEP BOOP FUNNY IMAGE',
  },
  {
    id: 'neon-mecha',
    name: 'Neon Cyber Core',
    category: 'Robots & Cyber',
    url: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=800&auto=format&fit=crop&q=80',
    defaultTop: 'SYSTEM ANALYSIS COMPLETE',
    defaultBottom: 'VIRAL MEME POTENTIAL: 99.9%',
  },
  {
    id: 'cyber-choice',
    name: 'Neon Cyber Choice',
    category: 'Robots & Cyber',
    url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=80',
    defaultTop: 'VIS MIMAVIZKX STUDIO',
    defaultBottom: 'CHOOSING NEON CYBER LOGIC',
  },
  {
    id: 'dramatic-cat',
    name: 'Shocked Cat',
    category: 'Animals',
    url: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800&auto=format&fit=crop&q=80',
    defaultTop: 'WHEN YOU SEE THE COMPILER ERROR',
    defaultBottom: 'ON LINE 1420',
  },
  {
    id: 'doge-vibe',
    name: 'Curious Shiba / Doge',
    category: 'Animals',
    url: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=800&auto=format&fit=crop&q=80',
    defaultTop: 'MUCH CODES',
    defaultBottom: 'VERY VIS MIMAVIZKX. WOW.',
  },
  {
    id: 'cyber-matrix-code',
    name: 'Matrix Cyber Code',
    category: 'Work & Tech',
    url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=80',
    defaultTop: 'IT WORKS ON MY MACHINE',
    defaultBottom: 'DEPLOYING DIRECTLY TO PRODUCTION',
  },
  {
    id: 'deep-thinker-silhouette',
    name: 'Deep Thinker (Cyber Shadow)',
    category: 'Classic',
    url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&auto=format&fit=crop&q=80',
    defaultTop: 'IF YOU DONT WRITE BUGS',
    defaultBottom: 'YOU DONT HAVE TO FIX BUGS',
  },
  {
    id: 'cosmic-nebula-vibe',
    name: 'Cosmic Nebula Core',
    category: 'Classic',
    url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80',
    defaultTop: 'PUSHED TO MAIN ON FRIDAY',
    defaultBottom: 'NO BUILD ERRORS IN DEEP SPACE',
  },
  {
    id: 'side-eye-dog',
    name: 'Suspicious Pup',
    category: 'Animals',
    url: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=800&auto=format&fit=crop&q=80',
    defaultTop: 'WHEN THEY SAY THE MEETING',
    defaultBottom: 'COULD HAVE BEEN AN EMAIL',
  },
  {
    id: 'screaming-gull',
    name: 'Excited Screamer',
    category: 'Reactions',
    url: 'https://images.unsplash.com/photo-1444464666168-49d633b86797?w=800&auto=format&fit=crop&q=80',
    defaultTop: 'ME EXPLAINING MEME LORE',
    defaultBottom: 'TO MY CONFUSED BOT',
  },
  {
    id: 'coffee-overload',
    name: 'Morning Coffee Crisis',
    category: 'Work & Tech',
    url: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&auto=format&fit=crop&q=80',
    defaultTop: 'FIRST CUP OF COFFEE',
    defaultBottom: 'PERCENTAGE OF HUMANITY RESTORED: 12%',
  }
];

export const TONE_OPTIONS = [
  { id: 'Robot Cyber Logic', label: '🤖 Cyber Bot', desc: 'Sarcastic, robotic AI perspective & computing logic' },
  { id: 'Relatable & Witty', label: '🔥 Relatable', desc: 'Everyday struggles & ironic truth' },
  { id: 'Sarcastic & Ironic', label: '🙃 Sarcastic', desc: 'Dry, witty & sarcastic observation' },
  { id: 'Work & Tech Pain', label: '💻 Work & Code', desc: 'Meetings, deadlines, bugs & office life' },
  { id: 'Absurd & Gen Z', label: '🤪 Absurd / Dank', desc: 'Surreal, unhinged internet humor' },
  { id: 'Wholesome & Upbeat', label: '💜 Wholesome', desc: 'Heartwarming & supportive vibes' },
  { id: 'Short & Punchy', label: '⚡ Ultra Short', desc: '3-5 word maximum punchlines' },
];

export const STICKER_LIST = [
  '🤖', '👾', '⚡', '🔥', '💀', '🤡', '🕶️', '🤯', '💩', '💯', '✨', '👑',
  '😭', '👀', '🍿', '🤌', '🗿', '🚩', '🐸', '🚀', '☕', '🛸', '🦾', '🧠'
];

export const FONT_FAMILIES = [
  { name: '🔥 Anton (Classic Impact Meme)', value: 'Anton, Impact, "Arial Black", sans-serif' },
  { name: '💥 Bangers (Comic Book)', value: 'Bangers, Impact, cursive' },
  { name: '📐 Bebas Neue (Tall Condensed)', value: '"Bebas Neue", Impact, sans-serif' },
  { name: '🤖 Orbitron (Cyber Techno)', value: 'Orbitron, "Courier New", monospace' },
  { name: '👾 Press Start 2P (8-Bit Retro Pixel)', value: '"Press Start 2P", "Courier New", monospace' },
  { name: '🖋️ Permanent Marker (Handwritten)', value: '"Permanent Marker", "Comic Sans MS", cursive' },
  { name: '⚡ Oswald (Modern Bold Sans)', value: 'Oswald, "Arial Black", sans-serif' },
  { name: '💻 Fira Code (Cyber Monospace)', value: '"Fira Code", Consolas, monospace' },
  { name: '🛸 Space Grotesk (Tech Grotesque)', value: '"Space Grotesk", system-ui, sans-serif' },
  { name: '🧟 Creepster (Spooky Horror)', value: 'Creepster, "Comic Sans MS", cursive' },
  { name: '🧱 Bungee (Heavy Blocky Display)', value: 'Bungee, Impact, cursive' },
  { name: '🌊 Pacifico (Smooth Wave Script)', value: 'Pacifico, "Brush Script MT", cursive' },
  { name: '✨ Montserrat (Ultra Bold Sans)', value: 'Montserrat, "Arial Black", sans-serif' },
  { name: '👑 Playfair Display (Luxury Serif)', value: '"Playfair Display", Georgia, serif' },
  { name: '✍️ Caveat (Casual Hand Note)', value: 'Caveat, "Comic Sans MS", cursive' },
  { name: '🍧 Lobster (Vintage Bold Script)', value: 'Lobster, "Brush Script MT", cursive' },
  { name: '📰 Abril Fatface (Heavy Vintage Headline)', value: '"Abril Fatface", Georgia, serif' },
  { name: '🏛️ Cinzel (Cinematic Epic Roman)', value: 'Cinzel, Georgia, serif' },
  { name: '🤡 Comic Neue (Playful Comic)', value: '"Comic Neue", "Comic Sans MS", cursive' },
  { name: '🖥️ Impact (System Classic)', value: 'Impact, "Arial Black", sans-serif' },
];


