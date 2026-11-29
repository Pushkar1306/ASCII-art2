import React from 'react';
import { HelpCircle, X, Terminal, Sparkles, Sliders, Download } from 'lucide-react';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HelpModal: React.FC<HelpModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl flex flex-col max-h-[85vh]">
        <div className="flex items-center justify-between px-5 py-4 bg-zinc-950 border-b border-zinc-800">
          <h3 className="text-sm font-bold text-zinc-100 flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-emerald-400" />
            ASCIIForge Guide & Tips
          </h3>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto space-y-4 text-xs text-zinc-300 leading-relaxed">
          <div className="flex items-start gap-3 p-3 rounded-xl bg-zinc-950 border border-zinc-800">
            <Terminal className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold text-zinc-200 mb-1">What is ASCII Art?</h4>
              <p className="text-zinc-400">
                ASCII art is a graphic design technique that uses computers for presentation and consists of pictures pieced together from the 95 printable characters defined by the ASCII Standard.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold text-zinc-200 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              Pro Tips for Best Results
            </h4>
            <ul className="space-y-2 text-zinc-400 list-disc list-inside">
              <li>
                <strong className="text-zinc-200">High Contrast Images:</strong> Images with distinct foregrounds and solid backgrounds produce the sharpest ASCII results.
              </li>
              <li>
                <strong className="text-zinc-200">Column Width:</strong> Increase columns (e.g., 140-200) for high-resolution detail, or decrease (e.g., 50-80) for classic retro terminal aesthetics.
              </li>
              <li>
                <strong className="text-zinc-200">Color Themes:</strong> Try <span className="text-emerald-400 font-mono">True Color</span> to retain the actual image colors mapped onto character glyphs!
              </li>
              <li>
                <strong className="text-zinc-200">Character Ramps:</strong> Experiment with shaded blocks (<span className="font-mono">█▇▆▅▄▃▂ </span>) for solid, painting-like textures.
              </li>
            </ul>
          </div>

          <div className="flex items-start gap-3 p-3 rounded-xl bg-zinc-950 border border-zinc-800">
            <Download className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold text-zinc-200 mb-1">Exporting & Sharing</h4>
              <p className="text-zinc-400">
                You can instantly copy your ASCII masterpiece to your clipboard, download it as a plain <span className="font-mono text-zinc-200">.txt</span> file, or export a standalone interactive HTML card ready for web publishing.
              </p>
            </div>
          </div>
        </div>

        <div className="px-5 py-3 bg-zinc-950 border-t border-zinc-800 flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-medium text-xs transition-colors"
          >
            Got it, Let's Forge
          </button>
        </div>
      </div>
    </div>
  );
};
