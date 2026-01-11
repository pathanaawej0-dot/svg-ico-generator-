import React, { useState, useEffect } from 'react';
import { LogoConfig, GeneratedLogo } from './types';
import LogoControls from './components/LogoControls';
import LogoPreview from './components/LogoPreview';
import { generateLogoSvg } from './services/geminiService';
import { Layout, Command, AlertCircle, Sparkles, Wand2, Eye } from 'lucide-react';

const App: React.FC = () => {
  const [config, setConfig] = useState<LogoConfig>({
    prompt: ''
  });

  const [generatedLogo, setGeneratedLogo] = useState<GeneratedLogo | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'studio' | 'preview'>('studio');

  // Auto-switch to preview tab when generation starts/succeeds
  useEffect(() => {
    if (isGenerating || generatedLogo) {
      if (window.innerWidth < 1024) {
        setActiveTab('preview');
      }
    }
  }, [isGenerating, !!generatedLogo]);

  const handleGenerate = async () => {
    if (!config.prompt.trim()) return;
    
    setIsGenerating(true);
    setError(null);
    try {
      const svgContent = await generateLogoSvg(config);
      setGeneratedLogo({
        id: crypto.randomUUID(),
        svgContent,
        config: { ...config },
        timestamp: Date.now()
      });
    } catch (err: any) {
      setError(err.message || "Failed to generate logo. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row h-screen w-full bg-[#0B0F19] text-white overflow-hidden font-sans selection:bg-indigo-500/30">
      
      {/* Sidebar / Studio Section */}
      <aside className={`
        ${activeTab === 'studio' ? 'flex' : 'hidden'} lg:flex
        w-full lg:w-[420px] bg-[#0F131F] border-r border-gray-800/60 flex-col flex-shrink-0 z-20 relative 
        shadow-[4px_0_24px_-12px_rgba(0,0,0,0.5)] h-full
      `}>
        {/* Branding */}
        <div className="h-16 lg:h-20 px-6 flex items-center border-b border-gray-800/60 flex-shrink-0">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-br from-indigo-600 to-violet-600 rounded-xl shadow-lg shadow-indigo-500/20 ring-1 ring-white/10">
              <Command className="w-5 h-5 text-white" />
            </div>
            <div>
               <h1 className="text-lg font-bold tracking-tight text-white leading-none">
                VectorCraft
              </h1>
              <span className="text-[10px] font-semibold text-indigo-400 uppercase tracking-widest opacity-80">AI Studio</span>
            </div>
          </div>
        </div>
        
        {/* Controls */}
        <div className="flex-1 overflow-hidden relative">
           <LogoControls 
             config={config} 
             setConfig={setConfig} 
             onGenerate={handleGenerate}
             isGenerating={isGenerating}
           />
        </div>
        
        {/* Footer (Desktop Only) */}
        <div className="hidden lg:block p-5 border-t border-gray-800/60 bg-[#0F131F]">
           <div className="flex items-center justify-between text-xs text-gray-500 font-medium">
             <span className="flex items-center gap-1.5">
               <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
               System Operational
             </span>
             <span className="opacity-60">v1.3.0 • Responsive</span>
           </div>
        </div>
      </aside>

      {/* Main Content / Preview Area */}
      <main className={`
        ${activeTab === 'preview' ? 'flex' : 'hidden'} lg:flex
        flex-1 flex flex-col h-full relative overflow-hidden bg-[#0B0F19]
      `}>
        
        {/* Subtle Background Mesh */}
        <div className="absolute top-0 right-0 w-[300px] lg:w-[500px] h-[300px] lg:h-[500px] bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[300px] lg:w-[500px] h-[300px] lg:h-[500px] bg-violet-600/5 rounded-full blur-[120px] pointer-events-none"></div>

        {/* Top Navigation */}
        <header className="h-16 lg:h-20 flex items-center justify-between px-6 lg:px-8 z-10 flex-shrink-0">
            <div className="flex items-center space-x-2 text-gray-400 text-sm font-medium bg-[#1F2937]/50 px-3 py-1.5 rounded-full border border-gray-700/30 backdrop-blur-sm">
                <Layout className="w-4 h-4 text-gray-300" />
                <span className="hidden sm:inline text-gray-300">Workspace</span>
                <span className="hidden sm:inline text-gray-600">/</span>
                <span className="truncate max-w-[100px] sm:max-w-none">Untitled Project</span>
            </div>
            
            <div className="flex items-center space-x-4 lg:space-x-6">
                 <a href="https://ai.google.dev" target="_blank" rel="noreferrer" className="hidden sm:flex text-sm font-medium text-gray-400 hover:text-white transition-colors items-center gap-2">
                    Docs
                 </a>
                 <div className="w-8 h-8 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 p-[1px]">
                   <div className="w-full h-full rounded-full bg-[#0B0F19] flex items-center justify-center">
                      <Sparkles className="w-4 h-4 text-indigo-400" />
                   </div>
                 </div>
            </div>
        </header>

        {/* Error Notification */}
        {error && (
          <div className="absolute top-20 lg:top-24 left-1/2 transform -translate-x-1/2 z-50 w-[90%] max-w-md bg-red-500/10 border border-red-500/50 backdrop-blur-md text-red-200 px-4 py-3 lg:px-6 lg:py-4 rounded-2xl shadow-2xl flex items-center space-x-4 animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="p-2 bg-red-500/20 rounded-full flex-shrink-0">
              <AlertCircle className="w-5 h-5 text-red-400" />
            </div>
            <div className="flex flex-col flex-1 min-w-0">
               <span className="font-bold text-red-100 text-sm lg:text-base">Generation Failed</span>
               <span className="text-xs lg:text-sm text-red-300/80 truncate">{error}</span>
            </div>
            <button onClick={() => setError(null)} className="flex-shrink-0 hover:bg-red-500/20 rounded-lg p-2 transition-colors text-red-300">✕</button>
          </div>
        )}

        {/* Preview Container */}
        <div className="flex-1 p-4 lg:p-8 pt-0 overflow-hidden flex flex-col z-10">
          <LogoPreview 
            generatedLogo={generatedLogo} 
            isGenerating={isGenerating}
          />
        </div>
      </main>

      {/* Mobile Tab Navigation */}
      <nav className="lg:hidden h-16 bg-[#0F131F] border-t border-gray-800 flex items-center justify-around px-4 z-30">
        <button 
          onClick={() => setActiveTab('studio')}
          className={`flex flex-col items-center justify-center space-y-1 w-full h-full transition-colors ${activeTab === 'studio' ? 'text-indigo-400' : 'text-gray-500'}`}
        >
          <Wand2 className="w-5 h-5" />
          <span className="text-[10px] font-bold uppercase tracking-widest">Studio</span>
        </button>
        <button 
          onClick={() => setActiveTab('preview')}
          className={`flex flex-col items-center justify-center space-y-1 w-full h-full transition-colors ${activeTab === 'preview' ? 'text-indigo-400' : 'text-gray-500'}`}
        >
          <Eye className="w-5 h-5" />
          <span className="text-[10px] font-bold uppercase tracking-widest">Preview</span>
        </button>
      </nav>
    </div>
  );
};

export default App;