import { useState, useMemo } from 'react';
import { ArrowLeft, TrendingUp, DollarSign, Calendar, Percent, Lightbulb } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface InvestmentCalculatorProps {
  onBack: () => void;
}

export default function InvestmentCalculator({ onBack }: InvestmentCalculatorProps) {
  const [startingAmount, setStartingAmount] = useState<number>(10000);
  const [contribution, setContribution] = useState<number>(500);
  const [contributionFreq, setContributionFreq] = useState<string>('monthly');
  const [rateOfReturn, setRateOfReturn] = useState<number>(7);
  const [years, setYears] = useState<number>(10);
  const [compoundFreq, setCompoundFreq] = useState<string>('annually');

  const results = useMemo(() => {
    const P = startingAmount || 0;
    const PMT = contribution || 0;
    const r = (rateOfReturn || 0) / 100;
    const t = years || 0;

    const cMap = { weekly: 52, monthly: 12, annually: 1 };
    const nMap = { daily: 365, monthly: 12, annually: 1 };

    const c = cMap[contributionFreq as keyof typeof cMap];
    const n = nMap[compoundFreq as keyof typeof nMap];

    const data = [];
    let finalBalance = 0;
    let totalContributions = P;
    let totalInterest = 0;

    for (let Y = 0; Y <= t; Y++) {
      const FV_principal = P * Math.pow(1 + r / n, n * Y);
      const r_c = Math.pow(1 + r / n, n / c) - 1;
      const N_c = c * Y;

      let FV_contributions = 0;
      if (r_c === 0) {
        FV_contributions = PMT * N_c;
      } else {
        FV_contributions = PMT * ((Math.pow(1 + r_c, N_c) - 1) / r_c);
      }

      const balance = FV_principal + FV_contributions;
      const currentContributions = P + PMT * N_c;
      const currentInterest = balance - currentContributions;

      data.push({
        year: Y,
        balance: Math.round(balance),
        contributions: Math.round(currentContributions),
        interest: Math.round(currentInterest),
      });

      if (Y === t) {
        finalBalance = balance;
        totalContributions = currentContributions;
        totalInterest = currentInterest;
      }
    }

    // What if $100 more per month
    const r_c_extra = Math.pow(1 + r / n, n / 12) - 1;
    let extraBalance = 0;
    if (r_c_extra === 0) {
      extraBalance = 100 * (12 * t);
    } else {
      extraBalance = 100 * ((Math.pow(1 + r_c_extra, 12 * t) - 1) / r_c_extra);
    }

    return { data, finalBalance, totalContributions, totalInterest, extraBalance };
  }, [startingAmount, contribution, contributionFreq, rateOfReturn, years, compoundFreq]);

  const formatCurrency = (val: number) => 
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900/90 backdrop-blur-md border border-slate-700 p-4 rounded-xl shadow-xl">
          <p className="text-slate-300 mb-2 font-medium">Year {label}</p>
          <p className="text-lime-400 font-bold text-lg">
            Balance: {formatCurrency(payload[0].value)}
          </p>
          <p className="text-cyan-400 font-medium text-sm mt-1">
            Contributions: {formatCurrency(payload[0].payload.contributions)}
          </p>
          <p className="text-emerald-400 font-medium text-sm">
            Interest: {formatCurrency(payload[0].payload.interest)}
          </p>
        </div>
      );
    }
    return null;
  };

  const contributionPercent = results.finalBalance > 0 ? (results.totalContributions / results.finalBalance) * 100 : 0;
  const interestPercent = results.finalBalance > 0 ? (results.totalInterest / results.finalBalance) * 100 : 0;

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
          Investment <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-500 to-cyan-500">Calculator</span>
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Project your wealth growth over time with compound interest.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
        {/* Left Column: Inputs */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-6 sm:p-8 border border-slate-100 dark:border-slate-700">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-lime-500" />
              The Seed
            </h2>

            <div className="space-y-6">
              {/* Starting Amount */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Starting Amount
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <DollarSign className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    type="number"
                    value={startingAmount || ''}
                    onChange={(e) => setStartingAmount(Number(e.target.value))}
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-lime-400 focus:border-lime-400 transition-all text-lg font-medium"
                  />
                </div>
              </div>

              {/* Additional Contribution & Frequency */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    Contribution
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <DollarSign className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                      type="number"
                      value={contribution || ''}
                      onChange={(e) => setContribution(Number(e.target.value))}
                      className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-lime-400 focus:border-lime-400 transition-all text-lg font-medium"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    Frequency
                  </label>
                  <select
                    value={contributionFreq}
                    onChange={(e) => setContributionFreq(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-lime-400 focus:border-lime-400 transition-all text-lg font-medium appearance-none"
                  >
                    <option value="weekly">Weekly</option>
                    <option value="monthly">Monthly</option>
                    <option value="annually">Annually</option>
                  </select>
                </div>
              </div>

              {/* Rate of Return */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
                    Rate of Return
                  </label>
                  <div className="relative w-24">
                    <input
                      type="number"
                      step="0.1"
                      value={rateOfReturn || ''}
                      onChange={(e) => setRateOfReturn(Number(e.target.value))}
                      className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-lime-400 focus:border-lime-400 transition-all text-right font-medium pr-7"
                    />
                    <div className="absolute inset-y-0 right-0 pr-2 flex items-center pointer-events-none">
                      <Percent className="h-3 w-3 text-slate-400" />
                    </div>
                  </div>
                </div>
                <input
                  type="range"
                  min="0"
                  max="30"
                  step="0.1"
                  value={rateOfReturn}
                  onChange={(e) => setRateOfReturn(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-lime-500"
                />
              </div>

              {/* Investment Length & Compound Frequency */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    Years to Grow
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Calendar className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                      type="number"
                      value={years || ''}
                      onChange={(e) => setYears(Number(e.target.value))}
                      className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-lime-400 focus:border-lime-400 transition-all text-lg font-medium"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    Compound
                  </label>
                  <select
                    value={compoundFreq}
                    onChange={(e) => setCompoundFreq(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-lime-400 focus:border-lime-400 transition-all text-lg font-medium appearance-none"
                  >
                    <option value="daily">Daily</option>
                    <option value="monthly">Monthly</option>
                    <option value="annually">Annually</option>
                  </select>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Right Column: Results Dashboard */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="bg-slate-900/90 dark:bg-slate-800/80 backdrop-blur-2xl border border-slate-700/50 text-white rounded-3xl shadow-2xl p-8 relative overflow-hidden group flex-1 flex flex-col">
            {/* Background Glow */}
            <div className="absolute -top-32 -right-32 w-96 h-96 bg-lime-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 group-hover:opacity-30 transition-opacity duration-700"></div>
            <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 group-hover:opacity-30 transition-opacity duration-700"></div>
            
            <div className="relative z-10 flex-1 flex flex-col">
              <h3 className="text-slate-400 font-medium mb-2 text-lg uppercase tracking-wider">Future Balance</h3>
              <div className="text-5xl sm:text-6xl font-extrabold tracking-tighter mb-8 text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-cyan-400 drop-shadow-[0_0_15px_rgba(50,255,126,0.3)]">
                {formatCurrency(results.finalBalance)}
              </div>

              {/* Progress Bar */}
              <div className="mb-8">
                <div className="flex justify-between text-sm font-medium mb-2">
                  <span className="text-cyan-400">Contributions ({contributionPercent.toFixed(1)}%)</span>
                  <span className="text-lime-400">Total Interest ({interestPercent.toFixed(1)}%)</span>
                </div>
                <div className="h-3 w-full bg-slate-800 rounded-full overflow-hidden flex">
                  <div className="h-full bg-cyan-500 transition-all duration-500" style={{ width: `${contributionPercent}%` }}></div>
                  <div className="h-full bg-lime-500 transition-all duration-500" style={{ width: `${interestPercent}%` }}></div>
                </div>
                <div className="flex justify-between text-xs text-slate-400 mt-2">
                  <span>{formatCurrency(results.totalContributions)}</span>
                  <span>{formatCurrency(results.totalInterest)}</span>
                </div>
              </div>

              {/* Chart */}
              <div className="flex-1 min-h-[250px] w-full mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={results.data} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#32FF7E" stopOpacity={0.5}/>
                        <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                    <XAxis 
                      dataKey="year" 
                      stroke="#94a3b8" 
                      tick={{ fill: '#94a3b8' }}
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(val) => `Yr ${val}`}
                    />
                    <YAxis 
                      stroke="#94a3b8" 
                      tick={{ fill: '#94a3b8' }}
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(val) => `$${(val / 1000).toFixed(0)}k`}
                      width={60}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Area 
                      type="monotone" 
                      dataKey="balance" 
                      stroke="#32FF7E" 
                      strokeWidth={3}
                      fillOpacity={1} 
                      fill="url(#colorBalance)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* What If Section */}
              <div className="mt-6 bg-lime-400/10 border border-lime-400/20 rounded-2xl p-5 flex items-start gap-4">
                <div className="bg-lime-400/20 p-2 rounded-xl shrink-0">
                  <Lightbulb className="w-6 h-6 text-lime-400" />
                </div>
                <div>
                  <h4 className="text-lime-400 font-bold mb-1">What if you invested $100 more per month?</h4>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    By adding just $100 extra per month, your final balance would increase by <strong className="text-white">{formatCurrency(results.extraBalance)}</strong> to a total of <strong className="text-white">{formatCurrency(results.finalBalance + results.extraBalance)}</strong>!
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
