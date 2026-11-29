export type CharacterRampKey = 'classic' | 'detailed' | 'blocks' | 'binary' | 'matrix' | 'minimal' | 'hearts' | 'custom';

export type ColorThemeKey = 'green' | 'amber' | 'cyan' | 'matrix' | 'monochrome' | 'truecolor' | 'vaporwave' | 'sunset' | 'cyberpunk';

export interface AsciiSettings {
  width: number; // number of characters per row (e.g. 40 to 220)
  characterRamp: CharacterRampKey;
  customRamp: string;
  invert: boolean;
  brightness: number; // -100 to 100
  contrast: number; // -100 to 100
  gamma: number; // 0.2 to 3.0
  colorTheme: ColorThemeKey;
  fontSize: number; // 8px to 24px
  lineHeight: number; // 0.8 to 2.0
  charSpacing: number; // letter-spacing in px
  edgeEnhance: boolean;
}

export interface SampleImage {
  id: string;
  name: string;
  category: string;
  url: string;
  thumbnail: string;
}

export interface AsciiResult {
  text: string;
  coloredCells?: Array<Array<{ char: string; color: string }>>;
  width: number;
  height: number;
}
