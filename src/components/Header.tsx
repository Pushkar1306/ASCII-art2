import React from 'react';
import { Terminal, Sparkles, Github, HelpCircle } from 'lucide-react';

interface HeaderProps {
  onOpenHelp: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenHelp }) => {
  return (
    <header className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-30 px-4 lg:px-8 py-3.5 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-600 flex items-center justify-center shadow-lg shadow-emerald-500/20 text-zinc-950 font-bold">
          <Terminal className="w-6 h-6 text-zinc-950" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-bold bg-gradient-to-r from-emerald-400 via-cyan-300 to-teal-400 bg-clip-text text-transparent">
              ASCIIForge Studio
            </h1>
            <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono">
              v2.4
            </span>
          </div>
          <p className="text-xs text-zinc-400 hidden sm:block">
            High-Performance Image to ASCII Art Generator
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={onOpenHelp}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-300 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 transition-colors"
          title="Guide & Tips"
        >
          <HelpCircle className="w-4 h-4 text-emerald-400" />
          <span className="hidden md:inline">Guide</span>
        </button>

        <a
          href="https://github.com"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-300 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 transition-colors"
        >
          <Github className="w-4 h-4" />
          <span className="hidden md:inline">Source</span>
        </a>

        <div className="h-5 w-[1px] bg-zinc-800 mx-1 hidden sm:block" />

        <div className="hidden sm:flex items-center gap-1.5 text-xs text-emerald-400 font-mono bg-emerald-500/10 px-3 py-1.5 rounded-lg border border-emerald-500/20">
          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          <span>Ready</span>
        </div>
      </div>
    </header>
  );
};
