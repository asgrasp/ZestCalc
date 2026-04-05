import { useState, useMemo } from 'react';
import { ArrowLeft, Target, DollarSign, TrendingUp, Clock, AlertTriangle, CheckCircle2, Info, Zap } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

interface RetirementCalculatorProps {
  onBack: () => void;
}

export default function RetirementCalculator({ onBack }: RetirementCalculatorProps) {
  // Planning Inputs
  const [currentAge, setCurrentAge] = useState<number>(30);
  const [retirementAge, setRetirementAge] = useState<number>(65);
  const [currentSavings, setCurrentSavings] = useState<number>(50000);
  const [monthlyContribution, setMonthlyContribution] = useState<number>(1000);
  const [annualIncomeReq, setAnnualIncomeReq] = useState<number>(60000);
  const [returnRate, setReturnRate] = useState<number>(7);
  const [inflationRate, setInflationRate] = useState<number>(2.5);
  const [lifeExpectancy, setLifeExpectancy] = useState<number>(90);

  // Logic for year-by-year projection
  const results = useMemo(() => {
    const data = [];
    let balance = currentSavings;
    const r = returnRate / 100;
    const inf = inflationRate / 100;
    
    let nestEggAtRetirement = 0;
    let shortfallAge = -1;
    let isSecure = true;

    for (let age = currentAge; age <= lifeExpectancy; age++) {
      const isRetired = age >= retirementAge;
      
      // Accumulation Phase
      if (!isRetired) {
        // Compound monthly for accuracy
        for (let m = 0; m < 12; m++) {
          balance = (balance + monthlyContribution) * (1 + r / 12);
        }
        if (age === retirementAge - 1) {
          nestEggAtRetirement = balance;
        }
      } 
      // Drawdown Phase
      else {
        // Adjust required income for inflation since start
        const yearsSinceStart = age - currentAge;
        const adjustedIncomeReq = annualIncomeReq * Math.pow(1 + inf, yearsSinceStart);
        
        // Withdraw at start of year, then grow remaining
        balance -= adjustedIncomeReq;
        if (balance < 0) {
          if (shortfallAge === -1) shortfallAge = age;
          balance = 0;
          isSecure = false;
        } else {
          balance *= (1 + r);
        }
      }

      data.push({
        age,
        balance: Math.round(balance),
        isRetired
      });
    }

    // Readiness Score (0 to 100)
    // Simple logic: if it lasts to life expectancy, it's 100. 
    // If it fails, score is based on how close it got.
    let score = 0;
    if (isSecure) {
      score = 100;
    } else {
      const yearsCovered = shortfallAge - retirementAge;
      const totalRetirementYears = lifeExpectancy - retirementAge;
      score = Math.max(0, Math.min(95, Math.round((yearsCovered / totalRetirementYears) * 100)));
    }

    return { data, nestEggAtRetirement, shortfallAge, isSecure, score };
  }, [currentAge, retirementAge, currentSavings, monthlyContribution, annualIncomeReq, returnRate, inflationRate, lifeExpectancy]);

  const formatCurrency = (val: number) => 
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-slate-900/90 backdrop-blur-md border border-slate-700 p-4 rounded-xl shadow-xl">
          <p className="text-slate-300 mb-1 font-medium">Age {label}</p>
          <p className={`${data.isRetired ? 'text-cyan-400' : 'text-lime-400'} font-bold text-lg`}>
            Balance: {formatCurrency(payload[0].value)}
          </p>
          <p className="text-slate-500 text-xs mt-1 uppercase tracking-wider font-bold">
            {data.isRetired ? 'Retirement Phase' : 'Accumulation Phase'}
          </p>
        </div>
      );
    }
    return null;
  };

  // Gauge Color Logic
  const getScoreColor = (score: number) => {
    if (score >= 90) return '#32FF7E'; // Lime
    if (score >= 70) return '#0FB9B1'; // Cyan
    if (score >= 40) return '#FACC15'; // Yellow
    return '#EF4444'; // Red
  };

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
          Retirement <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-500 to-cyan-500">Planner</span>
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Visualize your financial future and ensure your nest egg lasts as long as you do.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
        
        {/* Left Column: Planning Inputs */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-6 sm:p-8 border border-slate-100 dark:border-slate-700">
            <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
              <Target className="w-6 h-6 text-lime-500" />
              Your Strategy
            </h2>

            <div className="space-y-8">
              {/* Age Sliders */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Current Age</label>
                    <span className="text-lime-600 dark:text-lime-400 font-bold">{currentAge}</span>
                  </div>
                  <input 
                    type="range" min="18" max="80" value={currentAge} 
                    onChange={(e) => setCurrentAge(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-lime-500"
                  />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Retire at Age</label>
                    <span className="text-cyan-600 dark:text-cyan-400 font-bold">{retirementAge}</span>
                  </div>
                  <input 
                    type="range" min={currentAge + 1} max="90" value={retirementAge} 
                    onChange={(e) => setRetirementAge(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                  />
                </div>
              </div>

              {/* Financial Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Current Savings</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <DollarSign className="h-4 w-4 text-slate-400" />
                    </div>
                    <input
                      type="number" value={currentSavings || ''}
                      onChange={(e) => setCurrentSavings(Number(e.target.value))}
                      className="w-full pl-9 pr-3 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-lime-400 transition-all font-medium"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Monthly Contribution</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <DollarSign className="h-4 w-4 text-slate-400" />
                    </div>
                    <input
                      type="number" value={monthlyContribution || ''}
                      onChange={(e) => setMonthlyContribution(Number(e.target.value))}
                      className="w-full pl-9 pr-3 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-lime-400 transition-all font-medium"
                    />
                  </div>
                </div>
              </div>

              {/* Income Requirement */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Desired Annual Retirement Income (Today's $)</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <DollarSign className="h-4 w-4 text-slate-400" />
                  </div>
                  <input
                    type="number" value={annualIncomeReq || ''}
                    onChange={(e) => setAnnualIncomeReq(Number(e.target.value))}
                    className="w-full pl-9 pr-3 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-cyan-400 transition-all font-medium"
                  />
                </div>
              </div>

              {/* Rates & Expectancy */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Return (%)</label>
                  <input
                    type="number" step="0.1" value={returnRate || ''}
                    onChange={(e) => setReturnRate(Number(e.target.value))}
                    className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-lime-400 transition-all font-medium"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Inflation (%)</label>
                  <input
                    type="number" step="0.1" value={inflationRate || ''}
                    onChange={(e) => setInflationRate(Number(e.target.value))}
                    className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-lime-400 transition-all font-medium"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Life Exp.</label>
                  <input
                    type="number" value={lifeExpectancy || ''}
                    onChange={(e) => setLifeExpectancy(Number(e.target.value))}
                    className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-lime-400 transition-all font-medium"
                  />
                </div>
              </div>

              {/* Interactive Adjuster */}
              <div className="pt-4">
                <button 
                  onClick={() => setRetirementAge(prev => Math.min(90, prev + 2))}
                  className="w-full py-3 px-4 bg-slate-100 dark:bg-slate-700 hover:bg-lime-400 dark:hover:bg-lime-400 hover:text-slate-900 text-slate-700 dark:text-slate-200 rounded-xl font-bold transition-all flex items-center justify-center gap-2 group"
                >
                  <Clock className="w-5 h-5 group-hover:animate-spin-slow" />
                  What if I retire 2 years later?
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Visualization Dashboard */}
        <div className="lg:col-span-7 space-y-6 flex flex-col">
          
          {/* Top Stats Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Readiness Meter */}
            <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-6 border border-slate-100 dark:border-slate-700 flex flex-col items-center justify-center text-center">
              <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4">Retirement Health</h3>
              <div className="relative w-40 h-24 mb-2 overflow-hidden">
                <svg viewBox="0 0 100 50" className="w-full h-full">
                  <path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="#e2e8f0" strokeWidth="10" strokeLinecap="round" />
                  <path 
                    d="M 10 50 A 40 40 0 0 1 90 50" 
                    fill="none" 
                    stroke={getScoreColor(results.score)} 
                    strokeWidth="10" 
                    strokeLinecap="round"
                    strokeDasharray="125.6"
                    strokeDashoffset={125.6 * (1 - results.score / 100)}
                    className="transition-all duration-1000 ease-out"
                  />
                </svg>
                <div className="absolute bottom-0 left-0 right-0 text-2xl font-black text-slate-900 dark:text-white">
                  {results.score}%
                </div>
              </div>
              <div className={`text-sm font-bold px-3 py-1 rounded-full ${results.isSecure ? 'bg-lime-100 text-lime-700 dark:bg-lime-900/30 dark:text-lime-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}`}>
                {results.isSecure ? 'Securely Funded' : `Shortfall at Age ${results.shortfallAge}`}
              </div>
            </div>

            {/* Nest Egg Hero */}
            <div className="bg-slate-900 text-white rounded-3xl shadow-xl p-6 relative overflow-hidden group flex flex-col justify-center">
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-lime-500 rounded-full mix-blend-multiply filter blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-700"></div>
              <div className="relative z-10">
                <h3 className="text-slate-400 font-medium mb-1 text-xs uppercase tracking-wider">Projected Nest Egg</h3>
                <div className="text-3xl font-extrabold tracking-tight mb-2 text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-cyan-400">
                  {formatCurrency(results.nestEggAtRetirement)}
                </div>
                <p className="text-slate-500 text-xs leading-tight">
                  Total savings at age {retirementAge}
                </p>
              </div>
            </div>
          </div>

          {/* Drawdown Chart */}
          <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-6 border border-slate-100 dark:border-slate-700 flex-1 flex flex-col min-h-[400px]">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold">Wealth Drawdown Projection</h3>
              <div className="flex gap-4 text-xs font-bold">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-lime-400"></div>
                  <span className="text-slate-500">Growth</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-cyan-400"></div>
                  <span className="text-slate-500">Retirement</span>
                </div>
              </div>
            </div>
            
            <div className="flex-1 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={results.data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#32FF7E" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#32FF7E" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorRetirement" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0FB9B1" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#0FB9B1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} opacity={0.1} />
                  <XAxis 
                    dataKey="age" 
                    stroke="#94a3b8" 
                    tick={{ fill: '#94a3b8', fontSize: 12 }}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(val) => `Age ${val}`}
                  />
                  <YAxis 
                    stroke="#94a3b8" 
                    tick={{ fill: '#94a3b8', fontSize: 12 }}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(val) => `$${(val / 1000000).toFixed(1)}M`}
                    width={50}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <ReferenceLine x={retirementAge} stroke="#94a3b8" strokeDasharray="3 3" label={{ position: 'top', value: 'Retire', fill: '#94a3b8', fontSize: 10 }} />
                  
                  {/* Accumulation Area */}
                  <Area 
                    type="monotone" 
                    dataKey={(d) => d.age <= retirementAge ? d.balance : null} 
                    stroke="#32FF7E" 
                    strokeWidth={3}
                    fill="url(#colorBalance)" 
                    connectNulls={false}
                  />
                  
                  {/* Drawdown Area */}
                  <Area 
                    type="monotone" 
                    dataKey={(d) => d.age >= retirementAge ? d.balance : null} 
                    stroke="#0FB9B1" 
                    strokeWidth={3}
                    fill="url(#colorRetirement)" 
                    connectNulls={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Shortfall Alert */}
            {!results.isSecure && (
              <div className="mt-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl p-4 flex items-start gap-3 animate-pulse">
                <AlertTriangle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-red-700 dark:text-red-400 font-bold text-sm">Wealth Shortfall Detected</h4>
                  <p className="text-red-600 dark:text-red-500 text-xs">
                    Your savings are projected to run out at age <strong className="text-red-700 dark:text-red-400">{results.shortfallAge}</strong>. Consider increasing contributions or delaying retirement.
                  </p>
                </div>
              </div>
            )}

            {/* Success Message */}
            {results.isSecure && (
              <div className="mt-6 bg-lime-50 dark:bg-lime-900/20 border border-lime-200 dark:border-lime-800 rounded-2xl p-4 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-lime-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-lime-700 dark:text-lime-400 font-bold text-sm">Retirement Plan Secure</h4>
                  <p className="text-lime-600 dark:text-lime-500 text-xs">
                    Great job! Your nest egg is projected to last until age {lifeExpectancy} and beyond.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
