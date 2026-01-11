import React from 'react';
import { LogoConfig } from '../types';
import { Loader2, Wand2, Sparkles, Plus, Layers, Target, Moon } from 'lucide-react';

interface LogoControlsProps {
  config: LogoConfig;
  setConfig: React.Dispatch<React.SetStateAction<LogoConfig>>;
  onGenerate: () => void;
  isGenerating: boolean;
}

const STYLE_CHIPS = [
  "Material Design", "Fluid Geometry", "Dark Mode White", "Clean Monoline", "Alya Concept", 
  "Adaptive Mark", "Abstract Core", "Vibrant Primary", "Soft Edges", "Precision Grid"
];

const LogoControls: React.FC<LogoControlsProps> = ({ config, setConfig, onGenerate, isGenerating }) => {
  const handleChange = (value: string) => setConfig({ prompt: value });

  const addStyle = (style: string) => {
    const current = config.prompt.trim();
    if (!current.toLowerCase().includes(style.toLowerCase())) {
      if (style === "Alya Concept") {
        setConfig({ prompt: "A friendly, minimalist geometric mark for Alya AI, inspired by Google Material Design. A composition of overlapping vibrant arcs and a central circular core representing fluid intelligence and accessibility. Clean bold strokes, balanced negative space." });
      } else if (style === "Dark Mode White") {
        setConfig({ prompt: (current ? current + ", " : "") + "Optimized for dark mode, pure white accent, high contrast vectors, minimalist bold lines, transparent background." });
      } else {
        setConfig({ prompt: `${current}${current ? ', ' : ''}${style}` });
      }
    }
  };

  return (
    <div className="w-full h-full flex flex-col px-6 py-8 overflow-y-auto custom-scrollbar bg-[#0F131F]">
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-[0_4px_12px_rgba(255,255,255,0.15)]">
            <Target className="w-6 h-6 text-black" />
          </div>
          <div>
            <h2 className="text-xl font-black text-white tracking-tighter">MATERIAL STUDIO</h2>
            <div className="h-1 w-12 bg-blue-500 rounded-full"></div>
          </div>
        </div>
        <p className="text-gray-500 text-sm font-medium leading-relaxed">Design purposeful, Google-inspired symbolic marks with ease.</p>
      </div>

      <div className="flex-1 flex flex-col space-y-8">
        <div className="space-y-4">
          <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Concept Architecture</label>
          <div className="relative group">
            <textarea
              value={config.prompt}
              onChange={(e) => handleChange(e.target.value)}
              placeholder="Describe the core function (e.g., A minimalist geometric mark for an AI named Alya, using overlapping soft circles and clean arcs)..."
              className="w-full h-40 bg-black/40 border border-gray-800 rounded-2xl p-5 text-gray-200 placeholder-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all resize-none text-sm leading-relaxed"
            />
          </div>
        </div>

        <div className="space-y-4">
          <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Design Frameworks</label>
          <div className="flex flex-wrap gap-2">
            {STYLE_CHIPS.map((style) => (
              <button
                key={style}
                onClick={() => addStyle(style)}
                className={`flex items-center space-x-1.5 px-3 py-1.5 border rounded-lg text-[10px] font-bold transition-all active:scale-95 ${
                  style === "Alya Concept" 
                  ? "bg-blue-500/20 border-blue-500 text-blue-300" 
                  : style === "Dark Mode White"
                  ? "bg-white/10 border-white/40 text-white"
                  : "bg-gray-900 border-gray-800 text-gray-400 hover:text-white hover:border-gray-600"
                }`}
              >
                {style === "Dark Mode White" ? <Moon className="w-3 h-3" /> : <Plus className="w-3 h-3 opacity-30" />}
                <span>{style}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="pt-6 mt-auto">
          <button
            onClick={onGenerate}
            disabled={isGenerating || !config.prompt.trim()}
            className={`w-full py-5 rounded-2xl flex items-center justify-center space-x-3 font-black text-sm tracking-widest uppercase transition-all duration-300 ${
              isGenerating || !config.prompt.trim()
                ? 'bg-gray-900 text-gray-600'
                : 'bg-white text-black hover:bg-blue-600 hover:text-white active:scale-[0.98] shadow-2xl shadow-blue-500/10'
            }`}
          >
            {isGenerating ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                <Layers className="w-5 h-5" />
                <span>Generate Identity</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LogoControls;