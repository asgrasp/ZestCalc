import React, { useState, useEffect } from 'react';
import { 
  ChevronLeft, 
  Percent, 
  TrendingUp, 
  ArrowRightLeft, 
  Copy, 
  Check,
  Calculator,
  Users,
  DollarSign,
  Info
} from 'lucide-react';

export default function PercentageCalculator({ onBack }: { onBack: () => void }) {
  // Scenario A: What is X% of Y?
  const [aX, setAX] = useState<string>('');
  const [aY, setAY] = useState<string>('');
  const [aResult, setAResult] = useState<string>('...');

  // Scenario B: % change from X to Y
  const [bX, setBX] = useState<string>('');
  const [bY, setBY] = useState<string>('');
  const [bResult, setBResult] = useState<string>('...');

  // Scenario C: X is what % of Y?
  const [cX, setCX] = useState<string>('');
  const [cY, setCY] = useState<string>('');
  const [cResult, setCResult] = useState<string>('...');

  // Tip Calculator
  const [bill, setBill] = useState<string>('');
  const [tipPercent, setTipPercent] = useState<string>('15');
  const [people, setPeople] = useState<string>('1');
  const [tipResults, setTipResults] = useState({
    totalTip: '0.00',
    totalBill: '0.00',
    perPerson: '0.00'
  });

  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Real-time calculations
  useEffect(() => {
    // A
    const xA = parseFloat(aX);
    const yA = parseFloat(aY);
    if (!isNaN(xA) && !isNaN(yA)) {
      setAResult(((xA / 100) * yA).toLocaleString(undefined, { maximumFractionDigits: 2 }));
    } else {
      setAResult('...');
    }

    // B
    const xB = parseFloat(bX);
    const yB = parseFloat(bY);
    if (!isNaN(xB) && !isNaN(yB) && xB !== 0) {
      const change = ((yB - xB) / xB) * 100;
      setBResult(change.toLocaleString(undefined, { maximumFractionDigits: 2 }) + '%');
    } else {
      setBResult('...');
    }

    // C
    const xC = parseFloat(cX);
    const yC = parseFloat(cY);
    if (!isNaN(xC) && !isNaN(yC) && yC !== 0) {
      setCResult(((xC / yC) * 100).toLocaleString(undefined, { maximumFractionDigits: 2 }) + '%');
    } else {
      setCResult('...');
    }
  }, [aX, aY, bX, bY, cX, cY]);

  useEffect(() => {
    const b = parseFloat(bill);
    const t = parseFloat(tipPercent);
    const p = parseInt(people);

    if (!isNaN(b) && !isNaN(t) && !isNaN(p) && p > 0) {
      const totalTip = b * (t / 100);
      const totalBill = b + totalTip;
      const perPerson = totalBill / p;

      setTipResults({
        totalTip: totalTip.toFixed(2),
        totalBill: totalBill.toFixed(2),
        perPerson: perPerson.toFixed(2)
      });
    } else {
      setTipResults({ totalTip: '0.00', totalBill: '0.00', perPerson: '0.00' });
    }
  }, [bill, tipPercent, people]);

  const copyToClipboard = (text: string, id: string) => {
    if (text === '...') return;
    navigator.clipboard.writeText(text.replace(/[%$]/g, ''));
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-12 px-4 sm:px-6 lg:px-8 font-inter">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <button 
            onClick={onBack}
            className="flex items-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors group"
          >
            <ChevronLeft className="w-5 h-5 mr-1 group-hover:-translate-x-1 transition-transform" />
            Back
          </button>
          <div className="flex items-center gap-3">
            <div className="bg-lime-400 p-2 rounded-xl shadow-lg shadow-lime-400/20">
              <Percent className="w-6 h-6 text-slate-900" />
            </div>
            <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
              Percentage <span className="text-cyan-500">Calculator</span>
            </h1>
          </div>
          <div className="w-20"></div> {/* Spacer for centering */}
        </div>

        {/* Triple Threat Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          
          {/* Scenario A */}
          <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-8 border-2 border-transparent focus-within:border-lime-400 focus-within:shadow-2xl focus-within:shadow-lime-400/10 transition-all duration-300 shadow-xl shadow-slate-200/50 dark:shadow-none">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-cyan-50 dark:bg-cyan-900/30 rounded-2xl">
                <Calculator className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white">Basic %</h3>
            </div>
            
            <div className="space-y-4">
              <div className="text-sm font-medium text-slate-500 dark:text-slate-400">What is</div>
              <div className="flex items-center gap-2">
                <input 
                  type="number" 
                  value={aX}
                  onChange={(e) => setAX(e.target.value)}
                  placeholder="X"
                  className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-500 transition-colors text-lg font-bold"
                />
                <span className="font-bold text-slate-400">%</span>
              </div>
              <div className="text-sm font-medium text-slate-500 dark:text-slate-400">of</div>
              <input 
                type="number" 
                value={aY}
                onChange={(e) => setAY(e.target.value)}
                placeholder="Y"
                className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-500 transition-colors text-lg font-bold"
              />
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
              <div className="text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Result</div>
              <div className="flex items-center justify-between">
                <span className="text-3xl font-black text-cyan-500">{aResult}</span>
                <button 
                  onClick={() => copyToClipboard(aResult, 'a')}
                  className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                >
                  {copiedId === 'a' ? <Check className="w-4 h-4 text-lime-500" /> : <Copy className="w-4 h-4 text-slate-400" />}
                </button>
              </div>
            </div>
          </div>

          {/* Scenario B */}
          <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-8 border-2 border-transparent focus-within:border-lime-400 focus-within:shadow-2xl focus-within:shadow-lime-400/10 transition-all duration-300 shadow-xl shadow-slate-200/50 dark:shadow-none">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-lime-50 dark:bg-lime-900/30 rounded-2xl">
                <TrendingUp className="w-5 h-5 text-lime-600 dark:text-lime-400" />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white">% Change</h3>
            </div>
            
            <div className="space-y-4">
              <div className="text-sm font-medium text-slate-500 dark:text-slate-400">From</div>
              <input 
                type="number" 
                value={bX}
                onChange={(e) => setBX(e.target.value)}
                placeholder="Start"
                className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-500 transition-colors text-lg font-bold"
              />
              <div className="text-sm font-medium text-slate-500 dark:text-slate-400">To</div>
              <input 
                type="number" 
                value={bY}
                onChange={(e) => setBY(e.target.value)}
                placeholder="End"
                className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-500 transition-colors text-lg font-bold"
              />
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
              <div className="text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Result</div>
              <div className="flex items-center justify-between">
                <span className={`text-3xl font-black ${bResult.includes('-') ? 'text-rose-500' : 'text-cyan-500'}`}>
                  {bResult}
                </span>
                <button 
                  onClick={() => copyToClipboard(bResult, 'b')}
                  className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                >
                  {copiedId === 'b' ? <Check className="w-4 h-4 text-lime-500" /> : <Copy className="w-4 h-4 text-slate-400" />}
                </button>
              </div>
            </div>
          </div>

          {/* Scenario C */}
          <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-8 border-2 border-transparent focus-within:border-lime-400 focus-within:shadow-2xl focus-within:shadow-lime-400/10 transition-all duration-300 shadow-xl shadow-slate-200/50 dark:shadow-none">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-cyan-50 dark:bg-cyan-900/30 rounded-2xl">
                <ArrowRightLeft className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white">Reverse %</h3>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <input 
                  type="number" 
                  value={cX}
                  onChange={(e) => setCX(e.target.value)}
                  placeholder="X"
                  className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-500 transition-colors text-lg font-bold"
                />
              </div>
              <div className="text-sm font-medium text-slate-500 dark:text-slate-400">is what % of</div>
              <input 
                type="number" 
                value={cY}
                onChange={(e) => setCY(e.target.value)}
                placeholder="Y"
                className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-500 transition-colors text-lg font-bold"
              />
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
              <div className="text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Result</div>
              <div className="flex items-center justify-between">
                <span className="text-3xl font-black text-cyan-500">{cResult}</span>
                <button 
                  onClick={() => copyToClipboard(cResult, 'c')}
                  className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                >
                  {copiedId === 'c' ? <Check className="w-4 h-4 text-lime-500" /> : <Copy className="w-4 h-4 text-slate-400" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Zesty Feature: Tip Calculator */}
        <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-10 border-2 border-transparent focus-within:border-lime-400 transition-all duration-300 shadow-2xl shadow-slate-200/50 dark:shadow-none">
          <div className="flex items-center gap-4 mb-8">
            <div className="p-4 bg-lime-400 rounded-2xl shadow-lg shadow-lime-400/20">
              <DollarSign className="w-6 h-6 text-slate-900" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-slate-900 dark:text-white">Tip & Split</h2>
              <p className="text-slate-500 dark:text-slate-400 text-sm">Quickly split bills and calculate tips with Zesty precision.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-black uppercase tracking-widest text-slate-400 mb-3">Bill Amount</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <span className="text-slate-400 font-bold">$</span>
                  </div>
                  <input 
                    type="number" 
                    value={bill}
                    onChange={(e) => setBill(e.target.value)}
                    placeholder="0.00"
                    className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-2xl pl-10 pr-4 py-4 focus:outline-none focus:border-cyan-500 transition-colors text-xl font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-black uppercase tracking-widest text-slate-400 mb-3">Tip %</label>
                  <div className="relative">
                    <input 
                      type="number" 
                      value={tipPercent}
                      onChange={(e) => setTipPercent(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-2xl px-4 py-4 focus:outline-none focus:border-cyan-500 transition-colors text-xl font-bold"
                    />
                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                      <span className="text-slate-400 font-bold">%</span>
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-black uppercase tracking-widest text-slate-400 mb-3">People</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Users className="w-5 h-5 text-slate-400" />
                    </div>
                    <input 
                      type="number" 
                      value={people}
                      onChange={(e) => setPeople(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-2xl pl-12 pr-4 py-4 focus:outline-none focus:border-cyan-500 transition-colors text-xl font-bold"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-3xl p-8 flex flex-col justify-between border border-slate-100 dark:border-slate-700">
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 dark:text-slate-400 font-medium">Total Tip</span>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-black text-slate-900 dark:text-white">${tipResults.totalTip}</span>
                    <button onClick={() => copyToClipboard(tipResults.totalTip, 'tip')} className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded">
                      {copiedId === 'tip' ? <Check className="w-3 h-3 text-lime-500" /> : <Copy className="w-3 h-3 text-slate-400" />}
                    </button>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 dark:text-slate-400 font-medium">Total Bill</span>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-black text-slate-900 dark:text-white">${tipResults.totalBill}</span>
                    <button onClick={() => copyToClipboard(tipResults.totalBill, 'bill')} className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded">
                      {copiedId === 'bill' ? <Check className="w-3 h-3 text-lime-500" /> : <Copy className="w-3 h-3 text-slate-400" />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t-2 border-dashed border-slate-200 dark:border-slate-700">
                <div className="flex justify-between items-end">
                  <div>
                    <span className="block text-xs font-black uppercase tracking-widest text-lime-500 mb-1">Per Person</span>
                    <span className="text-5xl font-black text-cyan-500">${tipResults.perPerson}</span>
                  </div>
                  <button 
                    onClick={() => copyToClipboard(tipResults.perPerson, 'pp')}
                    className="p-3 bg-white dark:bg-slate-700 rounded-2xl shadow-sm hover:shadow-md transition-all active:scale-95"
                  >
                    {copiedId === 'pp' ? <Check className="w-5 h-5 text-lime-500" /> : <Copy className="w-5 h-5 text-slate-400" />}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Info Box */}
        <div className="mt-12 p-6 bg-cyan-50 dark:bg-cyan-900/20 rounded-2xl border border-cyan-100 dark:border-cyan-800/50 flex gap-4">
          <Info className="w-6 h-6 text-cyan-500 shrink-0" />
          <p className="text-sm text-cyan-800 dark:text-cyan-200 leading-relaxed">
            <strong>Pro Tip:</strong> Use the Percentage Change calculator to track investment growth or price fluctuations. For discounts, use the Basic % calculator and subtract the result from your original price.
          </p>
        </div>
      </div>
    </div>
  );
}
