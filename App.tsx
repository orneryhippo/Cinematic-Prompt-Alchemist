
import React, { useState, useCallback } from 'react';
import { Layout } from './components/Layout';
import { VideoStyle, PromptResult, EnhancementConfig } from './types';
import { enhancePrompt } from './services/geminiService';

const App: React.FC = () => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<PromptResult | null>(null);
  const [config, setConfig] = useState<EnhancementConfig>({
    style: VideoStyle.CINEMATIC,
    aspectRatio: '16:9',
    intensity: 3,
  });

  const handleEnhance = useCallback(async () => {
    if (!input.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const enhanced = await enhancePrompt(input, config);
      setResult(enhanced);
    } catch (err: any) {
      setError(err?.message || "Failed to enhance prompt. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [input, config]);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // Visual feedback could be added here
  };

  return (
    <Layout>
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar Controls */}
        <div className="lg:col-span-4 space-y-6">
          <section className="glass-panel rounded-2xl p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <i className="fas fa-sliders-h text-blue-500"></i>
              Parameters
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Visual Style</label>
                <select 
                  value={config.style}
                  onChange={(e) => setConfig({...config, style: e.target.value as VideoStyle})}
                  className="w-full bg-[#1e1e1e] border border-white/10 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                >
                  {Object.values(VideoStyle).map(style => (
                    <option key={style} value={style}>{style}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Aspect Ratio</label>
                <div className="grid grid-cols-3 gap-2">
                  {['16:9', '9:16', '1:1'].map((ratio) => (
                    <button
                      key={ratio}
                      onClick={() => setConfig({...config, aspectRatio: ratio as any})}
                      className={`py-2 text-sm rounded-lg border transition-all ${
                        config.aspectRatio === ratio 
                        ? 'bg-blue-600/20 border-blue-500 text-blue-400' 
                        : 'bg-white/5 border-white/5 hover:border-white/20'
                      }`}
                    >
                      {ratio}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2 flex justify-between">
                  Detail Intensity
                  <span className="text-blue-400">{config.intensity}/5</span>
                </label>
                <input 
                  type="range" 
                  min="1" 
                  max="5" 
                  value={config.intensity}
                  onChange={(e) => setConfig({...config, intensity: parseInt(e.target.value)})}
                  className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
                />
              </div>
            </div>
          </section>

          <section className="bg-blue-600/10 border border-blue-500/20 rounded-2xl p-6 text-sm text-blue-300">
            <h3 className="font-bold mb-2 flex items-center gap-2">
              <i className="fas fa-info-circle"></i>
              Pro Tip
            </h3>
            <p>Describe sensory details like "the scent of rain" or "the crunch of dry leaves" to help Gemini interpret the atmosphere more vividly.</p>
          </section>
        </div>

        {/* Main Interface */}
        <div className="lg:col-span-8 space-y-6">
          {/* Input Area */}
          <div className="relative gradient-border rounded-2xl">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Paste your raw video idea here... (e.g., 'a cat in a space suit floating near a nebula')"
              className="w-full bg-transparent min-h-[160px] p-6 text-lg resize-none outline-none placeholder-gray-600"
            />
            <div className="absolute bottom-4 right-4 flex items-center gap-3">
              <button
                onClick={handleEnhance}
                disabled={loading || !input.trim()}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 disabled:opacity-50 disabled:cursor-not-allowed text-white px-8 py-3 rounded-xl font-bold transition-all flex items-center gap-2 shadow-xl shadow-purple-500/10"
              >
                {loading ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i>
                    Alchemizing...
                  </>
                ) : (
                  <>
                    <i className="fas fa-bolt"></i>
                    Enhance Prompt
                  </>
                )}
              </button>
            </div>
          </div>

          {error && (
            <div className="p-4 bg-red-900/20 border border-red-500/30 rounded-xl text-red-400 flex items-center gap-3">
              <i className="fas fa-exclamation-triangle"></i>
              {error}
            </div>
          )}

          {/* Results Area */}
          {result && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="glass-panel p-5 rounded-2xl border-l-4 border-l-blue-500">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-blue-400">Camera Work</h3>
                    <button onClick={() => copyToClipboard(result.cameraInstructions)} className="text-gray-500 hover:text-white transition-colors">
                      <i className="far fa-copy"></i>
                    </button>
                  </div>
                  <p className="text-sm leading-relaxed">{result.cameraInstructions}</p>
                </div>
                <div className="glass-panel p-5 rounded-2xl border-l-4 border-l-purple-500">
                   <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-purple-400">Lighting & Tone</h3>
                    <button onClick={() => copyToClipboard(result.lightingAndColor)} className="text-gray-500 hover:text-white transition-colors">
                      <i className="far fa-copy"></i>
                    </button>
                  </div>
                  <p className="text-sm leading-relaxed">{result.lightingAndColor}</p>
                </div>
              </div>

              <div className="glass-panel p-6 rounded-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={() => copyToClipboard(result.refinedPrompt)}
                    className="bg-white/10 hover:bg-white/20 p-2 rounded-lg text-white backdrop-blur-md"
                  >
                    <i className="fas fa-copy mr-2"></i>
                    Copy Final Prompt
                  </button>
                </div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-4 flex items-center gap-2">
                   <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                   Master Prompt
                </h3>
                <div className="bg-black/30 p-4 rounded-xl border border-white/5 font-mono text-sm leading-relaxed whitespace-pre-wrap select-all">
                  {result.refinedPrompt}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-white/5 rounded-full text-[10px] text-gray-400 border border-white/10">{config.style}</span>
                  <span className="px-3 py-1 bg-white/5 rounded-full text-[10px] text-gray-400 border border-white/10">Aspect {config.aspectRatio}</span>
                  <span className="px-3 py-1 bg-white/5 rounded-full text-[10px] text-gray-400 border border-white/10">Thematic: {result.theme}</span>
                </div>
              </div>
            </div>
          )}

          {!result && !loading && (
            <div className="flex flex-col items-center justify-center py-20 text-gray-600">
              <i className="fas fa-magic text-5xl mb-6 opacity-20"></i>
              <p className="text-lg">Input a concept to begin the alchemical transformation.</p>
              <p className="text-sm mt-2">Compatible with Sora, Runway, Luma, and Kling.</p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default App;
