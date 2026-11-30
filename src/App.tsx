import React, { useState, useEffect, useCallback } from 'react';
import { AsciiSettings, AsciiResult } from './types';
import { SAMPLE_IMAGES } from './utils/sampleImages';
import { convertImageToAscii } from './utils/asciiConverter';
import { Header } from './components/Header';
import { ImageSourceSelector } from './components/ImageSourceSelector';
import { ControlPanel } from './components/ControlPanel';
import { AsciiViewer } from './components/AsciiViewer';
import { WebcamModal } from './components/WebcamModal';
import { HelpModal } from './components/HelpModal';

const DEFAULT_SETTINGS: AsciiSettings = {
  width: 100,
  characterRamp: 'classic',
  customRamp: '',
  invert: false,
  brightness: 0,
  contrast: 0,
  gamma: 1.0,
  colorTheme: 'truecolor',
  fontSize: 12,
  lineHeight: 1.1,
  charSpacing: 0,
  edgeEnhance: false,
};

export default function App() {
  const [settings, setSettings] = useState<AsciiSettings>(DEFAULT_SETTINGS);
  const [imageSource, setImageSource] = useState<string | File | Blob>(SAMPLE_IMAGES[0].url);
  const [imageName, setImageName] = useState<string>(SAMPLE_IMAGES[0].name);
  const [result, setResult] = useState<AsciiResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isWebcamOpen, setIsWebcamOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  const handleSelectImage = (source: string | File | Blob) => {
    setImageSource(source);
    if (source instanceof File) {
      setImageName(source.name);
    } else if (typeof source === 'string') {
      const found = SAMPLE_IMAGES.find((s) => s.url === source);
      if (found) {
        setImageName(found.name);
      } else {
        setImageName('ai-generated.jpg');
      }
    }
  };

  const handleWebcamCapture = (blob: Blob) => {
    setImageSource(blob);
    setImageName('webcam-snapshot.jpg');
  };

  const processAscii = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await convertImageToAscii(imageSource, settings);
      setResult(res);
    } catch (err) {
      console.error('Error converting image to ASCII:', err);
    } finally {
      setIsLoading(false);
    }
  }, [imageSource, settings]);

  useEffect(() => {
    processAscii();
  }, [processAscii]);

  const handleResetSettings = () => {
    setSettings(DEFAULT_SETTINGS);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-zinc-950">
      <Header onOpenHelp={() => setIsHelpOpen(true)} />

      <main className="flex-1 max-w-[1600px] w-full mx-auto p-4 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Sidebar Controls */}
        <div className="lg:col-span-4 space-y-6">
          <ImageSourceSelector
            onSelectImage={handleSelectImage}
            onOpenWebcam={() => setIsWebcamOpen(true)}
            currentImageName={imageName}
          />
          <ControlPanel
            settings={settings}
            onChange={setSettings}
            onReset={handleResetSettings}
          />
        </div>

        {/* Right Main Ascii Viewer */}
        <div className="lg:col-span-8 h-full">
          <AsciiViewer
            result={result}
            settings={settings}
            isLoading={isLoading}
            imageName={imageName}
            imageSource={imageSource}
          />
        </div>
      </main>

      <WebcamModal
        isOpen={isWebcamOpen}
        onClose={() => setIsWebcamOpen(false)}
        onCapture={handleWebcamCapture}
      />

      <HelpModal
        isOpen={isHelpOpen}
        onClose={() => setIsHelpOpen(false)}
      />
    </div>
  );
}
