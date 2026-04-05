import { useState, useMemo } from 'react';
import { ArrowLeft, User, Ruler, Weight, Info, Zap, Activity, HelpCircle, Flame } from 'lucide-react';

interface BmrCalculatorProps {
  onBack: () => void;
}

type Gender = 'male' | 'female';
type UnitSystem = 'us' | 'metric';

export default function BmrCalculator({ onBack }: BmrCalculatorProps) {
  const [gender, setGender] = useState<Gender>('male');
  const [units, setUnits] = useState<UnitSystem>('us');
  const [age, setAge] = useState<number>(30);
  
  // Height
  const [heightCm, setHeightCm] = useState<number>(175);
  const [heightFt, setHeightFt] = useState<number>(5);
  const [heightIn, setHeightIn] = useState<number>(9);
  
  // Weight
  const [weightKg, setWeightKg] = useState<number>(70);
  const [weightLbs, setWeightLbs] = useState<number>(155);

  // Sync logic
  const handleWeightChange = (val: number, unit: 'lbs' | 'kg') => {
    if (unit === 'lbs') {
      setWeightLbs(val);
      setWeightKg(val * 0.453592);
    } else {
      setWeightKg(val);
      setWeightLbs(val / 0.453592);
    }
  };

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
    // Mifflin-St Jeor
    // Men: (10 × weight kg) + (6.25 × height cm) - (5 × age) + 5
    // Women: (10 × weight kg) + (6.25 × height cm) - (5 × age) - 161
    let mifflin = (10 * weightKg) + (6.25 * heightCm) - (5 * age);
    if (gender === 'male') mifflin += 5;
    else mifflin -= 161;

    // Revised Harris-Benedict
    // Men: 88.362 + (13.397 × weight kg) + (4.799 × height cm) - (5.677 × age)
    // Women: 447.593 + (9.247 × weight kg) + (3.098 × height cm) - (4.330 × age)
    let harris = 0;
    if (gender === 'male') {
      harris = 88.362 + (13.397 * weightKg) + (4.799 * heightCm) - (5.677 * age);
    } else {
      harris = 447.593 + (9.247 * weightKg) + (3.098 * heightCm) - (4.330 * age);
    }

    return {
      mifflin: Math.round(mifflin),
      harris: Math.round(harris),
      sedentary: Math.round(mifflin * 1.2),
      lightlyActive: Math.round(mifflin * 1.375)
    };
  }, [gender, weightKg, heightCm, age]);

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
          BMR <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-500 to-cyan-500">Calculator</span>
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Discover your Basal Metabolic Rate—the number of calories your body burns at complete rest.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
        
        {/* Left Column: Metabolic Inputs */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-6 sm:p-8 border border-slate-100 dark:border-slate-700">
            <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
              <Activity className="w-6 h-6 text-cyan-500" />
              Metabolic Profile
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

              {/* Unit Toggle */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">Unit System</label>
                <div className="flex p-1 bg-slate-100 dark:bg-slate-900 rounded-xl">
                  <button
                    onClick={() => setUnits('us')}
                    className={`flex-1 py-3 rounded-lg font-bold transition-all ${units === 'us' ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                  >
                    US Units
                  </button>
                  <button
                    onClick={() => setUnits('metric')}
                    className={`flex-1 py-3 rounded-lg font-bold transition-all ${units === 'metric' ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                  >
                    Metric
                  </button>
                </div>
              </div>

              {/* Age, Height, Weight */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="relative group">
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Age</label>
                    <div className="group/tooltip relative">
                      <HelpCircle className="w-4 h-4 text-slate-400 cursor-help" />
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-slate-900 text-white text-[10px] rounded-lg opacity-0 group-hover/tooltip:opacity-100 transition-opacity pointer-events-none z-20 border border-slate-700">
                        BMR naturally decreases with age as muscle mass typically declines.
                      </div>
                    </div>
                  </div>
                  <input
                    type="number" value={age || ''}
                    onChange={(e) => setAge(Number(e.target.value))}
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-cyan-400 transition-all font-medium"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Weight ({units === 'us' ? 'lbs' : 'kg'})</label>
                  <input
                    type="number" value={units === 'us' ? (weightLbs || '') : (weightKg || '')}
                    onChange={(e) => handleWeightChange(Number(e.target.value), units === 'us' ? 'lbs' : 'kg')}
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-cyan-400 transition-all font-medium"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Height</label>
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
              </div>

              <button className="w-full py-4 px-6 bg-gradient-to-r from-cyan-500 to-lime-500 text-white font-bold rounded-2xl shadow-lg shadow-cyan-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group relative overflow-hidden">
                <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                <Zap className="w-5 h-5 animate-pulse" />
                Calculate Metabolism
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Energy Results Dashboard */}
        <div className="lg:col-span-7 space-y-6 flex flex-col">
          
          {/* BMR Hero Card */}
          <div className="bg-slate-900 text-white rounded-3xl shadow-2xl p-8 sm:p-10 relative overflow-hidden group flex flex-col items-center text-center">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-lime-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-700"></div>
            
            <div className="relative z-10 w-full">
              <h3 className="text-slate-400 font-medium text-lg uppercase tracking-wider mb-4">Your Basal Metabolic Rate</h3>
              
              <div className="text-6xl sm:text-7xl font-black tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-cyan-400 drop-shadow-[0_0_15px_rgba(50,255,126,0.3)]">
                {results.mifflin.toLocaleString()}
              </div>
              <div className="text-xl font-bold text-slate-500 uppercase tracking-widest mb-8">Calories / Day</div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-4 rounded-2xl">
                  <div className="text-slate-500 text-xs font-bold uppercase mb-1">Mifflin-St Jeor</div>
                  <div className="text-2xl font-bold text-lime-400">{results.mifflin.toLocaleString()}</div>
                  <div className="text-[10px] text-slate-500 mt-1">Modern Standard</div>
                </div>
                <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-4 rounded-2xl">
                  <div className="text-slate-500 text-xs font-bold uppercase mb-1">Revised Harris-Benedict</div>
                  <div className="text-2xl font-bold text-cyan-400">{results.harris.toLocaleString()}</div>
                  <div className="text-[10px] text-slate-500 mt-1">Classic Standard</div>
                </div>
              </div>
            </div>
          </div>

          {/* What This Means Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-100 dark:border-slate-700 shadow-sm flex items-start gap-4">
              <div className="bg-cyan-50 dark:bg-cyan-900/30 p-3 rounded-2xl">
                <Flame className="w-6 h-6 text-cyan-500" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white mb-1">Resting Energy</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  BMR is the energy your body needs to maintain basic functions like breathing and circulation while at absolute rest.
                </p>
              </div>
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-100 dark:border-slate-700 shadow-sm flex items-start gap-4">
              <div className="bg-lime-50 dark:bg-lime-900/30 p-3 rounded-2xl">
                <Info className="w-6 h-6 text-lime-500" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white mb-1">The "Coma" State</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Think of this as your body's "idle" fuel consumption. It doesn't include calories burned from walking, talking, or eating.
                </p>
              </div>
            </div>
          </div>

          {/* Activity Multiplier Preview */}
          <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-8 border border-slate-100 dark:border-slate-700 flex-1">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Activity className="w-5 h-5 text-cyan-500" />
              Activity Scaling Preview
            </h3>

            <div className="overflow-hidden rounded-2xl border border-slate-100 dark:border-slate-700">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-900/50 text-slate-500 dark:text-slate-400 text-xs uppercase tracking-widest">
                    <th className="py-4 px-6 font-bold">Activity Level</th>
                    <th className="py-4 px-6 font-bold">Multiplier</th>
                    <th className="py-4 px-6 font-bold">Total Calories</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
                  <tr>
                    <td className="py-4 px-6">
                      <div className="font-bold text-slate-900 dark:text-slate-100">Sedentary</div>
                      <div className="text-[10px] text-slate-500">Little to no exercise</div>
                    </td>
                    <td className="py-4 px-6 text-slate-600 dark:text-slate-400">1.2x</td>
                    <td className="py-4 px-6 font-black text-slate-900 dark:text-white">{results.sedentary.toLocaleString()}</td>
                  </tr>
                  <tr className="bg-lime-50/30 dark:bg-lime-900/5">
                    <td className="py-4 px-6">
                      <div className="font-bold text-lime-600 dark:text-lime-400">Lightly Active</div>
                      <div className="text-[10px] text-slate-500">Exercise 1-3 days/week</div>
                    </td>
                    <td className="py-4 px-6 text-slate-600 dark:text-slate-400">1.375x</td>
                    <td className="py-4 px-6 font-black text-lime-600 dark:text-lime-400">{results.lightlyActive.toLocaleString()}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-8 p-5 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-100 dark:border-slate-700 flex items-start gap-4">
              <div className="bg-white dark:bg-slate-800 p-2 rounded-xl shadow-sm">
                <Zap className="w-5 h-5 text-cyan-500" />
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Want a full breakdown? Check out our <button className="text-cyan-500 font-bold hover:underline">Calorie Calculator</button> to see how your BMR scales with intense exercise and specific weight goals.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
