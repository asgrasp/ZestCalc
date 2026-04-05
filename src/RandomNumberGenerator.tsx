import React, { useState, useEffect, useCallback } from 'react';
import { 
  ChevronLeft, 
  Dices, 
  Copy, 
  Check, 
  Settings2, 
  RefreshCw,
  Hash,
  ArrowUpDown,
  AlertCircle
} from 'lucide-react';

export default function RandomNumberGenerator({ onBack }: { onBack: () => void }) {
  const [min, setMin] = useState<number>(1);
  const [max, setMax] = useState<number>(100);
  const [count, setCount] = useState<number>(1);
  const [allowDuplicates, setAllowDuplicates] = useState<boolean>(false);
  const [sortResults, setSortResults] = useState<boolean>(false);
  
  const [results, setResults] = useState<number[]>([]);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Validation
  useEffect(() => {
    if (max <= min) {
      setError("Max must be greater than Min");
    } else if (!allowDuplicates && count > (max - min + 1)) {
      setError(`Cannot generate ${count} unique numbers in this range`);
    } else {
      setError(null);
    }
  }, [min, max, count, allowDuplicates]);

  const generateNumbers = useCallback(() => {
    if (error) return;

    setIsGenerating(true);
    setCopied(false);

    // Slot machine effect simulation
    const duration = 500;
    const interval = 50;
    const steps = duration / interval;
    let currentStep = 0;

    const timer = setInterval(() => {
      const tempResults: number[] = [];
      for (let i = 0; i < count; i++) {
        tempResults.push(Math.floor(Math.random() * (max - min + 1)) + min);
      }
      setResults(tempResults);
      
      currentStep++;
      if (currentStep >= steps) {
        clearInterval(timer);
        
        // Final generation
        const finalResults: number[] = [];
        if (!allowDuplicates) {
          const pool = Array.from({ length: max - min + 1 }, (_, i) => i + min);
          // Fisher-Yates Shuffle
          for (let i = pool.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [pool[i], pool[j]] = [pool[j], pool[i]];
          }
          finalResults.push(...pool.slice(0, count));
        } else {
          for (let i = 0; i < count; i++) {
            finalResults.push(Math.floor(Math.random() * (max - min + 1)) + min);
          }
        }

        if (sortResults) {
          finalResults.sort((a, b) => a - b);
        }

        setResults(finalResults);
        setIsGenerating(false);
      }
    }, interval);
  }, [min, max, count, allowDuplicates, sortResults, error]);

  const copyAll = () => {
    if (results.length === 0) return;
    navigator.clipboard.writeText(results.join(', '));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-12 px-4 sm:px-6 lg:px-8 font-inter">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button 
            onClick={onBack}
            className="flex items-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors group"
          >
            <ChevronLeft className="w-5 h-5 mr-1 group-hover:-translate-x-1 transition-transform" />
            Back
          </button>
          <div className="flex items-center gap-3">
            <div className="bg-lime-400 p-2 rounded-xl shadow-lg shadow-lime-400/20">
              <Dices className="w-6 h-6 text-slate-900" />
            </div>
            <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
              Random <span className="text-lime-500">Generator</span>
            </h1>
          </div>
          <div className="w-20"></div>
        </div>

        {/* RNG Dashboard Card */}
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-[2.5rem] p-8 md:p-10 shadow-2xl shadow-slate-200/50 dark:shadow-none border border-white/20 dark:border-slate-800 relative overflow-hidden">
          
          {/* Input Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Min Value</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Hash className="w-4 h-4 text-slate-400" />
                </div>
                <input 
                  type="number" 
                  value={min}
                  onChange={(e) => setMin(parseInt(e.target.value) || 0)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-2xl pl-10 pr-4 py-4 focus:outline-none focus:border-cyan-500 focus:shadow-[0_0_15px_rgba(6,182,212,0.2)] transition-all text-xl font-bold"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Max Value</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Hash className="w-4 h-4 text-slate-400" />
                </div>
                <input 
                  type="number" 
                  value={max}
                  onChange={(e) => setMax(parseInt(e.target.value) || 0)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-2xl pl-10 pr-4 py-4 focus:outline-none focus:border-cyan-500 focus:shadow-[0_0_15px_rgba(6,182,212,0.2)] transition-all text-xl font-bold"
                />
              </div>
            </div>
          </div>

          <div className="space-y-6 mb-10">
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Batch Size (How many?)</label>
              <input 
                type="number" 
                value={count}
                onChange={(e) => setCount(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-2xl px-6 py-4 focus:outline-none focus:border-cyan-500 focus:shadow-[0_0_15px_rgba(6,182,212,0.2)] transition-all text-xl font-bold"
              />
            </div>

            {/* Toggles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button 
                onClick={() => setAllowDuplicates(!allowDuplicates)}
                className={`flex items-center justify-between p-4 rounded-2xl border-2 transition-all ${
                  allowDuplicates 
                  ? 'bg-cyan-500/10 border-cyan-500 text-cyan-600 dark:text-cyan-400' 
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-100 dark:border-slate-700 text-slate-500'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Settings2 className="w-5 h-5" />
                  <span className="font-bold">Allow Duplicates</span>
                </div>
                <div className={`w-10 h-6 rounded-full relative transition-colors ${allowDuplicates ? 'bg-cyan-500' : 'bg-slate-300 dark:bg-slate-600'}`}>
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${allowDuplicates ? 'left-5' : 'left-1'}`}></div>
                </div>
              </button>

              <button 
                onClick={() => setSortResults(!sortResults)}
                className={`flex items-center justify-between p-4 rounded-2xl border-2 transition-all ${
                  sortResults 
                  ? 'bg-lime-500/10 border-lime-500 text-lime-600 dark:text-lime-400' 
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-100 dark:border-slate-700 text-slate-500'
                }`}
              >
                <div className="flex items-center gap-3">
                  <ArrowUpDown className="w-5 h-5" />
                  <span className="font-bold">Sort Results</span>
                </div>
                <div className={`w-10 h-6 rounded-full relative transition-colors ${sortResults ? 'bg-lime-500' : 'bg-slate-300 dark:bg-slate-600'}`}>
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${sortResults ? 'left-5' : 'left-1'}`}></div>
                </div>
              </button>
            </div>
          </div>

          {/* Validation Error */}
          {error && (
            <div className="mb-6 p-4 bg-rose-50 dark:bg-rose-900/20 rounded-2xl border border-rose-100 dark:border-rose-800 flex items-center gap-3 text-rose-600 dark:text-rose-400 font-bold text-sm">
              <AlertCircle className="w-5 h-5" />
              {error}
            </div>
          )}

          {/* Generate Button */}
          <button 
            onClick={generateNumbers}
            disabled={!!error || isGenerating}
            className={`w-full py-6 rounded-[2rem] text-2xl font-black transition-all flex items-center justify-center gap-4 shadow-xl ${
              error || isGenerating
              ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
              : 'bg-lime-400 text-slate-900 hover:scale-105 hover:shadow-lime-400/30 active:scale-95 animate-pulse-subtle'
            }`}
          >
            {isGenerating ? (
              <RefreshCw className="w-8 h-8 animate-spin" />
            ) : (
              <>
                <RefreshCw className="w-8 h-8" />
                GENERATE
              </>
            )}
          </button>

          {/* Results Area */}
          {(results.length > 0 || isGenerating) && (
            <div className="mt-12 pt-10 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xs font-black uppercase tracking-widest text-slate-400">Results</h3>
                {results.length > 1 && (
                  <button 
                    onClick={copyAll}
                    className="flex items-center gap-2 text-xs font-bold text-cyan-500 hover:text-cyan-600 transition-colors"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copied ? 'COPIED!' : 'COPY ALL'}
                  </button>
                )}
              </div>

              <div className="flex flex-wrap justify-center gap-4">
                {results.length === 1 ? (
                  <div className={`text-8xl font-black text-cyan-500 drop-shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all duration-300 ${isGenerating ? 'scale-110 blur-sm' : 'scale-100 blur-0'}`}>
                    {results[0]}
                  </div>
                ) : (
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 w-full">
                    {results.map((num, i) => (
                      <div 
                        key={i}
                        style={{ animationDelay: `${i * 50}ms` }}
                        className={`bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-2xl py-4 flex items-center justify-center text-2xl font-black text-slate-900 dark:text-white shadow-sm animate-fade-in transition-all ${isGenerating ? 'blur-[1px] opacity-50' : 'blur-0 opacity-100'}`}
                      >
                        {num}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes pulse-subtle {
          0%, 100% { box-shadow: 0 0 0 0 rgba(163, 230, 53, 0.4); }
          50% { box-shadow: 0 0 20px 10px rgba(163, 230, 53, 0.2); }
        }
        .animate-pulse-subtle {
          animation: pulse-subtle 2s infinite;
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
        }
      `}} />
    </div>
  );
}
