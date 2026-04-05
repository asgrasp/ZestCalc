import { useState, useMemo } from 'react';
import { ArrowLeft, Activity, User, Ruler, Weight, Flame, Info, ChevronRight, Zap } from 'lucide-react';

interface CalorieCalculatorProps {
  onBack: () => void;
}

type Gender = 'male' | 'female';
type UnitSystem = 'us' | 'metric';

const activityLevels = [
  { value: 1.2, label: 'Sedentary', desc: 'Little or no exercise' },
  { value: 1.375, label: 'Lightly Active', desc: 'Exercise 1-3 times/week' },
  { value: 1.55, label: 'Moderately Active', desc: 'Exercise 3-5 times/week' },
  { value: 1.725, label: 'Very Active', desc: 'Exercise 6-7 times/week' },
  { value: 1.9, label: 'Extra Active', desc: 'Very intense exercise/physical job' },
];

export default function CalorieCalculator({ onBack }: CalorieCalculatorProps) {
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
  
  const [activityFactor, setActivityFactor] = useState<number>(1.2);

  // Sync logic
  const handleWeightChange = (val: number, unit: 'lbs' | 'kg') => {
    if (unit === 'lbs') {
      setWeightLbs(val);
      setWeightKg(val / 2.20462);
    } else {
      setWeightKg(val);
      setWeightLbs(val * 2.20462);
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
    // Mifflin-St Jeor Equation
    // Men: 10 * weight(kg) + 6.25 * height(cm) - 5 * age(y) + 5
    // Women: 10 * weight(kg) + 6.25 * height(cm) - 5 * age(y) - 161
    
    let bmr = (10 * weightKg) + (6.25 * heightCm) - (5 * age);
    if (gender === 'male') {
      bmr += 5;
    } else {
      bmr -= 161;
    }

    const tdee = bmr * activityFactor;
    
    // Macros (40/30/30)
    // Carbs: 4 cal/g, Protein: 4 cal/g, Fat: 9 cal/g
    const carbs = (tdee * 0.4) / 4;
    const protein = (tdee * 0.3) / 4;
    const fat = (tdee * 0.3) / 9;

    return {
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      loss: Math.round(tdee - 500),
      gain: Math.round(tdee + 500),
      macros: {
        carbs: Math.round(carbs),
        protein: Math.round(protein),
        fat: Math.round(fat)
      }
    };
  }, [gender, weightKg, heightCm, age, activityFactor]);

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
          Calorie <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-500 to-cyan-500">Calculator</span>
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Calculate your daily energy needs and macronutrient goals based on your body stats and activity level.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
        
        {/* Left Column: Body Stats */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-6 sm:p-8 border border-slate-100 dark:border-slate-700">
            <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
              <User className="w-6 h-6 text-cyan-500" />
              Body Stats
            </h2>

            <div className="space-y-8">
              {/* Gender & Unit Toggles */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">Gender</label>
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
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">Units</label>
                  <div className="flex p-1 bg-slate-100 dark:bg-slate-900 rounded-xl">
                    <button
                      onClick={() => setUnits('us')}
                      className={`flex-1 py-2.5 rounded-lg font-bold transition-all ${units === 'us' ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                    >
                      US
                    </button>
                    <button
                      onClick={() => setUnits('metric')}
                      className={`flex-1 py-2.5 rounded-lg font-bold transition-all ${units === 'metric' ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                    >
                      Metric
                    </button>
                  </div>
                </div>
              </div>

              {/* Age, Height, Weight */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Age</label>
                  <input
                    type="number"
                    value={age || ''}
                    onChange={(e) => setAge(Number(e.target.value))}
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-cyan-400 transition-all font-medium"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Weight</label>
                  <div className="relative">
                    <input
                      type="number"
                      value={units === 'us' ? (weightLbs || '') : (weightKg || '')}
                      onChange={(e) => handleWeightChange(Number(e.target.value), units === 'us' ? 'lbs' : 'kg')}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-cyan-400 transition-all font-medium pr-12"
                    />
                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-slate-400 font-bold">
                      {units === 'us' ? 'lbs' : 'kg'}
                    </div>
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Height</label>
                  {units === 'us' ? (
                    <div className="grid grid-cols-2 gap-4">
                      <div className="relative">
                        <input
                          type="number"
                          value={heightFt || ''}
                          onChange={(e) => handleHeightChange(Number(e.target.value), 'ft')}
                          className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-cyan-400 transition-all font-medium pr-8"
                        />
                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-slate-400 font-bold">ft</div>
                      </div>
                      <div className="relative">
                        <input
                          type="number"
                          value={heightIn || ''}
                          onChange={(e) => handleHeightChange(Number(e.target.value), 'in')}
                          className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-cyan-400 transition-all font-medium pr-8"
                        />
                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-slate-400 font-bold">in</div>
                      </div>
                    </div>
                  ) : (
                    <div className="relative">
                      <input
                        type="number"
                        value={heightCm || ''}
                        onChange={(e) => handleHeightChange(Number(e.target.value), 'cm')}
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-cyan-400 transition-all font-medium pr-12"
                      />
                      <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-slate-400 font-bold">cm</div>
                    </div>
                  )}
                </div>
              </div>

              {/* Activity Level */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-4">Activity Level</label>
                <div className="space-y-3">
                  {activityLevels.map((level) => (
                    <button
                      key={level.value}
                      onClick={() => setActivityFactor(level.value)}
                      className={`w-full text-left p-4 rounded-2xl border transition-all ${activityFactor === level.value ? 'bg-cyan-50 dark:bg-cyan-900/20 border-cyan-400 ring-1 ring-cyan-400' : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-cyan-200 dark:hover:border-cyan-800'}`}
                    >
                      <div className="flex justify-between items-center">
                        <span className={`font-bold ${activityFactor === level.value ? 'text-cyan-700 dark:text-cyan-400' : 'text-slate-900 dark:text-slate-100'}`}>
                          {level.label}
                        </span>
                        {activityFactor === level.value && <Zap className="w-4 h-4 text-cyan-500 fill-cyan-500" />}
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{level.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick Slider Adjustment */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-700">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Quick Activity Adjuster</label>
                  <span className="text-xs font-bold text-cyan-500 bg-cyan-50 dark:bg-cyan-900/30 px-2 py-1 rounded-lg">
                    x{activityFactor.toFixed(3)}
                  </span>
                </div>
                <input
                  type="range"
                  min="1.2"
                  max="1.9"
                  step="0.025"
                  value={activityFactor}
                  onChange={(e) => setActivityFactor(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Daily Goals Dashboard */}
        <div className="lg:col-span-7 space-y-6 flex flex-col">
          
          {/* TDEE Hero Card */}
          <div className="bg-slate-900 text-white rounded-3xl shadow-2xl p-8 sm:p-10 relative overflow-hidden group">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-lime-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-700"></div>
            
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-slate-400 font-medium text-lg uppercase tracking-wider mb-1">Maintenance Calories</h3>
                  <p className="text-slate-500 text-sm">Total Daily Energy Expenditure (TDEE)</p>
                </div>
                <div className="bg-slate-800 p-3 rounded-2xl">
                  <Flame className="w-6 h-6 text-lime-400" />
                </div>
              </div>
              
              <div className="text-7xl font-black tracking-tighter mb-8 text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-cyan-400 drop-shadow-[0_0_15px_rgba(50,255,126,0.3)]">
                {results.tdee}
                <span className="text-2xl font-bold ml-2 text-slate-500 uppercase tracking-widest">kcal/day</span>
              </div>

              <div className="flex items-center gap-4 pt-6 border-t border-slate-800">
                <div className="flex-1">
                  <div className="text-slate-500 text-xs uppercase font-bold mb-1">Basal Metabolic Rate (BMR)</div>
                  <div className="text-2xl font-bold text-slate-300">{results.bmr} <span className="text-sm font-medium text-slate-500">kcal</span></div>
                </div>
                <div className="w-px h-10 bg-slate-800"></div>
                <div className="flex-1">
                  <div className="text-slate-500 text-xs uppercase font-bold mb-1">Activity Multiplier</div>
                  <div className="text-2xl font-bold text-slate-300">x{activityFactor.toFixed(2)}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Goal Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {/* Weight Loss */}
            <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group">
              <div className="text-cyan-500 font-bold text-sm uppercase tracking-widest mb-2">Weight Loss</div>
              <div className="text-3xl font-black text-slate-900 dark:text-white mb-1">{results.loss}</div>
              <div className="text-xs text-slate-500">-500 kcal/day</div>
              <div className="mt-4 h-1.5 w-full bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden">
                <div className="h-full bg-cyan-500 w-2/3"></div>
              </div>
            </div>

            {/* Maintain */}
            <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border-2 border-lime-400 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all group scale-105">
              <div className="text-lime-500 font-bold text-sm uppercase tracking-widest mb-2">Maintain</div>
              <div className="text-3xl font-black text-slate-900 dark:text-white mb-1">{results.tdee}</div>
              <div className="text-xs text-slate-500">0 kcal/day</div>
              <div className="mt-4 h-1.5 w-full bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden">
                <div className="h-full bg-lime-500 w-full"></div>
              </div>
            </div>

            {/* Weight Gain */}
            <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group">
              <div className="text-amber-500 font-bold text-sm uppercase tracking-widest mb-2">Weight Gain</div>
              <div className="text-3xl font-black text-slate-900 dark:text-white mb-1">{results.gain}</div>
              <div className="text-xs text-slate-500">+500 kcal/day</div>
              <div className="mt-4 h-1.5 w-full bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden">
                <div className="h-full bg-amber-500 w-1/3 rotate-180"></div>
              </div>
            </div>
          </div>

          {/* Macronutrient Split */}
          <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-8 border border-slate-100 dark:border-slate-700 flex-1">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Activity className="w-5 h-5 text-cyan-500" />
              Macronutrient Split (40/30/30)
            </h3>

            <div className="space-y-8">
              {/* Carbs */}
              <div>
                <div className="flex justify-between items-end mb-2">
                  <div>
                    <span className="text-lg font-bold text-slate-900 dark:text-white">Carbohydrates</span>
                    <span className="text-sm text-slate-500 ml-2">40%</span>
                  </div>
                  <div className="text-xl font-black text-cyan-500">{results.macros.carbs}g</div>
                </div>
                <div className="h-3 w-full bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden">
                  <div className="h-full bg-cyan-500 transition-all duration-500" style={{ width: '40%' }}></div>
                </div>
              </div>

              {/* Protein */}
              <div>
                <div className="flex justify-between items-end mb-2">
                  <div>
                    <span className="text-lg font-bold text-slate-900 dark:text-white">Protein</span>
                    <span className="text-sm text-slate-500 ml-2">30%</span>
                  </div>
                  <div className="text-xl font-black text-lime-500">{results.macros.protein}g</div>
                </div>
                <div className="h-3 w-full bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden">
                  <div className="h-full bg-lime-500 transition-all duration-500" style={{ width: '30%' }}></div>
                </div>
              </div>

              {/* Fats */}
              <div>
                <div className="flex justify-between items-end mb-2">
                  <div>
                    <span className="text-lg font-bold text-slate-900 dark:text-white">Fats</span>
                    <span className="text-sm text-slate-500 ml-2">30%</span>
                  </div>
                  <div className="text-xl font-black text-amber-500">{results.macros.fat}g</div>
                </div>
                <div className="h-3 w-full bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-500 transition-all duration-500" style={{ width: '30%' }}></div>
                </div>
              </div>
            </div>

            <div className="mt-10 p-5 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-100 dark:border-slate-700 flex items-start gap-4">
              <div className="bg-white dark:bg-slate-800 p-2 rounded-xl shadow-sm">
                <Info className="w-5 h-5 text-cyan-500" />
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                This split is a general recommendation for balanced health. Depending on your specific goals (like muscle building or endurance), you may want to adjust these ratios with a professional nutritionist.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
