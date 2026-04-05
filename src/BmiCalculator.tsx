import { useState, useEffect } from 'react';
import { ArrowLeft, RotateCcw, ChevronDown, ChevronUp, Info } from 'lucide-react';

interface BmiCalculatorProps {
  onBack: () => void;
}

export default function BmiCalculator({ onBack }: BmiCalculatorProps) {
  const [unit, setUnit] = useState<'metric' | 'us'>('metric');
  const [heightCm, setHeightCm] = useState<number | ''>(170);
  const [weightKg, setWeightKg] = useState<number | ''>(70);
  
  const [heightFt, setHeightFt] = useState<number | ''>(5);
  const [heightIn, setHeightIn] = useState<number | ''>(7);
  const [weightLbs, setWeightLbs] = useState<number | ''>(154);
  
  const [bmi, setBmi] = useState<number>(0);
  const [category, setCategory] = useState<string>('');
  const [categoryColor, setCategoryColor] = useState<string>('');
  const [gaugePercentage, setGaugePercentage] = useState<number>(0);
  
  const [isAccordionOpen, setIsAccordionOpen] = useState(false);

  useEffect(() => {
    calculateBmi();
  }, [unit, heightCm, weightKg, heightFt, heightIn, weightLbs]);

  const calculateBmi = () => {
    let h = 0;
    let w = 0;
    
    if (unit === 'metric') {
      h = Number(heightCm) / 100;
      w = Number(weightKg);
    } else {
      h = (Number(heightFt) * 12 + Number(heightIn)) * 0.0254;
      w = Number(weightLbs) * 0.453592;
    }
    
    if (h > 0 && w > 0) {
      const bmiValue = w / (h * h);
      setBmi(parseFloat(bmiValue.toFixed(1)));
      determineCategory(bmiValue);
    } else {
      setBmi(0);
      setCategory('');
      setGaugePercentage(0);
    }
  };

  const determineCategory = (value: number) => {
    // Gauge calculation (min 15, max 40 for visual representation)
    const min = 15;
    const max = 40;
    let percentage = ((value - min) / (max - min)) * 100;
    percentage = Math.max(0, Math.min(100, percentage));
    setGaugePercentage(percentage);

    if (value < 18.5) {
      setCategory('Underweight');
      setCategoryColor('text-cyan-500');
    } else if (value >= 18.5 && value < 25) {
      setCategory('Normal Weight');
      setCategoryColor('text-lime-500');
    } else if (value >= 25 && value < 30) {
      setCategory('Overweight');
      setCategoryColor('text-yellow-500');
    } else {
      setCategory('Obese');
      setCategoryColor('text-red-500');
    }
  };

  const reset = () => {
    if (unit === 'metric') {
      setHeightCm(170);
      setWeightKg(70);
    } else {
      setHeightFt(5);
      setHeightIn(7);
      setWeightLbs(154);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button 
        onClick={onBack}
        className="flex items-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 transition-colors mb-8 font-medium"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Tools
      </button>

      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
          BMI <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-500 to-cyan-500">Calculator</span>
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400">
          Check your Body Mass Index to understand your weight category.
        </p>
      </div>

      {/* Calculator Card */}
      <div className="relative group max-w-2xl mx-auto mb-12">
        <div className="absolute -inset-1 bg-gradient-to-r from-lime-400 to-cyan-400 rounded-3xl blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
        <div className="relative bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-6 sm:p-10 border border-slate-100 dark:border-slate-700">
          
          {/* Unit Toggle */}
          <div className="flex justify-center mb-8">
            <div className="bg-slate-100 dark:bg-slate-900 p-1 rounded-xl inline-flex">
              <button
                onClick={() => setUnit('metric')}
                className={`px-6 py-2.5 rounded-lg font-semibold text-sm transition-all ${
                  unit === 'metric' 
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm' 
                    : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                }`}
              >
                Metric (cm/kg)
              </button>
              <button
                onClick={() => setUnit('us')}
                className={`px-6 py-2.5 rounded-lg font-semibold text-sm transition-all ${
                  unit === 'us' 
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm' 
                    : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                }`}
              >
                US Units (ft/lbs)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Inputs */}
            <div className="space-y-6">
              {unit === 'metric' ? (
                <>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                      Height (cm)
                    </label>
                    <input
                      type="number"
                      value={heightCm}
                      onChange={(e) => setHeightCm(e.target.value ? Number(e.target.value) : '')}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-lime-400 focus:border-lime-400 transition-all text-lg font-medium"
                      placeholder="e.g. 170"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                      Weight (kg)
                    </label>
                    <input
                      type="number"
                      value={weightKg}
                      onChange={(e) => setWeightKg(e.target.value ? Number(e.target.value) : '')}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-lime-400 focus:border-lime-400 transition-all text-lg font-medium"
                      placeholder="e.g. 70"
                    />
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                      Height
                    </label>
                    <div className="flex gap-3">
                      <div className="relative flex-1">
                        <input
                          type="number"
                          value={heightFt}
                          onChange={(e) => setHeightFt(e.target.value ? Number(e.target.value) : '')}
                          className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-lime-400 focus:border-lime-400 transition-all text-lg font-medium pr-8"
                          placeholder="Feet"
                        />
                        <span className="absolute right-4 top-3.5 text-slate-400 font-medium">ft</span>
                      </div>
                      <div className="relative flex-1">
                        <input
                          type="number"
                          value={heightIn}
                          onChange={(e) => setHeightIn(e.target.value ? Number(e.target.value) : '')}
                          className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-lime-400 focus:border-lime-400 transition-all text-lg font-medium pr-8"
                          placeholder="Inches"
                        />
                        <span className="absolute right-4 top-3.5 text-slate-400 font-medium">in</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                      Weight (lbs)
                    </label>
                    <input
                      type="number"
                      value={weightLbs}
                      onChange={(e) => setWeightLbs(e.target.value ? Number(e.target.value) : '')}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-lime-400 focus:border-lime-400 transition-all text-lg font-medium"
                      placeholder="e.g. 150"
                    />
                  </div>
                </>
              )}

              <button
                onClick={reset}
                className="flex items-center justify-center w-full py-3 px-4 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl font-semibold hover:bg-slate-200 dark:hover:bg-slate-600 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Reset Values
              </button>
            </div>

            {/* Results */}
            <div className="flex flex-col justify-center items-center p-6 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-100 dark:border-slate-800">
              <div className="text-slate-500 dark:text-slate-400 font-medium mb-2">Your BMI Score</div>
              <div className="text-6xl font-extrabold tracking-tighter mb-2">
                {bmi > 0 ? bmi : '--'}
              </div>
              
              {bmi > 0 && (
                <div className={`text-xl font-bold ${categoryColor} mb-8`}>
                  {category}
                </div>
              )}

              {/* Gauge */}
              <div className="w-full max-w-xs mt-auto">
                <div className="flex justify-between text-xs font-medium text-slate-400 mb-2 px-1">
                  <span>15</span>
                  <span>18.5</span>
                  <span>25</span>
                  <span>30</span>
                  <span>40</span>
                </div>
                <div className="h-3 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden flex relative">
                  <div className="h-full bg-cyan-400" style={{ width: '14%' }}></div>
                  <div className="h-full bg-lime-400" style={{ width: '26%' }}></div>
                  <div className="h-full bg-yellow-400" style={{ width: '20%' }}></div>
                  <div className="h-full bg-red-400" style={{ width: '40%' }}></div>
                  
                  {bmi > 0 && (
                    <div 
                      className="absolute top-0 bottom-0 w-1 bg-slate-900 dark:bg-white shadow-sm transition-all duration-500 ease-out z-10"
                      style={{ left: `${gaugePercentage}%`, transform: 'translateX(-50%)' }}
                    >
                      <div className="absolute -top-1 -left-1 w-3 h-3 bg-slate-900 dark:bg-white rounded-full"></div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Health Info Accordion */}
      <div className="max-w-2xl mx-auto">
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
          <button 
            onClick={() => setIsAccordionOpen(!isAccordionOpen)}
            className="w-full px-6 py-4 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors"
          >
            <div className="flex items-center font-semibold text-lg">
              <Info className="w-5 h-5 mr-3 text-lime-500" />
              Understanding Your BMI Results
            </div>
            {isAccordionOpen ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
          </button>
          
          <div className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${isAccordionOpen ? 'max-h-96 py-6' : 'max-h-0'}`}>
            <div className="space-y-4 text-slate-600 dark:text-slate-300">
              <p>
                Body Mass Index (BMI) is a simple calculation using a person's height and weight. The formula is BMI = kg/m<sup>2</sup>.
              </p>
              <ul className="space-y-2 list-disc pl-5">
                <li><strong className="text-cyan-500">Underweight (Under 18.5):</strong> You may need to put on some weight. You are recommended to ask your doctor or a dietitian for advice.</li>
                <li><strong className="text-lime-500">Normal weight (18.5 - 24.9):</strong> You're at a healthy weight for your height. By maintaining a healthy weight, you lower your risk of developing serious health problems.</li>
                <li><strong className="text-yellow-500">Overweight (25 - 29.9):</strong> You're slightly overweight. You may be advised to lose some weight for health reasons.</li>
                <li><strong className="text-red-500">Obese (30 or greater):</strong> You're heavily overweight. Your health may be at risk if you do not lose weight.</li>
              </ul>
              <p className="text-sm text-slate-500 mt-4 italic">
                Note: BMI is a useful screening tool, but it does not diagnose body fatness or health. It may not be accurate for athletes, pregnant women, or the elderly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
