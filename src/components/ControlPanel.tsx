import React from 'react';
import { AsciiSettings, CharacterRampKey, ColorThemeKey } from '../types';
import { CHARACTER_RAMPS } from '../utils/characterRamps';
import { Sliders, Palette, Type, Sun, Contrast, RotateCcw, Columns } from 'lucide-react';

interface ControlPanelProps {
  settings: AsciiSettings;
  onChange: (settings: AsciiSettings) => void;
  onReset: () => void;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({ settings, onChange, onReset }) => {
  const updateSetting = <K extends keyof AsciiSettings>(key: K, value: AsciiSettings[K]) => {
    onChange({ ...settings, [key]: value });
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 shadow-xl space-y-5">
      <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
        <h2 className="text-sm font-semibold text-zinc-200 flex items-center gap-2">
          <Sliders className="w-4 h-4 text-emerald-400" />
          ASCII Parameters
        </h2>
        <button
          onClick={onReset}
          className="flex items-center gap-1 text-[11px] text-zinc-400 hover:text-white bg-zinc-800/60 hover:bg-zinc-800 px-2.5 py-1 rounded-lg border border-zinc-700/50 transition-colors"
          title="Reset to defaults"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* Resolution / Width */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-zinc-300 font-medium flex items-center gap-1.5">
            <Columns className="w-3.5 h-3.5 text-emerald-400" />
            Columns (Width)
          </span>
          <span className="font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
            {settings.width} cols
          </span>
        </div>
        <input
          type="range"
          min="30"
          max="220"
          step="5"
          value={settings.width}
          onChange={(e) => updateSetting('width', Number(e.target.value))}
          className="w-full accent-emerald-500 bg-zinc-950 h-2 rounded-lg cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-zinc-500 font-mono">
          <span>30 (Coarse)</span>
          <span>125 (Balanced)</span>
          <span>220 (Detailed)</span>
        </div>
      </div>

      {/* Character Ramp */}
      <div className="space-y-2">
        <label className="block text-xs font-medium text-zinc-300">
          Character Ramp
        </label>
        <select
          value={settings.characterRamp}
          onChange={(e) => updateSetting('characterRamp', e.target.value as CharacterRampKey)}
          className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-xs text-zinc-200 focus:outline-none focus:border-emerald-500 transition-colors"
        >
          {Object.entries(CHARACTER_RAMPS).map(([key, val]) => (
            <option key={key} value={key}>
              {val.name}
            </option>
          ))}
        </select>
        {settings.characterRamp === 'custom' && (
          <input
            type="text"
            value={settings.customRamp}
            onChange={(e) => updateSetting('customRamp', e.target.value)}
            placeholder="Enter chars from dark to bright..."
            className="w-full mt-2 bg-zinc-950 border border-zinc-800 rounded-xl p-2 text-xs font-mono text-emerald-400 focus:outline-none focus:border-emerald-500"
          />
        )}
      </div>

      {/* Color Theme */}
      <div className="space-y-2">
        <label className="block text-xs font-medium text-zinc-300 flex items-center gap-1.5">
          <Palette className="w-3.5 h-3.5 text-cyan-400" />
          Color Theme
        </label>
        <div className="grid grid-cols-3 gap-1.5">
          {[
            { id: 'green', name: 'Terminal Green', color: 'bg-emerald-500 text-zinc-950' },
            { id: 'amber', name: 'Amber CRT', color: 'bg-amber-500 text-zinc-950' },
            { id: 'cyan', name: 'Cyber Cyan', color: 'bg-cyan-500 text-zinc-950' },
            { id: 'matrix', name: 'Matrix', color: 'bg-green-600 text-white' },
            { id: 'cyberpunk', name: 'Cyberpunk', color: 'bg-fuchsia-500 text-white' },
            { id: 'truecolor', name: 'True Color', color: 'bg-gradient-to-r from-red-500 via-green-500 to-blue-500 text-white' },
            { id: 'monochrome', name: 'Monochrome', color: 'bg-zinc-200 text-zinc-950' },
          ].map((theme) => {
            const isSelected = settings.colorTheme === theme.id;
            return (
              <button
                key={theme.id}
                onClick={() => updateSetting('colorTheme', theme.id as ColorThemeKey)}
                className={`py-2 px-2.5 rounded-xl text-xs font-medium border transition-all text-left truncate ${
                  isSelected
                    ? 'border-emerald-500 bg-emerald-500/10 text-white ring-1 ring-emerald-500/30'
                    : 'border-zinc-800 bg-zinc-950/60 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
                }`}
              >
                <div className="flex items-center gap-1.5 truncate">
                  <div className={`w-2 h-2 rounded-full shrink-0 ${theme.color}`} />
                  <span className="truncate">{theme.name}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Invert toggle */}
      <div className="flex items-center justify-between pt-1">
        <span className="text-xs font-medium text-zinc-300">Invert Characters</span>
        <button
          onClick={() => updateSetting('invert', !settings.invert)}
          className={`w-11 h-6 rounded-full transition-colors relative p-0.5 ${
            settings.invert ? 'bg-emerald-500' : 'bg-zinc-800'
          }`}
        >
          <div
            className={`w-5 h-5 rounded-full bg-white transition-transform ${
              settings.invert ? 'translate-x-5' : 'translate-x-0'
            }`}
          />
        </button>
      </div>

      {/* Image Adjustments (Brightness, Contrast, Gamma) */}
      <div className="space-y-3 pt-2 border-t border-zinc-800">
        <h3 className="text-xs font-medium text-zinc-300 flex items-center gap-1.5">
          <Sun className="w-3.5 h-3.5 text-amber-400" />
          Image Adjustments
        </h3>

        {/* Brightness */}
        <div className="space-y-1">
          <div className="flex justify-between text-[11px] text-zinc-400">
            <span>Brightness</span>
            <span className="font-mono text-zinc-200">{settings.brightness}</span>
          </div>
          <input
            type="range"
            min="-100"
            max="100"
            value={settings.brightness}
            onChange={(e) => updateSetting('brightness', Number(e.target.value))}
            className="w-full accent-amber-500 bg-zinc-950 h-1.5 rounded-lg cursor-pointer"
          />
        </div>

        {/* Contrast */}
        <div className="space-y-1">
          <div className="flex justify-between text-[11px] text-zinc-400">
            <span className="flex items-center gap-1">
              <Contrast className="w-3 h-3 text-cyan-400" /> Contrast
            </span>
            <span className="font-mono text-zinc-200">{settings.contrast}</span>
          </div>
          <input
            type="range"
            min="-100"
            max="100"
            value={settings.contrast}
            onChange={(e) => updateSetting('contrast', Number(e.target.value))}
            className="w-full accent-cyan-500 bg-zinc-950 h-1.5 rounded-lg cursor-pointer"
          />
        </div>

        {/* Gamma */}
        <div className="space-y-1">
          <div className="flex justify-between text-[11px] text-zinc-400">
            <span>Gamma Correction</span>
            <span className="font-mono text-zinc-200">{settings.gamma.toFixed(1)}</span>
          </div>
          <input
            type="range"
            min="0.2"
            max="2.5"
            step="0.1"
            value={settings.gamma}
            onChange={(e) => updateSetting('gamma', Number(e.target.value))}
            className="w-full accent-emerald-500 bg-zinc-950 h-1.5 rounded-lg cursor-pointer"
          />
        </div>
      </div>

      {/* Typography settings */}
      <div className="space-y-3 pt-2 border-t border-zinc-800">
        <h3 className="text-xs font-medium text-zinc-300 flex items-center gap-1.5">
          <Type className="w-3.5 h-3.5 text-purple-400" />
          Terminal Typography
        </h3>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <div className="flex justify-between text-[11px] text-zinc-400">
              <span>Font Size</span>
              <span className="font-mono text-zinc-200">{settings.fontSize}px</span>
            </div>
            <input
              type="range"
              min="6"
              max="18"
              value={settings.fontSize}
              onChange={(e) => updateSetting('fontSize', Number(e.target.value))}
              className="w-full accent-purple-500 bg-zinc-950 h-1.5 rounded-lg cursor-pointer"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-[11px] text-zinc-400">
              <span>Line Height</span>
              <span className="font-mono text-zinc-200">{settings.lineHeight.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="0.8"
              max="1.6"
              step="0.05"
              value={settings.lineHeight}
              onChange={(e) => updateSetting('lineHeight', Number(e.target.value))}
              className="w-full accent-purple-500 bg-zinc-950 h-1.5 rounded-lg cursor-pointer"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
