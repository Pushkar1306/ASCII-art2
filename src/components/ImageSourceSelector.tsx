import React, { useState } from 'react';
import { Upload, Camera, Image as ImageIcon, Wand2, Sparkles, Check } from 'lucide-react';
import { SAMPLE_IMAGES } from '../utils/sampleImages';
import { SampleImage } from '../types';

interface ImageSourceSelectorProps {
  onSelectImage: (source: string | File) => void;
  onOpenWebcam: () => void;
  currentImageName?: string;
}

export const ImageSourceSelector: React.FC<ImageSourceSelectorProps> = ({
  onSelectImage,
  onOpenWebcam,
  currentImageName,
}) => {
  const [activeTab, setActiveTab] = useState<'upload' | 'samples' | 'ai'>('upload');
  const [selectedSampleId, setSelectedSampleId] = useState<string>(SAMPLE_IMAGES[0].id);
  const [isDragging, setIsDragging] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      onSelectImage(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('image/')) {
        onSelectImage(file);
      }
    }
  };

  const handleSelectSample = (sample: SampleImage) => {
    setSelectedSampleId(sample.id);
    onSelectImage(sample.url);
  };

  const handleGenerateAi = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiPrompt.trim()) return;

    setIsGeneratingAi(true);
    setAiError(null);

    try {
      // We can use Pollinations AI or Unsplash source or Gemini Imagen if available.
      // Since Pollinations provides instant image generation via URL without requiring API key setup for users:
      // https://image.pollinations.ai/prompt/...
      const encoded = encodeURIComponent(aiPrompt.trim() + ' high quality digital art trending on artstation');
      const imageUrl = `https://image.pollinations.ai/prompt/${encoded}?width=800&height=800&nologo=true`;
      
      // Test load image
      await new Promise((resolve, reject) => {
        const img = new window.Image();
        img.onload = resolve;
        img.onerror = reject;
        img.src = imageUrl;
      });

      onSelectImage(imageUrl);
    } catch (err) {
      setAiError('Failed to generate image. Please try a different prompt.');
    } finally {
      setIsGeneratingAi(false);
    }
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 shadow-xl">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold text-zinc-200 flex items-center gap-2">
          <ImageIcon className="w-4 h-4 text-emerald-400" />
          Image Source
        </h2>
        {currentImageName && (
          <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 truncate max-w-[180px]">
            {currentImageName}
          </span>
        )}
      </div>

      <div className="grid grid-cols-3 gap-1 mb-4 bg-zinc-950 p-1 rounded-xl border border-zinc-800">
        <button
          onClick={() => setActiveTab('upload')}
          className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-medium transition-all ${
            activeTab === 'upload'
              ? 'bg-zinc-800 text-white shadow'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <Upload className="w-3.5 h-3.5 text-emerald-400" />
          <span>Upload</span>
        </button>
        <button
          onClick={() => setActiveTab('samples')}
          className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-medium transition-all ${
            activeTab === 'samples'
              ? 'bg-zinc-800 text-white shadow'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <ImageIcon className="w-3.5 h-3.5 text-cyan-400" />
          <span>Gallery</span>
        </button>
        <button
          onClick={() => setActiveTab('ai')}
          className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-medium transition-all ${
            activeTab === 'ai'
              ? 'bg-zinc-800 text-white shadow'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <Wand2 className="w-3.5 h-3.5 text-purple-400" />
          <span>AI Gen</span>
        </button>
      </div>

      {activeTab === 'upload' && (
        <div>
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-xl p-6 text-center transition-all ${
              isDragging
                ? 'border-emerald-500 bg-emerald-500/10'
                : 'border-zinc-700 hover:border-zinc-600 bg-zinc-950/50'
            }`}
          >
            <input
              type="file"
              id="file-upload"
              className="hidden"
              accept="image/*"
              onChange={handleFileChange}
            />
            <label
              htmlFor="file-upload"
              className="cursor-pointer flex flex-col items-center justify-center gap-2"
            >
              <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center text-emerald-400 shadow-inner">
                <Upload className="w-5 h-5" />
              </div>
              <div className="text-xs text-zinc-300 font-medium">
                Click to upload or drag & drop
              </div>
              <p className="text-[11px] text-zinc-500">
                PNG, JPG, WebP or GIF up to 20MB
              </p>
            </label>
          </div>

          <div className="mt-3 flex items-center justify-between">
            <button
              onClick={onOpenWebcam}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-medium transition-colors border border-zinc-700"
            >
              <Camera className="w-4 h-4 text-cyan-400" />
              <span>Capture from Webcam</span>
            </button>
          </div>
        </div>
      )}

      {activeTab === 'samples' && (
        <div className="grid grid-cols-3 gap-2 max-h-[220px] overflow-y-auto pr-1">
          {SAMPLE_IMAGES.map((sample) => {
            const isSelected = selectedSampleId === sample.id;
            return (
              <button
                key={sample.id}
                onClick={() => handleSelectSample(sample)}
                className={`group relative rounded-xl overflow-hidden border-2 transition-all aspect-square ${
                  isSelected ? 'border-emerald-500 ring-2 ring-emerald-500/30' : 'border-zinc-800 hover:border-zinc-700'
                }`}
              >
                <img
                  src={sample.thumbnail}
                  alt={sample.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90 flex items-end p-2">
                  <span className="text-[10px] font-medium text-white truncate">
                    {sample.name}
                  </span>
                </div>
                {isSelected && (
                  <div className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-emerald-500 text-zinc-950 flex items-center justify-center shadow">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      )}

      {activeTab === 'ai' && (
        <form onSubmit={handleGenerateAi} className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-zinc-300 mb-1 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              <span>Describe image to generate</span>
            </label>
            <textarea
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              placeholder="e.g., Cyberpunk samurai cat in neon rain, digital art..."
              rows={3}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-xs text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-purple-500 transition-colors resize-none"
            />
          </div>

          {aiError && (
            <p className="text-[11px] text-red-400 bg-red-500/10 p-2 rounded-lg border border-red-500/20">
              {aiError}
            </p>
          )}

          <button
            type="submit"
            disabled={isGeneratingAi || !aiPrompt.trim()}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-medium transition-all shadow-lg shadow-purple-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGeneratingAi ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Generating Image...</span>
              </>
            ) : (
              <>
                <Wand2 className="w-4 h-4" />
                <span>Generate & Convert to ASCII</span>
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
};
