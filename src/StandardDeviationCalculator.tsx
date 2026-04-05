import React, { useState, useMemo, useEffect } from 'react';
import { 
  ChevronLeft, 
  BarChart3, 
  Trash2, 
  Info, 
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Sigma,
  Hash,
  Calculator,
  Sparkles
} from 'lucide-react';

type DatasetType = 'population' | 'sample';

interface StatsResult {
  mean: number;
  variance: number;
  sd: number;
  sum: number;
  count: number;
  deviations: number[];
  squaredDeviations: number[];
  sumOfSquares: number;
}

export default function StandardDeviationCalculator({ onBack }: { onBack: () => void }) {
  const [input, setInput] = useState<string>('10, 20, 30, 40, 50');
  const [datasetType, setDatasetType] = useState<DatasetType>('sample');
  const [showSteps, setShowSteps] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const cleanData = () => {
    const cleaned = input.replace(/[^0-9.,\s-]/g, '').replace(/\s+/g, ' ').trim();
    setInput(cleaned);
  };

  const stats = useMemo((): StatsResult | null => {
    const numbers = input
      .split(/[,\s\n]+/)
      .map(n => n.trim())
      .filter(n => n !== '' && !isNaN(Number(n)))
      .map(Number);

    if (numbers.length === 0) {
      setError("Please enter some numbers to begin.");
      return null;
    }

    if (datasetType === 'sample' && numbers.length < 2) {
      setError("Sample standard deviation requires at least 2 numbers.");
      return null;
    }

    setError(null);

    const count = numbers.length;
    const sum = numbers.reduce((a, b) => a + b, 0);
    const mean = sum / count;
    
    const deviations = numbers.map(x => x - mean);
    const squaredDeviations = deviations.map(d => d * d);
    const sumOfSquares = squaredDeviations.reduce((a, b) => a + b, 0);
    
    const denominator = datasetType === 'population' ? count : count - 1;
    const variance = sumOfSquares / denominator;
    const sd = Math.sqrt(variance);

    return {
      mean,
      variance,
      sd,
      sum,
      count,
      deviations,
      squaredDeviations,
      sumOfSquares
    };
  }, [input, datasetType]);

  // SVG Bell Curve Logic
  const bellCurve = useMemo(() => {
    if (!stats) return null;
    const { mean, sd } = stats;
    
    // Normal distribution function: f(x) = (1 / (sd * sqrt(2 * pi))) * e^(-0.5 * ((x - mean) / sd)^2)
    const points: { x: number, y: number }[] = [];
    const range = 4; // +/- 4 standard deviations
    const steps = 100;
    
    const start = mean - range * sd;
    const end = mean + range * sd;
    const stepSize = (end - start) / steps;

    for (let i = 0; i <= steps; i++) {
      const x = start + i * stepSize;
      const exponent = -0.5 * Math.pow((x - mean) / sd, 2);
      const y = (1 / (sd * Math.sqrt(2 * Math.PI))) * Math.exp(exponent);
      points.push({ x, y });
    }

    // Scale points to SVG box (400x200)
    const padding = 20;
    const width = 400;
    const height = 200;
    
    const maxY = Math.max(...points.map(p => p.y));
    
    const scaleX = (width - padding * 2) / (end - start);
    const scaleY = (height - padding * 2) / maxY;

    const svgPoints = points.map(p => ({
      x: padding + (p.x - start) * scaleX,
      y: height - padding - p.y * scaleY
    }));

    const pathData = `M ${svgPoints[0].x} ${svgPoints[0].y} ` + 
      svgPoints.slice(1).map(p => `L ${p.x} ${p.y}`).join(' ');

    // Highlight areas
    const getAreaPath = (sigma: number) => {
      const s = mean - sigma * sd;
      const e = mean + sigma * sd;
      const areaPoints = points.filter(p => p.x >= s && p.x <= e);
      if (areaPoints.length < 2) return "";
      
      const svgAreaPoints = areaPoints.map(p => ({
        x: padding + (p.x - start) * scaleX,
        y: height - padding - p.y * scaleY
      }));

      const first = svgAreaPoints[0];
      const last = svgAreaPoints[svgAreaPoints.length - 1];
      
      return `M ${first.x} ${height - padding} ` + 
        svgAreaPoints.map(p => `L ${p.x} ${p.y}`).join(' ') + 
        ` L ${last.x} ${height - padding} Z`;
    };

    return {
      pathData,
      sigma1: getAreaPath(1),
      sigma2: getAreaPath(2),
      sigma3: getAreaPath(3),
      meanX: padding + (mean - start) * scaleX
    };
  }, [stats]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-12 px-4 sm:px-6 lg:px-8 font-inter">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <button 
            onClick={onBack}
            className="flex items-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors group"
          >
            <ChevronLeft className="w-5 h-5 mr-1 group-hover:-translate-x-1 transition-transform" />
            Back
          </button>
          <div className="flex items-center gap-3">
            <div className="bg-lime-400 p-2 rounded-xl shadow-lg shadow-lime-400/20">
              <BarChart3 className="w-6 h-6 text-slate-900" />
            </div>
            <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
              Statistics <span className="text-cyan-500">Lab</span>
            </h1>
          </div>
          <div className="w-20"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Input Panel */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800">
              <div className="flex items-center justify-between mb-6">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400">Data Entry</label>
                <button 
                  onClick={cleanData}
                  className="flex items-center gap-2 text-[10px] font-black text-cyan-500 hover:text-cyan-600 transition-colors uppercase tracking-widest"
                >
                  <Trash2 className="w-3 h-3" />
                  Clean Data
                </button>
              </div>

              <textarea 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Enter numbers separated by commas, spaces, or new lines..."
                className="w-full h-48 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-2xl p-6 focus:outline-none focus:border-cyan-500 transition-all font-mono text-lg resize-none text-slate-900 dark:text-white"
              />

              <div className="mt-8">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4 block">Dataset Type</label>
                <div className="grid grid-cols-2 gap-3 bg-slate-50 dark:bg-slate-800 p-1.5 rounded-2xl">
                  <button
                    onClick={() => setDatasetType('sample')}
                    className={`py-3 rounded-xl text-sm font-bold transition-all ${datasetType === 'sample' ? 'bg-white dark:bg-slate-700 text-cyan-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                  >
                    Sample (n-1)
                  </button>
                  <button
                    onClick={() => setDatasetType('population')}
                    className={`py-3 rounded-xl text-sm font-bold transition-all ${datasetType === 'population' ? 'bg-white dark:bg-slate-700 text-lime-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                  >
                    Population (N)
                  </button>
                </div>
              </div>

              {error && (
                <div className="mt-6 p-4 bg-rose-50 dark:bg-rose-900/20 rounded-2xl border border-rose-100 dark:border-rose-800 flex items-start gap-3 text-rose-600 dark:text-rose-400 text-xs font-bold animate-shake">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  {error}
                </div>
              )}
            </div>

            {/* Formula Reference */}
            <div className="bg-slate-900 rounded-[2rem] p-8 text-white">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-4">Formula Reference</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400">Standard Deviation</span>
                  <span className="font-mono text-sm">
                    {datasetType === 'sample' ? 's = √[Σ(x - x̄)² / (n - 1)]' : 'σ = √[Σ(x - μ)² / N]'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400">Variance</span>
                  <span className="font-mono text-sm">
                    {datasetType === 'sample' ? 's² = Σ(x - x̄)² / (n - 1)' : 'σ² = Σ(x - μ)² / N'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Data Insights */}
          <div className="lg:col-span-7 space-y-8">
            {stats ? (
              <>
                {/* SD Hero Card */}
                <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-10 shadow-2xl shadow-lime-400/10 border border-slate-100 dark:border-slate-800 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Sigma className="w-32 h-32 text-lime-500" />
                  </div>
                  
                  <div className="relative z-10">
                    <span className="text-xs font-black uppercase tracking-widest text-slate-400 mb-2 block">Standard Deviation</span>
                    <div className="flex items-baseline gap-4">
                      <h2 className="text-7xl font-black text-lime-400 drop-shadow-[0_0_20px_rgba(50,255,126,0.3)]">
                        {stats.sd.toFixed(4)}
                      </h2>
                      <span className="text-slate-400 font-bold text-lg">({datasetType === 'sample' ? 's' : 'σ'})</span>
                    </div>
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-10 pt-10 border-t border-slate-100 dark:border-slate-800">
                    <StatBox label="Mean" value={stats.mean.toFixed(2)} icon={<Calculator className="w-4 h-4 text-cyan-500" />} />
                    <StatBox label="Variance" value={stats.variance.toFixed(2)} icon={<Sparkles className="w-4 h-4 text-lime-500" />} />
                    <StatBox label="Sum (Σx)" value={stats.sum.toFixed(2)} icon={<Sigma className="w-4 h-4 text-slate-400" />} />
                    <StatBox label="Count (n)" value={stats.count.toString()} icon={<Hash className="w-4 h-4 text-slate-400" />} />
                  </div>
                </div>

                {/* Bell Curve Visualization */}
                <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 border border-slate-100 dark:border-slate-800 shadow-xl">
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-xs font-black uppercase tracking-widest text-slate-400">Normal Distribution Curve</h3>
                    <div className="flex gap-4">
                      <LegendItem color="bg-cyan-500/40" label="±1σ" />
                      <LegendItem color="bg-cyan-500/20" label="±2σ" />
                      <LegendItem color="bg-cyan-500/10" label="±3σ" />
                    </div>
                  </div>

                  {bellCurve && (
                    <div className="w-full aspect-[2/1] relative">
                      <svg viewBox="0 0 400 200" className="w-full h-full overflow-visible">
                        {/* Shaded areas */}
                        <path d={bellCurve.sigma3} fill="rgba(15, 185, 177, 0.05)" />
                        <path d={bellCurve.sigma2} fill="rgba(15, 185, 177, 0.1)" />
                        <path d={bellCurve.sigma1} fill="rgba(15, 185, 177, 0.2)" />
                        
                        {/* Main Curve */}
                        <path 
                          d={bellCurve.pathData} 
                          fill="none" 
                          stroke="#0FB9B1" 
                          strokeWidth="3" 
                          strokeLinecap="round"
                        />

                        {/* Mean Line */}
                        <line 
                          x1={bellCurve.meanX} y1="20" 
                          x2={bellCurve.meanX} y2="180" 
                          stroke="#32FF7E" 
                          strokeWidth="2" 
                          strokeDasharray="4 4"
                        />
                        
                        {/* X-Axis */}
                        <line x1="20" y1="180" x2="380" y2="180" stroke="#cbd5e1" strokeWidth="1" />
                        
                        {/* Labels */}
                        <text x={bellCurve.meanX} y="195" textAnchor="middle" className="text-[10px] font-bold fill-slate-400">Mean (μ)</text>
                      </svg>
                    </div>
                  )}
                </div>

                {/* Step-by-Step Accordion */}
                <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 overflow-hidden shadow-lg">
                  <button 
                    onClick={() => setShowSteps(!showSteps)}
                    className="w-full p-6 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Info className="w-5 h-5 text-cyan-500" />
                      <span className="font-black text-sm uppercase tracking-widest text-slate-900 dark:text-white">Calculation Steps</span>
                    </div>
                    {showSteps ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                  </button>

                  {showSteps && (
                    <div className="p-8 pt-0 space-y-8 animate-fade-in">
                      <div className="space-y-4">
                        <StepItem 
                          num="1" 
                          title="Calculate the Mean" 
                          desc={`Sum of all values (${stats.sum.toFixed(2)}) divided by count (${stats.count}) = ${stats.mean.toFixed(4)}`}
                        />
                        <StepItem 
                          num="2" 
                          title="Find Deviations" 
                          desc="Subtract the mean from each individual value."
                        />
                        <StepItem 
                          num="3" 
                          title="Square the Deviations" 
                          desc="Square each result from step 2 to eliminate negative values."
                        />
                        <StepItem 
                          num="4" 
                          title="Sum of Squares" 
                          desc={`Total of all squared deviations = ${stats.sumOfSquares.toFixed(4)}`}
                        />
                        <StepItem 
                          num="5" 
                          title="Calculate Variance" 
                          desc={`Divide sum of squares by ${datasetType === 'sample' ? 'n-1' : 'N'} (${datasetType === 'sample' ? stats.count - 1 : stats.count}) = ${stats.variance.toFixed(4)}`}
                        />
                        <StepItem 
                          num="6" 
                          title="Final Standard Deviation" 
                          desc={`Take the square root of the variance = ${stats.sd.toFixed(4)}`}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-12 border border-dashed border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center text-slate-400">
                <BarChart3 className="w-16 h-16 mb-4 opacity-20" />
                <p className="font-bold">Enter your dataset to see insights</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        .animate-shake {
          animation: shake 0.2s ease-in-out 2;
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

function StatBox({ label, value, icon }: { label: string, value: string, icon: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <div className="flex items-center gap-2 mb-1">
        {icon}
        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{label}</span>
      </div>
      <div className="text-xl font-black text-slate-900 dark:text-white">{value}</div>
    </div>
  );
}

function LegendItem({ color, label }: { color: string, label: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className={`w-3 h-3 rounded-sm ${color}`}></div>
      <span className="text-[10px] font-bold text-slate-400">{label}</span>
    </div>
  );
}

function StepItem({ num, title, desc }: { num: string, title: string, desc: string }) {
  return (
    <div className="flex gap-4">
      <div className="w-6 h-6 rounded-full bg-cyan-500 flex items-center justify-center text-[10px] font-black text-white shrink-0">
        {num}
      </div>
      <div>
        <h4 className="text-sm font-black text-slate-900 dark:text-white mb-1">{title}</h4>
        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}
