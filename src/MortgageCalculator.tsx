import { useState, useMemo } from 'react';
import { ArrowLeft, ChevronDown, ChevronUp, DollarSign, Percent, Calendar, Home } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface MortgageCalculatorProps {
  onBack: () => void;
}

export default function MortgageCalculator({ onBack }: MortgageCalculatorProps) {
  // Basic Inputs
  const [homePrice, setHomePrice] = useState<number>(400000);
  const [downPayment, setDownPayment] = useState<number>(80000);
  const [loanTerm, setLoanTerm] = useState<number>(30);
  const [interestRate, setInterestRate] = useState<number>(6.5);

  // Advanced Inputs
  const [showAdvanced, setShowAdvanced] = useState<boolean>(false);
  const [propertyTax, setPropertyTax] = useState<number>(4800); // Yearly
  const [homeInsurance, setHomeInsurance] = useState<number>(150); // Monthly
  const [hoaFees, setHoaFees] = useState<number>(0); // Monthly

  // UI State
  const [showAmortization, setShowAmortization] = useState<boolean>(false);

  // Handlers for syncing Down Payment $ and %
  const handleHomePriceChange = (val: number) => {
    setHomePrice(val);
    // Maintain the same down payment percentage
    const currentPercent = homePrice > 0 ? downPayment / homePrice : 0.2;
    setDownPayment(val * currentPercent);
  };

  const downPaymentPercent = homePrice > 0 ? (downPayment / homePrice) * 100 : 0;

  const handleDownPaymentPercentChange = (val: number) => {
    setDownPayment(homePrice * (val / 100));
  };

  // Calculations
  const {
    principal,
    monthlyPrincipalAndInterest,
    monthlyPropertyTax,
    totalMonthlyPayment,
    totalInterestPaid,
    totalCostOfLoan,
    amortizationSchedule,
    chartData
  } = useMemo(() => {
    const p = Math.max(0, homePrice - downPayment);
    const r = interestRate / 100 / 12;
    const n = loanTerm * 12;

    let m = 0;
    if (r === 0) {
      m = p / n;
    } else if (p > 0 && n > 0) {
      m = p * ((r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1));
    }

    const mTax = propertyTax / 12;
    const mIns = homeInsurance;
    const mHoa = hoaFees;
    const totalMonthly = m + mTax + mIns + mHoa;

    // Amortization Schedule
    let balance = p;
    let totalInt = 0;
    const schedule = [];

    if (p > 0 && n > 0) {
      for (let month = 1; month <= n; month++) {
        const interestForMonth = balance * r;
        let principalForMonth = m - interestForMonth;

        if (month === n) {
          principalForMonth = balance; // Adjust last payment
        }

        balance -= principalForMonth;
        totalInt += interestForMonth;

        schedule.push({
          month,
          payment: m,
          principal: principalForMonth,
          interest: interestForMonth,
          totalInterest: totalInt,
          balance: Math.max(0, balance)
        });
      }
    }

    const totalCost = p + totalInt;

    // Chart Data
    const data = [
      { name: 'Principal & Interest', value: m, color: '#84cc16' }, // Zesty Lime
      { name: 'Property Tax', value: mTax, color: '#06b6d4' },      // Zesty Cyan
      { name: 'Home Insurance', value: mIns, color: '#3b82f6' },    // Blue
    ];
    if (mHoa > 0) {
      data.push({ name: 'HOA Fees', value: mHoa, color: '#a855f7' }); // Purple
    }

    return {
      principal: p,
      monthlyPrincipalAndInterest: m,
      monthlyPropertyTax: mTax,
      totalMonthlyPayment: totalMonthly,
      totalInterestPaid: totalInt,
      totalCostOfLoan: totalCost,
      amortizationSchedule: schedule,
      chartData: data.filter(d => d.value > 0)
    };
  }, [homePrice, downPayment, loanTerm, interestRate, propertyTax, homeInsurance, hoaFees]);

  const formatCurrency = (val: number) => 
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);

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
          Mortgage <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-500 to-cyan-500">Calculator</span>
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Estimate your monthly mortgage payments, including taxes, insurance, and HOA fees.
        </p>
      </div>

      {/* Two-Column Dashboard Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
        
        {/* Left Column: Inputs */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-6 sm:p-8 border border-slate-100 dark:border-slate-700">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Home className="w-6 h-6 text-lime-500" />
              Loan Details
            </h2>

            <div className="space-y-5">
              {/* Home Price */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Home Price
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <DollarSign className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    type="number"
                    value={homePrice || ''}
                    onChange={(e) => handleHomePriceChange(Number(e.target.value))}
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-lime-400 focus:border-lime-400 transition-all text-lg font-medium"
                  />
                </div>
              </div>

              {/* Down Payment */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Down Payment
                </label>
                <div className="flex gap-3">
                  <div className="relative flex-[2]">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <DollarSign className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                      type="number"
                      value={downPayment || ''}
                      onChange={(e) => setDownPayment(Number(e.target.value))}
                      className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-lime-400 focus:border-lime-400 transition-all text-lg font-medium"
                    />
                  </div>
                  <div className="relative flex-1">
                    <input
                      type="number"
                      value={downPaymentPercent.toFixed(1)}
                      onChange={(e) => handleDownPaymentPercentChange(Number(e.target.value))}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-lime-400 focus:border-lime-400 transition-all text-lg font-medium pr-8"
                    />
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                      <Percent className="h-4 w-4 text-slate-400" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Loan Term & Interest Rate */}
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    Loan Term
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Calendar className="h-5 w-5 text-slate-400" />
                    </div>
                    <select
                      value={loanTerm}
                      onChange={(e) => setLoanTerm(Number(e.target.value))}
                      className="w-full pl-10 pr-8 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-lime-400 focus:border-lime-400 transition-all text-lg font-medium appearance-none"
                    >
                      <option value={30}>30 Years</option>
                      <option value={20}>20 Years</option>
                      <option value={15}>15 Years</option>
                      <option value={10}>10 Years</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                      <ChevronDown className="h-5 w-5 text-slate-400" />
                    </div>
                  </div>
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    Interest Rate
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      step="0.1"
                      value={interestRate || ''}
                      onChange={(e) => setInterestRate(Number(e.target.value))}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-lime-400 focus:border-lime-400 transition-all text-lg font-medium pr-8"
                    />
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                      <Percent className="h-4 w-4 text-slate-400" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Advanced Options Accordion */}
            <div className="mt-8 border-t border-slate-200 dark:border-slate-700 pt-6">
              <button 
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="flex items-center justify-between w-full text-left font-semibold text-slate-700 dark:text-slate-300 hover:text-lime-600 dark:hover:text-lime-400 transition-colors"
              >
                <span>Advanced Options (Taxes, Insurance, HOA)</span>
                {showAdvanced ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
              </button>
              
              <div className={`space-y-5 overflow-hidden transition-all duration-300 ease-in-out ${showAdvanced ? 'max-h-96 mt-6' : 'max-h-0'}`}>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    Property Tax (per year)
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <DollarSign className="h-4 w-4 text-slate-400" />
                    </div>
                    <input
                      type="number"
                      value={propertyTax || ''}
                      onChange={(e) => setPropertyTax(Number(e.target.value))}
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-lime-400 focus:border-lime-400 transition-all font-medium"
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                      Home Insurance (per month)
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <DollarSign className="h-4 w-4 text-slate-400" />
                      </div>
                      <input
                        type="number"
                        value={homeInsurance || ''}
                        onChange={(e) => setHomeInsurance(Number(e.target.value))}
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-lime-400 focus:border-lime-400 transition-all font-medium"
                      />
                    </div>
                  </div>
                  <div className="flex-1">
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                      HOA Fees (per month)
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <DollarSign className="h-4 w-4 text-slate-400" />
                      </div>
                      <input
                        type="number"
                        value={hoaFees || ''}
                        onChange={(e) => setHoaFees(Number(e.target.value))}
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-lime-400 focus:border-lime-400 transition-all font-medium"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Visual Results */}
        <div className="lg:col-span-7">
          <div className="bg-slate-900 text-white rounded-3xl shadow-2xl p-8 sm:p-10 h-full relative overflow-hidden group">
            {/* Background Glow */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-lime-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-700"></div>
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-700"></div>
            
            <div className="relative z-10">
              <h3 className="text-slate-400 font-medium mb-2 text-lg">Estimated Monthly Payment</h3>
              <div className="text-5xl sm:text-6xl font-extrabold tracking-tighter mb-8 text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-300">
                {formatCurrency(totalMonthlyPayment)}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-center mb-10">
                {/* Donut Chart */}
                <div className="h-48 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={2}
                        dataKey="value"
                        stroke="none"
                      >
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip 
                        formatter={(value: number) => formatCurrency(value)}
                        contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px', color: '#fff' }}
                        itemStyle={{ color: '#fff' }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                {/* Breakdown Legend */}
                <div className="space-y-4">
                  {chartData.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                        <span className="text-slate-300 text-sm">{item.name}</span>
                      </div>
                      <span className="font-semibold">{formatCurrency(item.value)}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Summary Stats */}
              <div className="grid grid-cols-2 gap-4 pt-8 border-t border-slate-800">
                <div>
                  <div className="text-slate-400 text-sm mb-1">Principal Amount</div>
                  <div className="text-xl font-bold">{formatCurrency(principal)}</div>
                </div>
                <div>
                  <div className="text-slate-400 text-sm mb-1">Total Interest Paid</div>
                  <div className="text-xl font-bold">{formatCurrency(totalInterestPaid)}</div>
                </div>
                <div className="col-span-2 mt-2">
                  <div className="text-slate-400 text-sm mb-1">Total Cost of Loan (Principal + Interest)</div>
                  <div className="text-2xl font-bold text-lime-400">{formatCurrency(totalCostOfLoan)}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Amortization Schedule Toggle */}
      <div className="text-center mb-8">
        <button
          onClick={() => setShowAmortization(!showAmortization)}
          className="inline-flex items-center justify-center py-3 px-8 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-full font-semibold hover:border-lime-400 dark:hover:border-lime-400 hover:text-lime-600 dark:hover:text-lime-400 hover:shadow-lg hover:-translate-y-0.5 transition-all"
        >
          {showAmortization ? 'Hide Amortization Schedule' : 'Show Amortization Schedule'}
        </button>
      </div>

      {/* Amortization Table */}
      {showAmortization && (
        <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-700 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="overflow-x-auto max-h-[600px] overflow-y-auto custom-scrollbar">
            <table className="w-full text-left border-collapse">
              <thead className="sticky top-0 bg-slate-50 dark:bg-slate-900/90 backdrop-blur-sm shadow-sm z-10">
                <tr>
                  <th className="py-4 px-6 font-semibold text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-700">Month</th>
                  <th className="py-4 px-6 font-semibold text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-700">Payment</th>
                  <th className="py-4 px-6 font-semibold text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-700">Principal</th>
                  <th className="py-4 px-6 font-semibold text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-700">Interest</th>
                  <th className="py-4 px-6 font-semibold text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-700">Total Interest</th>
                  <th className="py-4 px-6 font-semibold text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-700">Remaining Balance</th>
                </tr>
              </thead>
              <tbody>
                {amortizationSchedule.map((row) => (
                  <tr key={row.month} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors border-b border-slate-100 dark:border-slate-800/50 last:border-0">
                    <td className="py-3 px-6 text-slate-900 dark:text-slate-100 font-medium">{row.month}</td>
                    <td className="py-3 px-6 text-slate-600 dark:text-slate-400">{formatCurrency(row.payment)}</td>
                    <td className="py-3 px-6 text-lime-600 dark:text-lime-400 font-medium">{formatCurrency(row.principal)}</td>
                    <td className="py-3 px-6 text-cyan-600 dark:text-cyan-400 font-medium">{formatCurrency(row.interest)}</td>
                    <td className="py-3 px-6 text-slate-500 dark:text-slate-500">{formatCurrency(row.totalInterest)}</td>
                    <td className="py-3 px-6 text-slate-900 dark:text-slate-100 font-semibold">{formatCurrency(row.balance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
