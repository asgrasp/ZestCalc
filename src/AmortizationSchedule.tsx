import { useState, useMemo } from 'react';
import { ArrowLeft, Calendar, DollarSign, Percent, TrendingDown, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface AmortizationScheduleProps {
  onBack: () => void;
}

export default function AmortizationSchedule({ onBack }: AmortizationScheduleProps) {
  // Inputs
  const [loanAmount, setLoanAmount] = useState<number>(300000);
  const [loanTerm, setLoanTerm] = useState<number>(30);
  const [termUnit, setTermUnit] = useState<'years' | 'months'>('years');
  const [interestRate, setInterestRate] = useState<number>(6.5);
  
  // Default start date to current month
  const [startDate, setStartDate] = useState<string>(() => {
    const today = new Date();
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;
  });
  
  const [extraPayment, setExtraPayment] = useState<number>(0);
  const [viewMode, setViewMode] = useState<'month' | 'year'>('month');

  // Calculations
  const results = useMemo(() => {
    const P = loanAmount || 0;
    const r = (interestRate || 0) / 100 / 12;
    const n = termUnit === 'years' ? (loanTerm || 0) * 12 : (loanTerm || 0);
    const extra = extraPayment || 0;

    let standardMonthlyPayment = 0;
    if (P > 0 && n > 0) {
      if (r === 0) {
        standardMonthlyPayment = P / n;
      } else {
        standardMonthlyPayment = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      }
    }

    // Calculate standard schedule (without extra payments) to find baseline
    let standardTotalInterest = 0;
    let standardMonths = 0;
    let tempBalance = P;
    
    if (P > 0 && n > 0) {
      for (let i = 1; i <= n; i++) {
        const interest = tempBalance * r;
        let principal = standardMonthlyPayment - interest;
        if (principal > tempBalance) principal = tempBalance;
        tempBalance -= principal;
        standardTotalInterest += interest;
        standardMonths++;
        if (tempBalance <= 0) break;
      }
    }

    // Calculate actual schedule (with extra payments)
    const monthlySchedule = [];
    const yearlySchedule = [];
    
    let balance = P;
    let cumulativeInterest = 0;
    let actualMonths = 0;
    let breakEvenMonth = -1;

    const [startYear, startMonth] = startDate.split('-').map(Number);
    let currentYear = startYear;
    let currentMonth = startMonth - 1; // 0-indexed for Date

    let yearPrincipal = 0;
    let yearInterest = 0;
    let yearPayment = 0;

    if (P > 0 && n > 0) {
      // Safety limit to prevent infinite loops if extra payment is negative or something weird
      const maxMonths = n * 2; 
      
      for (let i = 1; i <= maxMonths; i++) {
        if (balance <= 0) break;

        const dateObj = new Date(currentYear, currentMonth, 1);
        const monthName = dateObj.toLocaleString('default', { month: 'short' });
        const yearNum = dateObj.getFullYear();
        const dateStr = `${monthName} ${yearNum}`;

        let interest = balance * r;
        let requiredPayment = standardMonthlyPayment;
        
        // If it's the last payment, adjust it
        if (balance + interest < requiredPayment + extra) {
          requiredPayment = balance + interest - extra;
        }

        let principal = requiredPayment + extra - interest;
        
        // Ensure we don't overpay
        if (principal > balance) {
          principal = balance;
          requiredPayment = principal + interest - extra;
        }

        balance -= principal;
        cumulativeInterest += interest;
        actualMonths++;

        // Check for break-even (when principal portion > interest portion)
        if (breakEvenMonth === -1 && principal > interest) {
          breakEvenMonth = i;
        }

        const row = {
          month: i,
          date: dateStr,
          payment: requiredPayment + extra,
          principal,
          interest,
          totalInterest: cumulativeInterest,
          balance: Math.max(0, balance),
          isBreakEven: breakEvenMonth === i
        };

        monthlySchedule.push(row);

        // Accumulate for yearly schedule
        yearPrincipal += principal;
        yearInterest += interest;
        yearPayment += (requiredPayment + extra);

        // If it's December or the loan is paid off, push to yearly schedule
        if (currentMonth === 11 || balance <= 0) {
          yearlySchedule.push({
            year: yearNum,
            date: `${yearNum}`,
            payment: yearPayment,
            principal: yearPrincipal,
            interest: yearInterest,
            totalInterest: cumulativeInterest,
            balance: Math.max(0, balance),
            isBreakEven: false // Simplify for yearly view
          });
          yearPrincipal = 0;
          yearInterest = 0;
          yearPayment = 0;
        }

        currentMonth++;
        if (currentMonth > 11) {
          currentMonth = 0;
          currentYear++;
        }
      }
    }

    const actualTotalInterest = cumulativeInterest;
    const interestSaved = Math.max(0, standardTotalInterest - actualTotalInterest);
    const monthsSaved = Math.max(0, standardMonths - actualMonths);
    
    // Calculate payoff date
    const payoffDateObj = new Date(startYear, startMonth - 1 + actualMonths, 1);
    const payoffDateStr = `${payoffDateObj.toLocaleString('default', { month: 'long' })} ${payoffDateObj.getFullYear()}`;

    return {
      standardMonthlyPayment,
      actualTotalInterest,
      interestSaved,
      monthsSaved,
      payoffDateStr,
      monthlySchedule,
      yearlySchedule
    };
  }, [loanAmount, loanTerm, termUnit, interestRate, startDate, extraPayment]);

  const formatCurrency = (val: number) => 
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);

  const activeSchedule = viewMode === 'month' ? results.monthlySchedule : results.yearlySchedule;

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900/90 backdrop-blur-md border border-slate-700 p-4 rounded-xl shadow-xl">
          <p className="text-slate-300 mb-2 font-medium">{label}</p>
          <p className="text-lime-400 font-medium text-sm">
            Principal: {formatCurrency(payload[0].value)}
          </p>
          <p className="text-cyan-400 font-medium text-sm mt-1">
            Interest: {formatCurrency(payload[1].value)}
          </p>
        </div>
      );
    }
    return null;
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
          Amortization <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-500 to-cyan-500">Schedule</span>
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Visualize your path to becoming debt-free and see how extra payments save you money.
        </p>
      </div>

      {/* Top Section: Loan Parameters */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-6 sm:p-8 border border-slate-100 dark:border-slate-700 mb-8">
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
          <TrendingDown className="w-5 h-5 text-lime-500" />
          Loan Parameters
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {/* Loan Amount */}
          <div className="lg:col-span-1">
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Loan Amount
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <DollarSign className="h-4 w-4 text-slate-400" />
              </div>
              <input
                type="number"
                value={loanAmount || ''}
                onChange={(e) => setLoanAmount(Number(e.target.value))}
                className="w-full pl-9 pr-3 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-lime-400 focus:border-lime-400 transition-all font-medium"
              />
            </div>
          </div>

          {/* Loan Term */}
          <div className="lg:col-span-1">
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Loan Term
            </label>
            <div className="flex gap-2">
              <input
                type="number"
                value={loanTerm || ''}
                onChange={(e) => setLoanTerm(Number(e.target.value))}
                className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-lime-400 focus:border-lime-400 transition-all font-medium"
              />
              <select
                value={termUnit}
                onChange={(e) => setTermUnit(e.target.value as 'years' | 'months')}
                className="w-24 px-2 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-lime-400 focus:border-lime-400 transition-all font-medium appearance-none"
              >
                <option value="years">Yrs</option>
                <option value="months">Mos</option>
              </select>
            </div>
          </div>

          {/* Interest Rate */}
          <div className="lg:col-span-1">
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Interest Rate
            </label>
            <div className="relative">
              <input
                type="number"
                step="0.1"
                value={interestRate || ''}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-lime-400 focus:border-lime-400 transition-all font-medium pr-8"
              />
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <Percent className="h-4 w-4 text-slate-400" />
              </div>
            </div>
          </div>

          {/* Start Date */}
          <div className="lg:col-span-1">
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Start Date
            </label>
            <div className="relative">
              <input
                type="month"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-lime-400 focus:border-lime-400 transition-all font-medium"
              />
            </div>
          </div>

          {/* Extra Payment */}
          <div className="lg:col-span-1">
            <label className="block text-sm font-semibold text-lime-600 dark:text-lime-400 mb-2 flex items-center gap-1">
              Extra Monthly
              <div className="group relative">
                <AlertCircle className="w-3.5 h-3.5" />
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-slate-800 text-xs text-white rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                  Add extra money to your monthly payment to pay off the loan faster.
                </div>
              </div>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <DollarSign className="h-4 w-4 text-lime-500" />
              </div>
              <input
                type="number"
                value={extraPayment || ''}
                onChange={(e) => setExtraPayment(Number(e.target.value))}
                className="w-full pl-9 pr-3 py-2.5 bg-lime-50 dark:bg-lime-900/20 border border-lime-200 dark:border-lime-800 rounded-xl focus:ring-2 focus:ring-lime-400 focus:border-lime-400 transition-all font-medium text-lime-700 dark:text-lime-300 placeholder-lime-300 dark:placeholder-lime-700"
                placeholder="0"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Middle Section: Visual Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* Equity Dashboard */}
        <div className="lg:col-span-1 flex flex-col gap-4">
          <div className="bg-slate-900 text-white rounded-3xl shadow-xl p-6 relative overflow-hidden group flex-1 flex flex-col justify-center">
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-lime-500 rounded-full mix-blend-multiply filter blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-700"></div>
            
            <div className="relative z-10">
              <h3 className="text-slate-400 font-medium mb-1 text-sm uppercase tracking-wider">Debt-Free Date</h3>
              <div className="text-3xl font-extrabold tracking-tight mb-6 text-lime-400">
                {results.payoffDateStr}
              </div>

              <div className="space-y-4">
                <div>
                  <div className="text-slate-400 text-sm mb-1">Standard Monthly Payment</div>
                  <div className="text-xl font-bold">{formatCurrency(results.standardMonthlyPayment)}</div>
                </div>
                <div>
                  <div className="text-slate-400 text-sm mb-1">Total Interest Paid</div>
                  <div className="text-xl font-bold text-cyan-400">{formatCurrency(results.actualTotalInterest)}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Savings Badge (Only shows if extra payment > 0) */}
          {extraPayment > 0 && (
            <div className="bg-gradient-to-br from-lime-400 to-cyan-400 rounded-3xl shadow-xl p-1 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="bg-slate-900 rounded-[22px] p-5 h-full flex flex-col justify-center">
                <div className="flex items-center gap-2 text-lime-400 font-bold mb-2">
                  <CheckCircle2 className="w-5 h-5" />
                  Zesty Savings Unlocked!
                </div>
                <div className="text-white font-medium">
                  You save <span className="text-lime-400 font-bold text-lg">{formatCurrency(results.interestSaved)}</span> in interest and pay off your loan <span className="text-cyan-400 font-bold text-lg">{results.monthsSaved} months</span> earlier!
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-6 border border-slate-100 dark:border-slate-700 flex flex-col">
          <h3 className="text-lg font-bold mb-4">Principal vs. Interest Over Time</h3>
          <div className="flex-1 min-h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={results.yearlySchedule} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorPrincipal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#32FF7E" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#32FF7E" stopOpacity={0.2}/>
                  </linearGradient>
                  <linearGradient id="colorInterest" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.2}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} opacity={0.2} />
                <XAxis 
                  dataKey="date" 
                  stroke="#94a3b8" 
                  tick={{ fill: '#94a3b8', fontSize: 12 }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis 
                  stroke="#94a3b8" 
                  tick={{ fill: '#94a3b8', fontSize: 12 }}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(val) => `$${(val / 1000).toFixed(0)}k`}
                  width={60}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area 
                  type="monotone" 
                  dataKey="principal" 
                  stackId="1" 
                  stroke="#32FF7E" 
                  fill="url(#colorPrincipal)" 
                />
                <Area 
                  type="monotone" 
                  dataKey="interest" 
                  stackId="1" 
                  stroke="#06b6d4" 
                  fill="url(#colorInterest)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Section: Detailed Schedule */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-700 overflow-hidden flex flex-col">
        <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row justify-between items-center gap-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Clock className="w-5 h-5 text-cyan-500" />
            Detailed Schedule
          </h3>
          
          {/* Toggle View */}
          <div className="flex bg-slate-100 dark:bg-slate-900 p-1 rounded-xl">
            <button
              onClick={() => setViewMode('year')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                viewMode === 'year' 
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
              }`}
            >
              By Year
            </button>
            <button
              onClick={() => setViewMode('month')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                viewMode === 'month' 
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
              }`}
            >
              By Month
            </button>
          </div>
        </div>

        <div className="overflow-x-auto max-h-[600px] overflow-y-auto relative">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 bg-slate-50 dark:bg-slate-900 z-10 shadow-sm">
              <tr className="text-slate-500 dark:text-slate-400 text-sm">
                <th className="py-4 px-6 font-semibold">Date</th>
                <th className="py-4 px-6 font-semibold">Payment</th>
                <th className="py-4 px-6 font-semibold">Principal</th>
                <th className="py-4 px-6 font-semibold">Interest</th>
                <th className="py-4 px-6 font-semibold">Total Interest</th>
                <th className="py-4 px-6 font-semibold">Balance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
              {activeSchedule.map((row, idx) => (
                <tr 
                  key={idx} 
                  className={`
                    transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50
                    ${row.isBreakEven ? 'bg-cyan-50 dark:bg-cyan-900/10 border-l-4 border-l-cyan-400' : ''}
                  `}
                >
                  <td className="py-4 px-6 font-medium text-slate-900 dark:text-slate-100">
                    {row.date}
                    {row.isBreakEven && (
                      <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-cyan-100 text-cyan-800 dark:bg-cyan-900/30 dark:text-cyan-400">
                        Break-even
                      </span>
                    )}
                  </td>
                  <td className="py-4 px-6 text-slate-700 dark:text-slate-300">{formatCurrency(row.payment)}</td>
                  <td className="py-4 px-6 text-lime-600 dark:text-lime-400 font-medium">{formatCurrency(row.principal)}</td>
                  <td className="py-4 px-6 text-cyan-600 dark:text-cyan-400 font-medium">{formatCurrency(row.interest)}</td>
                  <td className="py-4 px-6 text-slate-500 dark:text-slate-400">{formatCurrency(row.totalInterest)}</td>
                  <td className="py-4 px-6 font-bold text-slate-900 dark:text-slate-100">{formatCurrency(row.balance)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
