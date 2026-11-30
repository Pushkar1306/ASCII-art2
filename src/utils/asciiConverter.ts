import { AsciiSettings } from '../types';
import { CHARACTER_RAMPS } from './characterRamps';

export interface AsciiResult {
  text: string;
  coloredCells?: Array<Array<{ char: string; color: string }>>;
  width: number;
  height: number;
}

export async function convertImageToAscii(
  imageSource: string | HTMLImageElement | File | Blob,
  settings: AsciiSettings
): Promise<AsciiResult> {
  let img: HTMLImageElement;

  if (typeof imageSource === 'string') {
    img = await loadImage(imageSource);
  } else if (imageSource instanceof File || imageSource instanceof Blob) {
    const url = URL.createObjectURL(imageSource);
    try {
      img = await loadImage(url);
    } finally {
      URL.revokeObjectURL(url);
    }
  } else {
    img = imageSource;
  }

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) throw new Error('Could not get canvas context');

  const cols = Math.max(10, Math.min(300, settings.width));
  const originalWidth = img.naturalWidth || img.width;
  const originalHeight = img.naturalHeight || img.height;

  // Terminal characters are typically ~0.5 to 0.55 width-to-height aspect ratio
  const charAspect = 0.55;
  const aspectRatio = originalHeight / originalWidth;
  const rows = Math.max(5, Math.round(cols * aspectRatio * charAspect));

  canvas.width = cols;
  canvas.height = rows;

  // Draw and resize image onto the small canvas
  ctx.drawImage(img, 0, 0, cols, rows);

  const imgData = ctx.getImageData(0, 0, cols, rows);
  const data = imgData.data;

  // Ramps are defined dense-to-sparse (e.g. "@%#*+=-:. ").
  // On a dark terminal background, bright pixels need dense characters,
  // so we reverse the ramp by default, and keep dense-to-sparse when inverted.
  let ramp = CHARACTER_RAMPS[settings.characterRamp]?.ramp || CHARACTER_RAMPS.classic.ramp;
  if (settings.characterRamp === 'custom' && settings.customRamp.length > 0) {
    ramp = settings.customRamp;
  }

  if (!settings.invert) {
    ramp = ramp.split('').reverse().join('');
  }

  const rampLength = ramp.length;
  const lines: string[] = [];
  const coloredCells: Array<Array<{ char: string; color: string }>> = [];

  const isTrueColor = settings.colorTheme === 'truecolor';

  for (let y = 0; y < rows; y++) {
    const rowCells: Array<{ char: string; color: string }> = [];
    let lineStr = '';

    for (let x = 0; x < cols; x++) {
      const offset = (y * cols + x) * 4;
      let r = data[offset];
      let g = data[offset + 1];
      let b = data[offset + 2];
      const a = data[offset + 3];

      if (a < 128) {
        lineStr += ' ';
        rowCells.push({ char: ' ', color: 'transparent' });
        continue;
      }

      // Apply brightness (-100 to 100)
      if (settings.brightness !== 0) {
        const bVal = (settings.brightness / 100) * 255;
        r = Math.min(255, Math.max(0, r + bVal));
        g = Math.min(255, Math.max(0, g + bVal));
        b = Math.min(255, Math.max(0, b + bVal));
      }

      // Apply contrast (-100 to 100)
      if (settings.contrast !== 0) {
        const factor = (259 * (settings.contrast + 255)) / (255 * (259 - settings.contrast));
        r = Math.min(255, Math.max(0, factor * (r - 128) + 128));
        g = Math.min(255, Math.max(0, factor * (g - 128) + 128));
        b = Math.min(255, Math.max(0, factor * (b - 128) + 128));
      }

      // Apply gamma correction to RGB channels
      if (settings.gamma !== 1 && settings.gamma > 0) {
        const invGamma = 1 / settings.gamma;
        r = 255 * Math.pow(r / 255, invGamma);
        g = 255 * Math.pow(g / 255, invGamma);
        b = 255 * Math.pow(b / 255, invGamma);
      }

      // Grayscale conversion using luminance formula
      let luminance = 0.299 * r + 0.587 * g + 0.114 * b;
      luminance = Math.min(255, Math.max(0, luminance));

      // In truecolor mode, blend luminance with max channel so saturated colors
      // (like deep blue or red) still get visible characters rather than spaces.
      const effectiveBrightness = isTrueColor
        ? Math.min(255, 0.55 * luminance + 0.45 * Math.max(r, g, b))
        : luminance;

      let charIndex = Math.round((effectiveBrightness / 255) * (rampLength - 1));
      if (isTrueColor && !settings.invert && ramp[charIndex] === ' ' && effectiveBrightness > 12 && rampLength > 1) {
        charIndex = 1;
      }

      const char = ramp[charIndex] || ' ';
      lineStr += char;

      let hexColor = '#ffffff';
      if (isTrueColor) {
        hexColor = rgbToHex(Math.round(r), Math.round(g), Math.round(b));
      }
      rowCells.push({ char, color: hexColor });
    }

    lines.push(lineStr);
    coloredCells.push(rowCells);
  }

  return {
    text: lines.join('\n'),
    coloredCells: isTrueColor ? coloredCells : undefined,
    width: cols,
    height: rows,
  };
}

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = url;
  });
}

function rgbToHex(r: number, g: number, b: number): string {
  return '#' + [r, g, b].map((x) => x.toString(16).padStart(2, '0')).join('');
}
