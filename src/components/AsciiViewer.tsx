import React, { useState, useEffect } from 'react';
import { AsciiResult, AsciiSettings } from '../types';
import { Copy, Check, Download, Maximize2, Minimize2, FileText, Code2, Sparkles, Image as ImageIcon, Eye, EyeOff } from 'lucide-react';

interface AsciiViewerProps {
  result: AsciiResult | null;
  settings: AsciiSettings;
  isLoading: boolean;
  imageName?: string;
  imageSource?: string | File | Blob | null;
}

export const AsciiViewer: React.FC<AsciiViewerProps> = ({
  result,
  settings,
  isLoading,
  imageName = 'image',
  imageSource = null,
}) => {
  const [copied, setCopied] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showOriginal, setShowOriginal] = useState(true);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!imageSource) {
      setPreviewUrl(null);
      return;
    }

    if (typeof imageSource === 'string') {
      setPreviewUrl(imageSource);
    } else if (imageSource instanceof File || imageSource instanceof Blob) {
      const url = URL.createObjectURL(imageSource);
      setPreviewUrl(url);
      return () => {
        URL.revokeObjectURL(url);
      };
    }
  }, [imageSource]);

  const handleCopy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const handleDownloadTxt = () => {
    if (!result) return;
    const blob = new Blob([result.text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${imageName.replace(/\.[^/.]+$/, '')}-ascii.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const escapeHtml = (str: string) =>
    str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const getThemeHexColor = () => {
    switch (settings.colorTheme) {
      case 'green':
        return '#34d399';
      case 'amber':
        return '#fbbf24';
      case 'cyan':
        return '#22d3ee';
      case 'matrix':
        return '#22c55e';
      case 'cyberpunk':
        return '#e879f9';
      case 'vaporwave':
        return '#f472b6';
      case 'monochrome':
        return '#f4f4f5';
      default:
        return '#e4e4e7';
    }
  };

  const handleDownloadHtml = () => {
    if (!result) return;

    const preBody =
      settings.colorTheme === 'truecolor' && result.coloredCells
        ? result.coloredCells
            .map((row) =>
              row
                .map((cell) =>
                  cell.color === 'transparent'
                    ? escapeHtml(cell.char)
                    : `<span style="color:${cell.color}">${escapeHtml(cell.char)}</span>`
                )
                .join('')
            )
            .join('\n')
        : escapeHtml(result.text);

    const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${escapeHtml(imageName)} - ASCII Art</title>
  <style>
    body {
      background-color: #09090b;
      color: ${getThemeHexColor()};
      font-family: monospace;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      margin: 0;
      padding: 2rem;
    }
    pre {
      font-size: ${settings.fontSize}px;
      line-height: ${settings.lineHeight};
      letter-spacing: ${settings.charSpacing}px;
      white-space: pre;
      background: #09090b;
      padding: 2rem;
      border-radius: 1rem;
      border: 1px solid #27272a;
      box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.5);
    }
  </style>
</head>
<body>
  <pre>${preBody}</pre>
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${imageName.replace(/\.[^/.]+$/, '')}-ascii.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const getThemeClass = () => {
    switch (settings.colorTheme) {
      case 'truecolor':
        return 'bg-zinc-950 border-zinc-700/80';
      case 'green':
        return 'text-emerald-400 bg-zinc-950 border-emerald-500/30';
      case 'amber':
        return 'text-amber-400 bg-zinc-950 border-amber-500/30';
      case 'cyan':
        return 'text-cyan-400 bg-zinc-950 border-cyan-500/30';
      case 'matrix':
        return 'text-green-500 bg-black border-green-600/40';
      case 'cyberpunk':
        return 'text-fuchsia-400 bg-zinc-950 border-fuchsia-500/30';
      case 'vaporwave':
        return 'text-pink-400 bg-zinc-950 border-pink-500/30';
      case 'monochrome':
        return 'text-zinc-100 bg-zinc-950 border-zinc-700';
      default:
        return 'text-emerald-400 bg-zinc-950 border-emerald-500/30';
    }
  };

  return (
    <div
      className={`bg-zinc-900 border border-zinc-800 rounded-2xl flex flex-col shadow-2xl overflow-hidden transition-all duration-300 ${
        isFullscreen ? 'fixed inset-4 z-50 m-0 max-w-none max-h-none' : 'h-full min-h-[500px]'
      }`}
    >
      {/* Top Action Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-zinc-950/80 border-b border-zinc-800">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
          </div>
          <span className="text-xs text-zinc-400 font-mono ml-2 truncate max-w-[200px]">
            {imageName} ({result ? `${result.width}×${result.height}` : '0×0'})
          </span>
        </div>

        <div className="flex items-center gap-2">
          {previewUrl && (
            <button
              onClick={() => setShowOriginal(!showOriginal)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-zinc-800 hover:bg-zinc-700 text-zinc-200 transition-colors border border-zinc-700"
              title={showOriginal ? 'Hide Original Image' : 'Show Original Image'}
            >
              {showOriginal ? <EyeOff className="w-3.5 h-3.5 text-cyan-400" /> : <Eye className="w-3.5 h-3.5 text-cyan-400" />}
              <span className="hidden sm:inline">{showOriginal ? 'Hide Original' : 'View Original'}</span>
            </button>
          )}

          <button
            onClick={handleCopy}
            disabled={!result || isLoading}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-zinc-800 hover:bg-zinc-700 text-zinc-200 disabled:opacity-50 transition-colors border border-zinc-700"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied!' : 'Copy'}</span>
          </button>

          <button
            onClick={handleDownloadTxt}
            disabled={!result || isLoading}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-zinc-800 hover:bg-zinc-700 text-zinc-200 disabled:opacity-50 transition-colors border border-zinc-700"
            title="Download TXT"
          >
            <FileText className="w-3.5 h-3.5 text-emerald-400" />
            <span className="hidden sm:inline">TXT</span>
          </button>

          <button
            onClick={handleDownloadHtml}
            disabled={!result || isLoading}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-zinc-800 hover:bg-zinc-700 text-zinc-200 disabled:opacity-50 transition-colors border border-zinc-700"
            title="Download HTML Card"
          >
            <Code2 className="w-3.5 h-3.5 text-cyan-400" />
            <span className="hidden sm:inline">HTML</span>
          </button>

          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors border border-zinc-700"
            title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* ASCII Output & Original Image Viewport */}
      <div className="flex-1 p-4 md:p-6 overflow-auto relative flex flex-col items-center justify-start gap-6 bg-zinc-950">
        {isLoading && (
          <div className="absolute inset-0 bg-zinc-950/80 backdrop-blur-sm z-20 flex flex-col items-center justify-center gap-3">
            <div className="w-10 h-10 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-xs font-mono text-emerald-400 animate-pulse">Rendering ASCII Art...</p>
          </div>
        )}

        {!result && !isLoading && (
          <div className="text-center py-12 my-auto">
            <Sparkles className="w-10 h-10 text-zinc-700 mx-auto mb-3" />
            <p className="text-sm font-medium text-zinc-400">No image loaded</p>
            <p className="text-xs text-zinc-600 mt-1">Upload an image or select from gallery to start forging ASCII art</p>
          </div>
        )}

        {result && (
          <div className="w-full flex flex-col items-center gap-6">
            {/* ASCII Output */}
            <div
              className={`rounded-xl border p-4 md:p-6 shadow-2xl overflow-x-auto max-w-full ${getThemeClass()}`}
            >
              {settings.colorTheme === 'truecolor' && result.coloredCells ? (
                <pre
                  style={{
                    fontSize: `${settings.fontSize}px`,
                    lineHeight: settings.lineHeight,
                    letterSpacing: `${settings.charSpacing}px`,
                  }}
                  className="font-mono whitespace-pre select-all"
                >
                  {result.coloredCells.map((row: Array<{ char: string; color: string }>, y: number) => (
                    <div key={y}>
                      {row.map((cell: { char: string; color: string }, x: number) => (
                        <span key={x} style={{ color: cell.color }}>
                          {cell.char}
                        </span>
                      ))}
                    </div>
                  ))}
                </pre>
              ) : (
                <pre
                  style={{
                    fontSize: `${settings.fontSize}px`,
                    lineHeight: settings.lineHeight,
                    letterSpacing: `${settings.charSpacing}px`,
                  }}
                  className="font-mono whitespace-pre select-all"
                >
                  {result.text}
                </pre>
              )}
            </div>

            {/* Original Image Shown Below ASCII Art */}
            {showOriginal && previewUrl && (
              <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-xl p-3 shadow-xl">
                <div className="flex items-center justify-between mb-2 px-1">
                  <span className="text-xs font-semibold text-zinc-400 flex items-center gap-1.5">
                    <ImageIcon className="w-3.5 h-3.5 text-cyan-400" />
                    Original Reference Image
                  </span>
                  <span className="text-[10px] text-zinc-500 font-mono">{imageName}</span>
                </div>
                <div className="rounded-lg overflow-hidden border border-zinc-800 bg-black max-h-[300px] flex items-center justify-center">
                  <img
                    src={previewUrl}
                    alt="Original Reference"
                    className="max-h-[280px] w-auto object-contain rounded"
                  />
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer Info / Stats */}
      {result && (
        <div className="px-4 py-2.5 bg-zinc-950 border-t border-zinc-800 flex items-center justify-between text-[11px] text-zinc-400 font-mono">
          <div className="flex items-center gap-4">
            <span>Grid: {result.width} × {result.height}</span>
            <span>Total Chars: {(result.width * result.height).toLocaleString()}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span className="text-emerald-400">Live Render</span>
          </div>
        </div>
      )}
    </div>
  );
};
