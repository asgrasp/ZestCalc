import { useState, useMemo } from 'react';
import { ArrowLeft, Car, DollarSign, Percent, Calendar, Settings, Calculator } from 'lucide-react';

interface AutoLoanCalculatorProps {
  onBack: () => void;
}

export default function AutoLoanCalculator({ onBack }: AutoLoanCalculatorProps) {
  // Inputs
  const [autoPrice, setAutoPrice] = useState<number>(35000);
  const [downPayment, setDownPayment] = useState<number>(5000);
  const [tradeInValue, setTradeInValue] = useState<number>(0);
  const [amountOwedOnTradeIn, setAmountOwedOnTradeIn] = useState<number>(0);
  const [loanTerm, setLoanTerm] = useState<number>(60);
  const [interestRate, setInterestRate] = useState<number>(5.5);
  const [salesTax, setSalesTax] = useState<number>(7.0);
  const [fees, setFees] = useState<number>(500);

  // Handlers for syncing Down Payment $ and %
  const handleAutoPriceChange = (val: number) => {
    setAutoPrice(val);
    const currentPercent = autoPrice > 0 ? downPayment / autoPrice : 0;
    setDownPayment(val * currentPercent);
  };

  const downPaymentPercent = autoPrice > 0 ? (downPayment / autoPrice) * 100 : 0;

  const handleDownPaymentPercentChange = (val: number) => {
    setDownPayment(autoPrice * (val / 100));
  };

  // Calculations
  const results = useMemo(() => {
    // In most states, sales tax is calculated on the difference between price and trade-in
    const taxableAmount = Math.max(0, autoPrice - tradeInValue);
    const taxAmount = taxableAmount * (salesTax / 100);
    
    // Principal = Price - Down Payment - Trade In + Owed on Trade In + Tax + Fees
    const principal = Math.max(0, autoPrice - downPayment - tradeInValue + amountOwedOnTradeIn + taxAmount + fees);
    
    const r = interestRate / 100 / 12;
    const n = loanTerm;
    
    let monthlyPayment = 0;
    if (principal > 0 && n > 0) {
      if (r === 0) {
        monthlyPayment = principal / n;
      } else {
        monthlyPayment = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      }
    }

    const totalInterest = Math.max(0, (monthlyPayment * n) - principal);
    const totalCost = autoPrice + totalInterest + taxAmount + fees;

    // Compare Terms Table Data
    const termsToCompare = [24, 36, 48, 60, 72, 84];
    const comparisonData = termsToCompare.map(term => {
      let pmt = 0;
      if (principal > 0) {
        if (r === 0) pmt = principal / term;
        else pmt = (principal * r * Math.pow(1 + r, term)) / (Math.pow(1 + r, term) - 1);
      }
      return {
        term,
        payment: pmt,
        totalInterest: Math.max(0, (pmt * term) - principal)
      };
    });

    return {
      principal,
      monthlyPayment,
      totalInterest,
      totalCost,
      taxAmount,
      comparisonData
    };
  }, [autoPrice, downPayment, tradeInValue, amountOwedOnTradeIn, loanTerm, interestRate, salesTax, fees]);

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
          Auto Loan <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-500 to-cyan-500">Calculator</span>
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Estimate your monthly car payments, including trade-ins, taxes, and fees.
        </p>
      </div>

      {/* Split-Card Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
        
        {/* Left Column: Inputs */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-6 sm:p-8 border border-slate-100 dark:border-slate-700">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Car className="w-6 h-6 text-cyan-500" />
              Vehicle Details
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {/* Auto Price */}
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Auto Price
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <DollarSign className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    type="number"
                    value={autoPrice || ''}
                    onChange={(e) => handleAutoPriceChange(Number(e.target.value))}
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition-all text-lg font-medium"
                  />
                </div>
              </div>

              {/* Down Payment */}
              <div className="md:col-span-2">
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
                      className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition-all text-lg font-medium"
                    />
                  </div>
                  <div className="relative flex-1">
                    <input
                      type="number"
                      value={downPaymentPercent.toFixed(1)}
                      onChange={(e) => handleDownPaymentPercentChange(Number(e.target.value))}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition-all text-lg font-medium pr-8"
                    />
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                      <Percent className="h-4 w-4 text-slate-400" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Trade-in Value */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Trade-in Value
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <DollarSign className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    type="number"
                    value={tradeInValue || ''}
                    onChange={(e) => setTradeInValue(Number(e.target.value))}
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition-all text-lg font-medium"
                  />
                </div>
              </div>

              {/* Amount Owed on Trade-in */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Amount Owed on Trade
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <DollarSign className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    type="number"
                    value={amountOwedOnTradeIn || ''}
                    onChange={(e) => setAmountOwedOnTradeIn(Number(e.target.value))}
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition-all text-lg font-medium"
                  />
                </div>
              </div>
            </div>

            <div className="border-t border-slate-200 dark:border-slate-700 pt-6 mb-6">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Settings className="w-5 h-5 text-slate-400" />
                Loan Settings
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Loan Term */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    Loan Term
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Calendar className="h-5 w-5 text-slate-400" />
                    </div>
                    <select
                      value={loanTerm}
                      onChange={(e) => setLoanTerm(Number(e.target.value))}
                      className="w-full pl-11 pr-8 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition-all text-lg font-medium appearance-none"
                    >
                      <option value={24}>24 Months</option>
                      <option value={36}>36 Months</option>
                      <option value={48}>48 Months</option>
                      <option value={60}>60 Months</option>
                      <option value={72}>72 Months</option>
                      <option value={84}>84 Months</option>
                    </select>
                  </div>
                </div>

                {/* Interest Rate */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    Interest Rate
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      step="0.1"
                      value={interestRate || ''}
                      onChange={(e) => setInterestRate(Number(e.target.value))}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition-all text-lg font-medium pr-8"
                    />
                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                      <Percent className="h-4 w-4 text-slate-400" />
                    </div>
                  </div>
                </div>

                {/* Sales Tax */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    Sales Tax
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      step="0.1"
                      value={salesTax || ''}
                      onChange={(e) => setSalesTax(Number(e.target.value))}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition-all text-lg font-medium pr-8"
                    />
                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                      <Percent className="h-4 w-4 text-slate-400" />
                    </div>
                  </div>
                </div>

                {/* Fees */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    Title & Reg Fees
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <DollarSign className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                      type="number"
                      value={fees || ''}
                      onChange={(e) => setFees(Number(e.target.value))}
                      className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition-all text-lg font-medium"
                    />
                  </div>
                </div>
              </div>
            </div>

            <button
              className="w-full py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-bold text-lg transition-all duration-200 active:translate-y-0.5 hover:shadow-lg flex items-center justify-center gap-2"
            >
              <Calculator className="w-5 h-5" />
              Calculate Loan
            </button>
          </div>
        </div>

        {/* Right Column: Results Dashboard */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="bg-slate-900 text-white rounded-3xl shadow-2xl p-8 sm:p-10 relative overflow-hidden group flex-1">
            {/* Background Glow */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-lime-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-700"></div>
            
            <div className="relative z-10 h-full flex flex-col">
              <h3 className="text-slate-400 font-medium mb-2 text-lg uppercase tracking-wider">Monthly Payment</h3>
              <div className="text-6xl sm:text-7xl font-extrabold tracking-tighter mb-8 text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-cyan-400 drop-shadow-[0_0_15px_rgba(50,255,126,0.3)]">
                {formatCurrency(results.monthlyPayment)}
              </div>

              <div className="space-y-6 mt-auto">
                <div className="flex justify-between items-end border-b border-slate-800 pb-4">
                  <div className="text-slate-400">Total Loan Amount</div>
                  <div className="text-2xl font-bold">{formatCurrency(results.principal)}</div>
                </div>
                <div className="flex justify-between items-end border-b border-slate-800 pb-4">
                  <div className="text-slate-400">Total Interest Paid</div>
                  <div className="text-2xl font-bold text-cyan-400">{formatCurrency(results.totalInterest)}</div>
                </div>
                <div className="flex justify-between items-end pt-2">
                  <div className="text-slate-300 font-medium">Total Cost (Bottom Line)</div>
                  <div className="text-3xl font-bold text-lime-400">{formatCurrency(results.totalCost)}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Compare Terms Table */}
          <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-6 sm:p-8 border border-slate-100 dark:border-slate-700">
            <h3 className="text-xl font-bold mb-4">Compare Terms</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-slate-500 dark:text-slate-400 text-sm border-b border-slate-200 dark:border-slate-700">
                    <th className="pb-3 font-medium">Term</th>
                    <th className="pb-3 font-medium">Monthly</th>
                    <th className="pb-3 font-medium">Total Interest</th>
                  </tr>
                </thead>
                <tbody>
                  {results.comparisonData.map((data) => (
                    <tr 
                      key={data.term} 
                      className={`border-b border-slate-100 dark:border-slate-700/50 last:border-0 ${data.term === loanTerm ? 'bg-lime-50 dark:bg-lime-900/20' : ''}`}
                    >
                      <td className={`py-3 font-medium ${data.term === loanTerm ? 'text-lime-600 dark:text-lime-400' : 'text-slate-900 dark:text-slate-100'}`}>
                        {data.term} mo.
                      </td>
                      <td className={`py-3 font-bold ${data.term === loanTerm ? 'text-lime-600 dark:text-lime-400' : 'text-slate-900 dark:text-slate-100'}`}>
                        {formatCurrency(data.payment)}
                      </td>
                      <td className="py-3 text-slate-500 dark:text-slate-400">
                        {formatCurrency(data.totalInterest)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
