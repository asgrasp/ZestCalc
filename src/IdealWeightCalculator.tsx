import { useState, useMemo } from 'react';
import { ArrowLeft, User, Ruler, Weight, Info, Zap, Activity, HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

interface IdealWeightCalculatorProps {
  onBack: () => void;
}

type Gender = 'male' | 'female';
type UnitSystem = 'us' | 'metric';
type FrameSize = 'small' | 'medium' | 'large';

const formulaInfo = {
  hamwi: "Developed by Dr. G.J. Hamwi in 1964, this is one of the oldest and most widely used formulas in clinical settings.",
  devine: "Dr. B.J. Devine published this in 1974. It was originally intended for medicinal dosage calculations but became a fitness standard.",
  robinson: "Created by J.D. Robinson in 1983 as a modification to the Devine formula to improve accuracy for certain populations.",
  miller: "D.R. Miller introduced this in 1983 as another refinement to the Devine formula, aiming for a more balanced calculation."
};

export default function IdealWeightCalculator({ onBack }: IdealWeightCalculatorProps) {
  const [gender, setGender] = useState<Gender>('male');
  const [units, setUnits] = useState<UnitSystem>('us');
  const [age, setAge] = useState<number>(30);
  const [frameSize, setFrameSize] = useState<FrameSize>('medium');
  const [isFrameAccordionOpen, setIsFrameAccordionOpen] = useState(false);
  
  // Height
  const [heightCm, setHeightCm] = useState<number>(175);
  const [heightFt, setHeightFt] = useState<number>(5);
  const [heightIn, setHeightIn] = useState<number>(9);

  // Sync logic
  const handleHeightChange = (val: number, unit: 'cm' | 'ft' | 'in') => {
    if (unit === 'cm') {
      setHeightCm(val);
      const totalIn = val / 2.54;
      setHeightFt(Math.floor(totalIn / 12));
      setHeightIn(Math.round(totalIn % 12));
    } else {
      const newFt = unit === 'ft' ? val : heightFt;
      const newIn = unit === 'in' ? val : heightIn;
      if (unit === 'ft') setHeightFt(val);
      if (unit === 'in') setHeightIn(val);
      
      const totalIn = (newFt * 12) + newIn;
      setHeightCm(totalIn * 2.54);
    }
  };

  const results = useMemo(() => {
    const totalInches = (heightFt * 12) + heightIn;
    const inchesOver5ft = Math.max(0, totalInches - 60);

    // Formulas (Kg)
    let devine = 0;
    let robinson = 0;
    let miller = 0;
    let hamwi = 0;

    if (gender === 'male') {
      devine = 50 + (2.3 * inchesOver5ft);
      robinson = 52 + (1.9 * inchesOver5ft);
      miller = 56.2 + (1.41 * inchesOver5ft);
      hamwi = 48 + (2.7 * inchesOver5ft);
    } else {
      devine = 45.5 + (2.3 * inchesOver5ft);
      robinson = 49 + (1.7 * inchesOver5ft);
      miller = 53.1 + (1.36 * inchesOver5ft);
      hamwi = 45.5 + (2.2 * inchesOver5ft);
    }

    // Frame size adjustment (Standard is Medium)
    // Small: -10%, Large: +10%
    const frameMultiplier = frameSize === 'small' ? 0.9 : frameSize === 'large' ? 1.1 : 1.0;
    
    const adjustedDevine = devine * frameMultiplier;
    const adjustedRobinson = robinson * frameMultiplier;
    const adjustedMiller = miller * MillerAdjustment(gender, inchesOver5ft, frameSize); // Custom logic for Miller if needed, but sticking to prompt
    const adjustedHamwi = hamwi * frameMultiplier;

    // BMI Range (18.5 to 25)
    // BMI = weight(kg) / height(m)^2
    // weight = BMI * height(m)^2
    const heightM = heightCm / 100;
    const minWeightKg = 18.5 * (heightM * heightM);
    const maxWeightKg = 25 * (heightM * heightM);

    const avgIdealKg = (devine + robinson + miller + hamwi) / 4 * frameMultiplier;

    const convert = (kg: number) => units === 'us' ? kg * 2.20462 : kg;

    return {
      avg: Math.round(convert(avgIdealKg)),
      devine: Math.round(convert(adjustedDevine)),
      robinson: Math.round(convert(adjustedRobinson)),
      miller: Math.round(convert(miller * frameMultiplier)), // Simple multiplier for Miller
      hamwi: Math.round(convert(adjustedHamwi)),
      bmiMin: Math.round(convert(minWeightKg)),
      bmiMax: Math.round(convert(maxWeightKg)),
      unitLabel: units === 'us' ? 'lbs' : 'kg'
    };
  }, [gender, units, heightFt, heightIn, heightCm, frameSize]);

  // Helper for Miller if needed, but keeping it simple for now
  function MillerAdjustment(g: Gender, inches: number, frame: FrameSize) {
    return 1.0; // Placeholder
  }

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
          Ideal Weight <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-500 to-cyan-500">Calculator</span>
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Discover your scientific ideal weight range based on height, gender, and frame size using four major formulas.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
        
        {/* Left Column: Inputs */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-6 sm:p-8 border border-slate-100 dark:border-slate-700">
            <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
              <User className="w-6 h-6 text-cyan-500" />
              Your Profile
            </h2>

            <div className="space-y-8">
              {/* Gender Toggle */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">Gender</label>
                <div className="flex p-1 bg-slate-100 dark:bg-slate-900 rounded-xl">
                  <button
                    onClick={() => setGender('male')}
                    className={`flex-1 py-3 rounded-lg font-bold transition-all ${gender === 'male' ? 'bg-white dark:bg-slate-700 text-cyan-600 dark:text-cyan-400 shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                  >
                    Male
                  </button>
                  <button
                    onClick={() => setGender('female')}
                    className={`flex-1 py-3 rounded-lg font-bold transition-all ${gender === 'female' ? 'bg-white dark:bg-slate-700 text-lime-600 dark:text-lime-400 shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                  >
                    Female
                  </button>
                </div>
              </div>

              {/* Height Input */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Height</label>
                  <div className="flex p-1 bg-slate-100 dark:bg-slate-900 rounded-lg text-xs">
                    <button
                      onClick={() => setUnits('us')}
                      className={`px-3 py-1 rounded-md font-bold transition-all ${units === 'us' ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500'}`}
                    >
                      US
                    </button>
                    <button
                      onClick={() => setUnits('metric')}
                      className={`px-3 py-1 rounded-md font-bold transition-all ${units === 'metric' ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500'}`}
                    >
                      Metric
                    </button>
                  </div>
                </div>
                
                {units === 'us' ? (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="relative">
                      <input
                        type="number" value={heightFt || ''}
                        onChange={(e) => handleHeightChange(Number(e.target.value), 'ft')}
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-cyan-400 transition-all font-medium pr-8"
                      />
                      <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-slate-400 font-bold">ft</div>
                    </div>
                    <div className="relative">
                      <input
                        type="number" value={heightIn || ''}
                        onChange={(e) => handleHeightChange(Number(e.target.value), 'in')}
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-cyan-400 transition-all font-medium pr-8"
                      />
                      <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-slate-400 font-bold">in</div>
                    </div>
                  </div>
                ) : (
                  <div className="relative">
                    <input
                      type="number" value={heightCm || ''}
                      onChange={(e) => handleHeightChange(Number(e.target.value), 'cm')}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-cyan-400 transition-all font-medium pr-12"
                    />
                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-slate-400 font-bold">cm</div>
                  </div>
                )}
              </div>

              {/* Age Input */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Age</label>
                <input
                  type="number" value={age || ''}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-cyan-400 transition-all font-medium"
                />
              </div>

              {/* Frame Size Accordion */}
              <div className="border border-slate-100 dark:border-slate-700 rounded-2xl overflow-hidden">
                <button 
                  onClick={() => setIsFrameAccordionOpen(!isFrameAccordionOpen)}
                  className="w-full px-6 py-4 flex justify-between items-center bg-slate-50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <Ruler className="w-4 h-4 text-lime-500" />
                    <span className="font-bold text-slate-900 dark:text-white">Frame Size</span>
                  </div>
                  {isFrameAccordionOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
                
                {isFrameAccordionOpen && (
                  <div className="p-6 space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
                    <p className="text-xs text-slate-500 mb-4">Adjusting for frame size increases accuracy. Measure your wrist circumference to determine your frame.</p>
                    <div className="grid grid-cols-3 gap-3">
                      {(['small', 'medium', 'large'] as FrameSize[]).map((size) => (
                        <button
                          key={size}
                          onClick={() => setFrameSize(size)}
                          className={`py-2 px-3 rounded-xl border-2 font-bold capitalize transition-all ${frameSize === size ? 'border-lime-400 bg-lime-50 dark:bg-lime-900/20 text-lime-600 dark:text-lime-400' : 'border-slate-100 dark:border-slate-700 text-slate-500 hover:border-lime-200'}`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <button className="w-full py-4 px-6 bg-gradient-to-r from-lime-500 to-cyan-500 text-white font-bold rounded-2xl shadow-lg shadow-lime-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group relative overflow-hidden">
                <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                <Zap className="w-5 h-5 animate-pulse" />
                Calculate Ideal Weight
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Scientific Ranges Dashboard */}
        <div className="lg:col-span-7 space-y-6 flex flex-col">
          
          {/* Ideal Weight Hero */}
          <div className="bg-slate-900 text-white rounded-3xl shadow-2xl p-8 sm:p-10 relative overflow-hidden group flex flex-col items-center text-center">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-lime-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-700"></div>
            
            <div className="relative z-10 w-full">
              <h3 className="text-slate-400 font-medium text-lg uppercase tracking-wider mb-4">Your Scientific Ideal Weight</h3>
              
              <div className="text-7xl sm:text-8xl font-black tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-cyan-400 drop-shadow-[0_0_15px_rgba(50,255,126,0.3)]">
                {results.avg}
              </div>
              <div className="text-2xl font-bold text-slate-500 uppercase tracking-widest mb-8">{results.unitLabel}</div>

              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-6 rounded-2xl max-w-md mx-auto">
                <div className="text-slate-500 text-xs font-bold uppercase mb-2">Average of 4 Major Formulas</div>
                <p className="text-sm text-slate-400 leading-relaxed">
                  This represents the consensus of the Hamwi, Devine, Robinson, and Miller formulas for your specific height and profile.
                </p>
              </div>
            </div>
          </div>

          {/* Formula Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {Object.entries({
              hamwi: { title: "G.J. Hamwi", val: results.hamwi },
              devine: { title: "B.J. Devine", val: results.devine },
              robinson: { title: "J.D. Robinson", val: results.robinson },
              miller: { title: "D.R. Miller", val: results.miller }
            }).map(([key, data]) => (
              <div key={key} className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group relative">
                <div className="flex justify-between items-start mb-4">
                  <div className="text-slate-500 font-bold text-xs uppercase tracking-widest">{data.title}</div>
                  <div className="group/tooltip relative">
                    <HelpCircle className="w-4 h-4 text-slate-300 cursor-help" />
                    <div className="absolute bottom-full right-0 mb-2 w-48 p-3 bg-slate-900 text-white text-[10px] rounded-xl opacity-0 group-hover/tooltip:opacity-100 transition-opacity pointer-events-none z-20 border border-slate-700 shadow-xl">
                      {formulaInfo[key as keyof typeof formulaInfo]}
                    </div>
                  </div>
                </div>
                <div className="text-3xl font-black text-slate-900 dark:text-white mb-1">
                  {data.val} <span className="text-sm font-medium text-slate-400">{results.unitLabel}</span>
                </div>
                <div className="mt-4 h-1 w-full bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden">
                  <div className="h-full bg-lime-400 transition-all duration-500" style={{ width: `${(data.val / results.avg) * 100}%` }}></div>
                </div>
              </div>
            ))}
          </div>

          {/* Healthy BMI Range Bar */}
          <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-8 border border-slate-100 dark:border-slate-700">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Activity className="w-5 h-5 text-cyan-500" />
              Healthy BMI Weight Range
            </h3>

            <div className="space-y-6">
              <div className="flex justify-between items-end">
                <div>
                  <span className="text-sm font-bold text-slate-500 uppercase tracking-widest">Normal BMI (18.5 - 25)</span>
                  <div className="text-2xl font-black text-slate-900 dark:text-white mt-1">
                    {results.bmiMin} - {results.bmiMax} <span className="text-sm font-medium text-slate-400">{results.unitLabel}</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-lime-500 bg-lime-50 dark:bg-lime-900/30 px-3 py-1 rounded-full">Healthy Zone</span>
                </div>
              </div>

              <div className="relative h-4 w-full bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden flex">
                <div className="h-full bg-amber-400" style={{ width: '20%' }}></div>
                <div className="h-full bg-lime-400" style={{ width: '40%' }}></div>
                <div className="h-full bg-amber-400" style={{ width: '20%' }}></div>
                <div className="h-full bg-red-400" style={{ width: '20%' }}></div>
                
                {/* Marker for current ideal */}
                <div 
                  className="absolute top-0 bottom-0 w-1 bg-white shadow-lg z-10 transition-all duration-1000"
                  style={{ left: `${((results.avg - results.bmiMin * 0.8) / (results.bmiMax * 1.5 - results.bmiMin * 0.8)) * 100}%` }}
                ></div>
              </div>
              
              <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                <span>Underweight</span>
                <span>Healthy</span>
                <span>Overweight</span>
                <span>Obese</span>
              </div>
            </div>

            <div className="mt-8 p-5 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-100 dark:border-slate-700 flex items-start gap-4">
              <div className="bg-white dark:bg-slate-800 p-2 rounded-xl shadow-sm">
                <Info className="w-5 h-5 text-cyan-500" />
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                While these formulas provide a scientific baseline, your "ideal" weight also depends on muscle mass, bone density, and overall body composition. Use this as a guide, not an absolute rule.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
