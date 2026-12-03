// Client-side Fallback AI Meme Background Generator
// Renders high-quality 2026 AI styled meme template base images on HTML5 Canvas when offline or server API unavailable

export function generateFallbackAiMemeImage(prompt: string, aspectRatio: string = '1:1'): string {
  const canvas = document.createElement('canvas');
  let width = 800;
  let height = 800;

  if (aspectRatio === '16:9') {
    width = 960;
    height = 540;
  } else if (aspectRatio === '9:16') {
    width = 540;
    height = 960;
  } else if (aspectRatio === '4:3') {
    width = 800;
    height = 600;
  }

  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const promptLower = prompt.toLowerCase();

  // Create artistic background gradient matching prompt vibe
  let grad = ctx.createLinearGradient(0, 0, width, height);
  if (promptLower.includes('cyber') || promptLower.includes('synth') || promptLower.includes('neon') || promptLower.includes('80s')) {
    grad.addColorStop(0, '#0f0c29');
    grad.addColorStop(0.5, '#302b63');
    grad.addColorStop(1, '#24243e');
  } else if (promptLower.includes('dog') || promptLower.includes('cat') || promptLower.includes('animal') || promptLower.includes('pet')) {
    grad.addColorStop(0, '#11998e');
    grad.addColorStop(1, '#38ef7d');
  } else if (promptLower.includes('space') || promptLower.includes('star') || promptLower.includes('galaxy') || promptLower.includes('robot')) {
    grad.addColorStop(0, '#000000');
    grad.addColorStop(0.5, '#130cb7');
    grad.addColorStop(1, '#52e5e7');
  } else if (promptLower.includes('gold') || promptLower.includes('gentleman') || promptLower.includes('oil') || promptLower.includes('retro')) {
    grad.addColorStop(0, '#412d00');
    grad.addColorStop(0.5, '#785600');
    grad.addColorStop(1, '#1a1000');
  } else {
    grad.addColorStop(0, '#111111');
    grad.addColorStop(0.5, '#4C9A2A');
    grad.addColorStop(1, '#9B30FF');
  }

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Add grid lines for sci-fi / 3D feel
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.lineWidth = 1;
  const gridSize = 40;
  for (let x = 0; x < width; x += gridSize) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 0; y < height; y += gridSize) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Draw central artistic AI emblem / Subject placeholder graphic
  const centerX = width / 2;
  const centerY = height / 2 - 30;
  const radius = Math.min(width, height) * 0.22;

  // Outer radial aura
  const auraGrad = ctx.createRadialGradient(centerX, centerY, 5, centerX, centerY, radius * 1.5);
  auraGrad.addColorStop(0, 'rgba(255, 215, 0, 0.4)');
  auraGrad.addColorStop(0.5, 'rgba(155, 48, 255, 0.2)');
  auraGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = auraGrad;
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius * 1.5, 0, Math.PI * 2);
  ctx.fill();

  // Central circle frame
  ctx.fillStyle = 'rgba(17, 17, 17, 0.85)';
  ctx.strokeStyle = '#FFD700';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Emoji / Icon graphic center
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  let emoji = '🤖';
  if (promptLower.includes('cat')) emoji = '😼';
  else if (promptLower.includes('dog')) emoji = '🐶';
  else if (promptLower.includes('gentleman') || promptLower.includes('man') || promptLower.includes('oil')) emoji = '🧐';
  else if (promptLower.includes('space') || promptLower.includes('star')) emoji = '🚀';
  else if (promptLower.includes('squirrel')) emoji = '🐿️';
  else if (promptLower.includes('fire')) emoji = '🔥';

  ctx.font = `${radius * 0.9}px sans-serif`;
  ctx.fillText(emoji, centerX, centerY);

  // Banner text overlay at bottom of subject
  ctx.fillStyle = '#111111';
  ctx.fillRect(40, height - 110, width - 80, 70);
  ctx.strokeStyle = '#4C9A2A';
  ctx.lineWidth = 2;
  ctx.strokeRect(40, height - 110, width - 80, 70);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 20px Impact, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  
  const displayPrompt = prompt.length > 45 ? prompt.slice(0, 42) + '...' : prompt;
  ctx.fillText(`AI SCENE: "${displayPrompt.toUpperCase()}"`, width / 2, height - 75);

  return canvas.toDataURL('image/png');
}
