import { useState, useMemo, useEffect } from 'react';
import { ArrowLeft, User, Ruler, Weight, Info, HelpCircle, Activity, CheckCircle2, Zap } from 'lucide-react';

interface BodyFatCalculatorProps {
  onBack: () => void;
}

type Gender = 'male' | 'female';
type UnitSystem = 'us' | 'metric';

export default function BodyFatCalculator({ onBack }: BodyFatCalculatorProps) {
  const [gender, setGender] = useState<Gender>('male');
  const [units, setUnits] = useState<UnitSystem>('us');
  
  // Inputs
  const [weight, setWeight] = useState<number>(180);
  const [height, setHeight] = useState<number>(70);
  const [neck, setNeck] = useState<number>(15);
  const [waist, setWaist] = useState<number>(34);
  const [hips, setHips] = useState<number>(38); // Only for female

  // Tooltip state
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);

  const tooltips = {
    neck: "Measure below the larynx (Adam's apple), sloping slightly downward to the front.",
    waist: gender === 'male' ? "Measure horizontally at the level of the navel." : "Measure horizontally at the level of minimal abdominal width.",
    hips: "Measure at the largest horizontal circumference of the buttocks.",
    height: "Measure without shoes, standing straight against a wall.",
    weight: "Measure on a scale, preferably in the morning before eating."
  };

  const results = useMemo(() => {
    // Convert to metric for calculation
    const h = units === 'us' ? height * 2.54 : height;
    const w = units === 'us' ? weight * 0.453592 : weight;
    const n = units === 'us' ? neck * 2.54 : neck;
    const wa = units === 'us' ? waist * 2.54 : waist;
    const hi = units === 'us' ? hips * 2.54 : hips;

    let bodyFat = 0;

    try {
      if (gender === 'male') {
        // Men (Metric): 495 / (1.0324 - 0.19077 * log10(waist - neck) + 0.15456 * log10(height)) - 450
        const denominator = 1.0324 - 0.19077 * Math.log10(wa - n) + 0.15456 * Math.log10(h);
        bodyFat = 495 / denominator - 450;
      } else {
        // Women (Metric): 495 / (1.29579 - 0.35004 * log10(waist + hip - neck) + 0.22100 * log10(height)) - 450
        const denominator = 1.29579 - 0.35004 * Math.log10(wa + hi - n) + 0.22100 * Math.log10(h);
        bodyFat = 495 / denominator - 450;
      }
    } catch (e) {
      bodyFat = 0;
    }

    if (isNaN(bodyFat) || bodyFat < 0 || bodyFat === Infinity) bodyFat = 0;

    const fatMass = (bodyFat / 100) * weight;
    const leanMass = weight - fatMass;

    // Categories
    let category = 'Unknown';
    let color = 'text-slate-500';
    let bgColor = 'bg-slate-500';

    if (gender === 'male') {
      if (bodyFat < 6) { category = 'Essential Fat'; color = 'text-cyan-500'; bgColor = 'bg-cyan-500'; }
      else if (bodyFat < 14) { category = 'Athletic'; color = 'text-lime-500'; bgColor = 'bg-lime-500'; }
      else if (bodyFat < 18) { category = 'Fitness'; color = 'text-lime-400'; bgColor = 'bg-lime-400'; }
      else if (bodyFat < 25) { category = 'Average'; color = 'text-amber-500'; bgColor = 'bg-amber-500'; }
      else { category = 'Obese'; color = 'text-red-500'; bgColor = 'bg-red-500'; }
    } else {
      if (bodyFat < 14) { category = 'Essential Fat'; color = 'text-cyan-500'; bgColor = 'bg-cyan-500'; }
      else if (bodyFat < 21) { category = 'Athletic'; color = 'text-lime-500'; bgColor = 'bg-lime-500'; }
      else if (bodyFat < 25) { category = 'Fitness'; color = 'text-lime-400'; bgColor = 'bg-lime-400'; }
      else if (bodyFat < 32) { category = 'Average'; color = 'text-amber-500'; bgColor = 'bg-amber-500'; }
      else { category = 'Obese'; color = 'text-red-500'; bgColor = 'bg-red-500'; }
    }

    return {
      bodyFat: bodyFat.toFixed(1),
      fatMass: fatMass.toFixed(1),
      leanMass: leanMass.toFixed(1),
      category,
      color,
      bgColor,
      percent: Math.min(100, Math.max(0, bodyFat))
    };
  }, [gender, units, weight, height, neck, waist, hips]);

  // SVG Circle Progress
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (Number(results.percent) / 100) * circumference;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button 
        onClick={onBack}
        className="flex items-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 transition-colors mb-8 font-medium"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Tools
      </button>

      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
          Body Fat <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-500 to-cyan-500">Calculator</span>
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Estimate your body fat percentage using the U.S. Navy Method—the gold standard for tape-measure calculations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
        
        {/* Left Column: Measurements */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-6 sm:p-8 border border-slate-100 dark:border-slate-700">
            <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
              <Ruler className="w-6 h-6 text-lime-500" />
              Measurements
            </h2>

            <div className="space-y-6">
              {/* Gender & Unit Toggles */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Gender</label>
                  <div className="flex p-1 bg-slate-100 dark:bg-slate-900 rounded-xl">
                    <button
                      onClick={() => setGender('male')}
                      className={`flex-1 py-2.5 rounded-lg font-bold transition-all ${gender === 'male' ? 'bg-white dark:bg-slate-700 text-cyan-600 dark:text-cyan-400 shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                    >
                      Male
                    </button>
                    <button
                      onClick={() => setGender('female')}
                      className={`flex-1 py-2.5 rounded-lg font-bold transition-all ${gender === 'female' ? 'bg-white dark:bg-slate-700 text-lime-600 dark:text-lime-400 shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                    >
                      Female
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Units</label>
                  <div className="flex p-1 bg-slate-100 dark:bg-slate-900 rounded-xl">
                    <button
                      onClick={() => setUnits('us')}
                      className={`flex-1 py-2.5 rounded-lg font-bold transition-all ${units === 'us' ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                    >
                      US (in)
                    </button>
                    <button
                      onClick={() => setUnits('metric')}
                      className={`flex-1 py-2.5 rounded-lg font-bold transition-all ${units === 'metric' ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                    >
                      Metric (cm)
                    </button>
                  </div>
                </div>
              </div>

              {/* Input Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Height */}
                <div className="relative group">
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Height</label>
                    <button 
                      onMouseEnter={() => setActiveTooltip('height')}
                      onMouseLeave={() => setActiveTooltip(null)}
                      className="text-slate-400 hover:text-cyan-500 transition-colors"
                    >
                      <HelpCircle className="w-4 h-4" />
                    </button>
                  </div>
                  <input
                    type="number"
                    value={height || ''}
                    onChange={(e) => setHeight(Number(e.target.value))}
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-cyan-400 transition-all font-medium group-hover:border-cyan-200 dark:group-hover:border-cyan-800"
                  />
                  {activeTooltip === 'height' && (
                    <div className="absolute z-20 bottom-full left-0 mb-2 p-3 bg-slate-900 text-white text-xs rounded-xl shadow-xl w-48 border border-slate-700 animate-in fade-in slide-in-from-bottom-2">
                      {tooltips.height}
                    </div>
                  )}
                </div>

                {/* Weight */}
                <div className="relative group">
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Weight ({units === 'us' ? 'lbs' : 'kg'})</label>
                    <button 
                      onMouseEnter={() => setActiveTooltip('weight')}
                      onMouseLeave={() => setActiveTooltip(null)}
                      className="text-slate-400 hover:text-cyan-500 transition-colors"
                    >
                      <HelpCircle className="w-4 h-4" />
                    </button>
                  </div>
                  <input
                    type="number"
                    value={weight || ''}
                    onChange={(e) => setWeight(Number(e.target.value))}
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-cyan-400 transition-all font-medium group-hover:border-cyan-200 dark:group-hover:border-cyan-800"
                  />
                  {activeTooltip === 'weight' && (
                    <div className="absolute z-20 bottom-full left-0 mb-2 p-3 bg-slate-900 text-white text-xs rounded-xl shadow-xl w-48 border border-slate-700 animate-in fade-in slide-in-from-bottom-2">
                      {tooltips.weight}
                    </div>
                  )}
                </div>

                {/* Neck */}
                <div className="relative group">
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Neck</label>
                    <button 
                      onMouseEnter={() => setActiveTooltip('neck')}
                      onMouseLeave={() => setActiveTooltip(null)}
                      className="text-slate-400 hover:text-cyan-500 transition-colors"
                    >
                      <HelpCircle className="w-4 h-4" />
                    </button>
                  </div>
                  <input
                    type="number"
                    value={neck || ''}
                    onChange={(e) => setNeck(Number(e.target.value))}
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-cyan-400 transition-all font-medium group-hover:border-cyan-200 dark:group-hover:border-cyan-800"
                  />
                  {activeTooltip === 'neck' && (
                    <div className="absolute z-20 bottom-full left-0 mb-2 p-3 bg-slate-900 text-white text-xs rounded-xl shadow-xl w-48 border border-slate-700 animate-in fade-in slide-in-from-bottom-2">
                      {tooltips.neck}
                    </div>
                  )}
                </div>

                {/* Waist */}
                <div className="relative group">
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Waist</label>
                    <button 
                      onMouseEnter={() => setActiveTooltip('waist')}
                      onMouseLeave={() => setActiveTooltip(null)}
                      className="text-slate-400 hover:text-cyan-500 transition-colors"
                    >
                      <HelpCircle className="w-4 h-4" />
                    </button>
                  </div>
                  <input
                    type="number"
                    value={waist || ''}
                    onChange={(e) => setWaist(Number(e.target.value))}
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-cyan-400 transition-all font-medium group-hover:border-cyan-200 dark:group-hover:border-cyan-800"
                  />
                  {activeTooltip === 'waist' && (
                    <div className="absolute z-20 bottom-full left-0 mb-2 p-3 bg-slate-900 text-white text-xs rounded-xl shadow-xl w-48 border border-slate-700 animate-in fade-in slide-in-from-bottom-2">
                      {tooltips.waist}
                    </div>
                  )}
                </div>

                {/* Hips (Female Only) */}
                {gender === 'female' && (
                  <div className="relative group sm:col-span-2 animate-in fade-in slide-in-from-top-2 duration-300">
                    <div className="flex justify-between items-center mb-2">
                      <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Hips</label>
                      <button 
                        onMouseEnter={() => setActiveTooltip('hips')}
                        onMouseLeave={() => setActiveTooltip(null)}
                        className="text-slate-400 hover:text-cyan-500 transition-colors"
                      >
                        <HelpCircle className="w-4 h-4" />
                      </button>
                    </div>
                    <input
                      type="number"
                      value={hips || ''}
                      onChange={(e) => setHips(Number(e.target.value))}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-cyan-400 transition-all font-medium group-hover:border-cyan-200 dark:group-hover:border-cyan-800"
                    />
                    {activeTooltip === 'hips' && (
                      <div className="absolute z-20 bottom-full left-0 mb-2 p-3 bg-slate-900 text-white text-xs rounded-xl shadow-xl w-48 border border-slate-700 animate-in fade-in slide-in-from-bottom-2">
                        {tooltips.hips}
                      </div>
                    )}
                  </div>
                )}
              </div>

              <button className="w-full py-4 px-6 bg-gradient-to-r from-lime-500 to-cyan-500 text-white font-bold rounded-2xl shadow-lg shadow-lime-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group relative overflow-hidden">
                <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                <Zap className="w-5 h-5 animate-pulse" />
                Calculate Composition
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Composition Results */}
        <div className="lg:col-span-7 space-y-6 flex flex-col">
          
          {/* Main Result Card */}
          <div className="bg-slate-900 text-white rounded-3xl shadow-2xl p-8 sm:p-10 relative overflow-hidden group flex flex-col items-center text-center">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-lime-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-700"></div>
            
            <div className="relative z-10 w-full">
              <h3 className="text-slate-400 font-medium text-lg uppercase tracking-wider mb-8">Body Fat Percentage</h3>
              
              <div className="relative inline-flex items-center justify-center mb-8">
                <svg className="w-48 h-48 transform -rotate-90">
                  <circle
                    cx="96"
                    cy="96"
                    r={radius}
                    stroke="currentColor"
                    strokeWidth="12"
                    fill="transparent"
                    className="text-slate-800"
                  />
                  <circle
                    cx="96"
                    cy="96"
                    r={radius}
                    stroke="currentColor"
                    strokeWidth="12"
                    fill="transparent"
                    strokeDasharray={circumference}
                    style={{ strokeDashoffset: offset }}
                    strokeLinecap="round"
                    className="text-lime-400 transition-all duration-1000 ease-out drop-shadow-[0_0_8px_rgba(50,255,126,0.5)]"
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-5xl font-black tracking-tighter text-white">
                    {results.bodyFat}%
                  </span>
                  <span className={`text-sm font-bold uppercase tracking-widest mt-1 ${results.color}`}>
                    {results.category}
                  </span>
                </div>
              </div>

              {/* Lean vs Fat Bar */}
              <div className="w-full max-w-md mx-auto space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-slate-400">
                  <span>Lean Mass: {results.leanMass} {units === 'us' ? 'lbs' : 'kg'}</span>
                  <span>Fat Mass: {results.fatMass} {units === 'us' ? 'lbs' : 'kg'}</span>
                </div>
                <div className="h-4 w-full bg-slate-800 rounded-full overflow-hidden flex">
                  <div 
                    className="h-full bg-lime-400 transition-all duration-1000" 
                    style={{ width: `${100 - Number(results.percent)}%` }}
                  ></div>
                  <div 
                    className="h-full bg-cyan-400 transition-all duration-1000" 
                    style={{ width: `${results.percent}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* Ideal Body Fat Table */}
          <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-8 border border-slate-100 dark:border-slate-700 flex-1">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Activity className="w-5 h-5 text-cyan-500" />
              Ideal Body Fat Ranges
            </h3>

            <div className="overflow-hidden rounded-2xl border border-slate-100 dark:border-slate-700">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-900/50 text-slate-500 dark:text-slate-400 text-xs uppercase tracking-widest">
                    <th className="py-4 px-6 font-bold">Category</th>
                    <th className="py-4 px-6 font-bold">Men</th>
                    <th className="py-4 px-6 font-bold">Women</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
                  <tr>
                    <td className="py-4 px-6 font-bold text-slate-900 dark:text-slate-100">Essential Fat</td>
                    <td className="py-4 px-6 text-slate-600 dark:text-slate-400">2 - 5%</td>
                    <td className="py-4 px-6 text-slate-600 dark:text-slate-400">10 - 13%</td>
                  </tr>
                  <tr className="bg-lime-50/30 dark:bg-lime-900/5">
                    <td className="py-4 px-6 font-bold text-lime-600 dark:text-lime-400">Athletes</td>
                    <td className="py-4 px-6 text-slate-600 dark:text-slate-400">6 - 13%</td>
                    <td className="py-4 px-6 text-slate-600 dark:text-slate-400">14 - 20%</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-bold text-cyan-600 dark:text-cyan-400">Fitness</td>
                    <td className="py-4 px-6 text-slate-600 dark:text-slate-400">14 - 17%</td>
                    <td className="py-4 px-6 text-slate-600 dark:text-slate-400">21 - 24%</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-bold text-slate-900 dark:text-slate-100">Average</td>
                    <td className="py-4 px-6 text-slate-600 dark:text-slate-400">18 - 24%</td>
                    <td className="py-4 px-6 text-slate-600 dark:text-slate-400">25 - 31%</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-bold text-red-500">Obese</td>
                    <td className="py-4 px-6 text-slate-600 dark:text-slate-400">25% +</td>
                    <td className="py-4 px-6 text-slate-600 dark:text-slate-400">32% +</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-8 p-5 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-100 dark:border-slate-700 flex items-start gap-4">
              <div className="bg-white dark:bg-slate-800 p-2 rounded-xl shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-lime-500" />
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                The U.S. Navy Method is widely considered the most accurate tape-measure method, with a margin of error of only 3-4% compared to DEXA scans.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
