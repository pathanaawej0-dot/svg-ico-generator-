import React, { useRef, useState, useEffect } from 'react';
import { Download, Share2, ZoomIn, ZoomOut, Maximize2, Monitor, FileCode, CheckCircle2, Copy, Grid3X3, Sun, Moon } from 'lucide-react';
import { GeneratedLogo, ExportFormat } from '../types';

interface LogoPreviewProps {
  generatedLogo: GeneratedLogo | null;
  isGenerating: boolean;
}

const LogoPreview: React.FC<LogoPreviewProps> = ({ generatedLogo, isGenerating }) => {
  const svgContainerRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(1);
  const [bgMode, setBgMode] = useState<'transparent' | 'dark' | 'light'>('transparent');
  const [showCopied, setShowCopied] = useState(false);
  
  const loadingStates = [
    "Synthesizing brand essence...",
    "Drafting geometric primitives...",
    "Aligning to golden ratio...",
    "Optimizing vector nodes...",
    "Finalizing export buffers..."
  ];
  const [loadingTextIndex, setLoadingTextIndex] = useState(0);

  useEffect(() => {
    if (isGenerating) {
      const interval = setInterval(() => {
        setLoadingTextIndex(prev => (prev + 1) % loadingStates.length);
      }, 2000);
      return () => clearInterval(interval);
    }
  }, [isGenerating]);

  const handleExport = async (format: ExportFormat) => {
    if (!generatedLogo || !svgContainerRef.current) return;
    const svgElement = svgContainerRef.current.querySelector('svg');
    if (!svgElement) return;

    const clonedSvg = svgElement.cloneNode(true) as SVGElement;
    clonedSvg.setAttribute('width', '1024');
    clonedSvg.setAttribute('height', '1024');

    const svgString = new XMLSerializer().serializeToString(clonedSvg);
    const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const filename = generatedLogo.config.prompt.slice(0, 20).replace(/\s+/g, '_').toLowerCase() || 'logo';

    try {
      if (format === 'svg') triggerDownload(url, `${filename}.svg`);
      else if (format === 'ico') await downloadIco(url, filename);
      else await downloadImage(url, filename, format);
    } finally {
      URL.revokeObjectURL(url);
    }
  };

  const downloadImage = (url: string, filename: string, format: 'png' | 'jpeg') => {
    return new Promise<void>((resolve) => {
      const canvas = document.createElement('canvas');
      canvas.width = 1024;
      canvas.height = 1024;
      const ctx = canvas.getContext('2d');
      if (!ctx) return resolve();

      const img = new Image();
      img.onload = () => {
        if (format === 'jpeg') {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        ctx.drawImage(img, 0, 0, 1024, 1024);
        triggerDownload(canvas.toDataURL(`image/${format}`, 0.9), `${filename}.${format}`);
        resolve();
      };
      img.src = url;
    });
  };

  const downloadIco = async (url: string, filename: string) => {
    const canvas = document.createElement('canvas');
    canvas.width = 256; canvas.height = 256;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const img = new Image();
    await new Promise(r => { img.onload = r; img.src = url; });
    ctx.drawImage(img, 0, 0, 256, 256);
    const pngBlob = await new Promise<Blob | null>(r => canvas.toBlob(r, 'image/png'));
    if (!pngBlob) return;
    const pngData = new Uint8Array(await pngBlob.arrayBuffer());
    const header = new Uint8Array([0,0,1,0,1,0]);
    const entry = new Uint8Array(16);
    const view = new DataView(entry.buffer);
    view.setUint8(0,0); view.setUint8(1,0); view.setUint16(4,1,true); view.setUint16(6,32,true); view.setUint32(8,pngData.length,true); view.setUint32(12,22,true);
    const icoBlob = new Blob([header, entry, pngData], { type: 'image/x-icon' });
    triggerDownload(URL.createObjectURL(icoBlob), `${filename}.ico`);
  };

  const triggerDownload = (url: string, filename: string) => {
    const a = document.createElement('a'); a.href = url; a.download = filename; a.click();
  };

  const copyToClipboard = () => {
    if (!generatedLogo) return;
    navigator.clipboard.writeText(generatedLogo.svgContent);
    setShowCopied(true);
    setTimeout(() => setShowCopied(false), 2000);
  };

  if (isGenerating) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-[#0B0F19] relative overflow-hidden">
        <div className="w-64 h-[2px] bg-gray-800 rounded-full relative overflow-hidden mb-6">
          <div className="absolute inset-0 bg-indigo-500 animate-loading-bar"></div>
        </div>
        <p className="text-sm font-medium text-gray-400 tracking-widest uppercase animate-pulse">
          {loadingStates[loadingTextIndex]}
        </p>
      </div>
    );
  }

  if (!generatedLogo) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center text-center p-8">
        <div className="w-20 h-20 mb-8 rounded-3xl bg-gray-900 flex items-center justify-center border border-gray-800 animate-float">
          <Monitor className="w-10 h-10 text-gray-600" />
        </div>
        <h3 className="text-2xl font-bold text-gray-200 mb-2">Enterprise Design Engine</h3>
        <p className="text-gray-500 max-w-sm">Define your brand identity in the studio to generate high-precision vector assets.</p>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col relative group">
      {/* Background Controls */}
      <div className="absolute top-4 right-4 z-20 flex bg-gray-900/50 backdrop-blur-xl border border-gray-800 p-1 rounded-xl">
        <button onClick={() => setBgMode('transparent')} className={`p-2 rounded-lg transition-all ${bgMode === 'transparent' ? 'bg-indigo-500 text-white shadow-lg' : 'text-gray-500 hover:text-gray-300'}`} title="Transparency Grid"><Grid3X3 className="w-4 h-4" /></button>
        <button onClick={() => setBgMode('dark')} className={`p-2 rounded-lg transition-all ${bgMode === 'dark' ? 'bg-indigo-500 text-white shadow-lg' : 'text-gray-500 hover:text-gray-300'}`} title="Dark Theme"><Moon className="w-4 h-4" /></button>
        <button onClick={() => setBgMode('light')} className={`p-2 rounded-lg transition-all ${bgMode === 'light' ? 'bg-indigo-500 text-white shadow-lg' : 'text-gray-500 hover:text-gray-300'}`} title="Light Theme"><Sun className="w-4 h-4" /></button>
      </div>

      <div className={`flex-1 overflow-hidden relative rounded-2xl border border-gray-800 flex items-center justify-center transition-colors duration-500 ${bgMode === 'light' ? 'bg-white' : bgMode === 'dark' ? 'bg-[#0B0F19]' : 'bg-[#151923]'}`}>
        {bgMode === 'transparent' && (
          <div className="absolute inset-0 opacity-5" style={{backgroundImage: 'conic-gradient(#4B5563 90deg, transparent 90deg 180deg, #4B5563 180deg 270deg, transparent 270deg)', backgroundSize: '24px 24px'}}></div>
        )}

        <div 
          ref={svgContainerRef}
          className="relative transition-all duration-300 ease-out"
          style={{ transform: `scale(${zoom})`, width: 'clamp(200px, 60%, 512px)', aspectRatio: '1/1' }}
          dangerouslySetInnerHTML={{ __html: generatedLogo.svgContent }}
        />
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3 bg-gray-900/90 backdrop-blur-2xl border border-gray-700/50 p-2 rounded-2xl shadow-2xl">
        <div className="flex items-center border-r border-gray-800 pr-2">
          <button onClick={() => setZoom(z => Math.max(0.5, z-0.2))} className="p-2 text-gray-400 hover:text-white"><ZoomOut className="w-4 h-4" /></button>
          <span className="w-12 text-center text-xs font-mono text-gray-500">{Math.round(zoom*100)}%</span>
          <button onClick={() => setZoom(z => Math.min(2, z+0.2))} className="p-2 text-gray-400 hover:text-white"><ZoomIn className="w-4 h-4" /></button>
        </div>

        <div className="flex items-center gap-1.5">
          <button onClick={copyToClipboard} className="flex items-center gap-2 px-3 py-2 text-xs font-bold text-gray-300 hover:bg-gray-800 rounded-xl transition-all">
            {showCopied ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
            <span className="hidden sm:inline">Copy SVG</span>
          </button>
          <button onClick={() => handleExport('svg')} className="p-2 text-indigo-400 hover:bg-indigo-500/10 rounded-xl" title="Download SVG"><FileCode className="w-5 h-5" /></button>
          <button onClick={() => handleExport('ico')} className="p-2 text-emerald-400 hover:bg-emerald-500/10 rounded-xl" title="Download ICO"><Monitor className="w-5 h-5" /></button>
          <button onClick={() => handleExport('png')} className="flex items-center gap-2 px-6 py-2 bg-white text-black text-xs font-black rounded-xl hover:bg-indigo-500 hover:text-white transition-all shadow-xl">
            <Download className="w-4 h-4" />
            <span>EXPORT PNG</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default LogoPreview;