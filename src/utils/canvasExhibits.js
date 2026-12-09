/**
 * Generates crisp, zero-stock-image visual exhibit textures on an HTML5 canvas
 * using strictly verified project metadata (used by Hero 3D cylinder & Selected Work Studio
 * when real screenshots/videos are not yet provided in public/assets/).
 */
export function createProjectExhibitCanvas(screen, width = 960, height = 600) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  const isBlue = screen.theme === 'blue';

  // Background gradient strictly within black/blue palette
  const bg = ctx.createLinearGradient(0, 0, width, height);
  if (isBlue) {
    bg.addColorStop(0, '#0b1424');
    bg.addColorStop(0.6, '#101d34');
    bg.addColorStop(1, '#07080c');
  } else {
    bg.addColorStop(0, '#11141b');
    bg.addColorStop(0.65, '#0a0b0f');
    bg.addColorStop(1, '#07080c');
  }
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Subtle architectural grid
  ctx.strokeStyle = isBlue ? 'rgba(132, 175, 229, 0.10)' : 'rgba(244, 244, 242, 0.06)';
  ctx.lineWidth = 1;
  const step = 48;
  for (let x = 0; x <= width; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 0; y <= height; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Soft radial blue accent glow
  const glow = ctx.createRadialGradient(width * 0.78, height * 0.22, 20, width * 0.78, height * 0.22, 340);
  glow.addColorStop(0, 'rgba(132, 175, 229, 0.24)');
  glow.addColorStop(1, 'rgba(132, 175, 229, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // Inner frame border
  ctx.strokeStyle = 'rgba(132, 175, 229, 0.32)';
  ctx.lineWidth = 2;
  ctx.strokeRect(20, 20, width - 40, height - 40);

  // Browser dots + top bar
  ctx.fillStyle = 'rgba(244, 244, 242, 0.04)';
  ctx.fillRect(21, 21, width - 42, 46);
  const dotColors = ['#84afe5', 'rgba(244,244,242,0.35)', 'rgba(244,244,242,0.2)'];
  dotColors.forEach((col, i) => {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(52 + i * 20, 44, 5, 0, Math.PI * 2);
    ctx.fill();
  });

  // Top-right badge
  if (screen.badge) {
    ctx.font = '700 18px "Space Mono", monospace';
    const badgeW = ctx.measureText(screen.badge).width + 32;
    ctx.fillStyle = 'rgba(132, 175, 229, 0.16)';
    ctx.fillRect(width - badgeW - 44, 28, badgeW, 32);
    ctx.strokeStyle = 'rgba(132, 175, 229, 0.45)';
    ctx.lineWidth = 1;
    ctx.strokeRect(width - badgeW - 44, 28, badgeW, 32);
    ctx.fillStyle = '#a3c4f1';
    ctx.fillText(screen.badge, width - badgeW - 28, 50);
  }

  // Eyebrow
  ctx.fillStyle = '#84afe5';
  ctx.font = '700 20px "Space Mono", monospace';
  ctx.fillText(screen.eyebrow || '', 56, 130);

  // Title
  ctx.fillStyle = '#f4f4f2';
  ctx.font = '500 50px "Newsreader Variable", Georgia, serif';
  ctx.fillText(screen.title || '', 56, 198);

  // Subtitle
  ctx.fillStyle = '#9a9ca3';
  ctx.font = '400 24px "Inter Tight Variable", sans-serif';
  ctx.fillText(screen.subtitle || '', 56, 244);

  // Verified architecture / workflow nodes (bottom half)
  const metrics = screen.metrics || [];
  const cardW = (width - 112 - (metrics.length - 1) * 20) / Math.max(1, metrics.length);
  metrics.forEach((item, idx) => {
    const x = 56 + idx * (cardW + 20);
    const y = 320;
    const h = 190;

    ctx.fillStyle = 'rgba(17, 20, 27, 0.88)';
    ctx.fillRect(x, y, cardW, h);
    ctx.strokeStyle = 'rgba(132, 175, 229, 0.28)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x, y, cardW, h);

    // Step tag
    ctx.fillStyle = '#8fbaf0';
    ctx.font = '700 16px "Space Mono", monospace';
    ctx.fillText(`0${idx + 1}`, x + 22, y + 40);

    // Decorative signal bar
    ctx.fillStyle = 'rgba(132, 175, 229, 0.22)';
    ctx.fillRect(x + 22, y + 62, cardW - 44, 6);
    ctx.fillStyle = '#84afe5';
    ctx.fillRect(x + 22, y + 62, (cardW - 44) * (0.45 + idx * 0.2), 6);

    // Label (wrap cleanly if needed)
    ctx.fillStyle = '#f4f4f2';
    ctx.font = '500 22px "Inter Tight Variable", sans-serif';
    const words = item.split(' ');
    let line = '';
    let lineY = y + 114;
    words.forEach((word) => {
      const test = line ? `${line} ${word}` : word;
      if (ctx.measureText(test).width > cardW - 44) {
        ctx.fillText(line, x + 22, lineY);
        line = word;
        lineY += 30;
      } else {
        line = test;
      }
    });
    if (line) ctx.fillText(line, x + 22, lineY);
  });

  return canvas;
}
