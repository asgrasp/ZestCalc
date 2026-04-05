import React, { useState, useEffect, useMemo } from 'react';
import { 
  ChevronLeft, 
  RotateCcw, 
  ChevronDown, 
  ChevronUp, 
  Info, 
  Divide, 
  Plus, 
  Minus, 
  X, 
  Equal,
  Sparkles,
  Calculator
} from 'lucide-react';

// --- Math Utilities ---
const gcd = (a: number, b: number): number => {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    a %= b;
    [a, b] = [b, a];
  }
  return a;
};

const lcm = (a: number, b: number): number => {
  if (a === 0 || b === 0) return 0;
  return Math.abs(a * b) / gcd(a, b);
};

class Fraction {
  n: number;
  d: number;

  constructor(numerator: number, denominator: number) {
    if (denominator === 0) throw new Error("Denominator cannot be zero");
    this.n = numerator;
    this.d = denominator;
  }

  simplify(): Fraction {
    const common = gcd(this.n, this.d);
    let newN = this.n / common;
    let newD = this.d / common;
    if (newD < 0) {
      newN = -newN;
      newD = -newD;
    }
    return new Fraction(newN, newD);
  }

  toMixed(): { whole: number; numerator: number; denominator: number } {
    const simplified = this.simplify();
    const whole = Math.trunc(simplified.n / simplified.d);
    const remainder = Math.abs(simplified.n % simplified.d);
    return { whole, numerator: remainder, denominator: simplified.d };
  }

  toDecimal(): string {
    return (this.n / this.d).toLocaleString(undefined, { maximumFractionDigits: 4 });
  }

  toString(): string {
    const s = this.simplify();
    if (s.d === 1) return s.n.toString();
    return `${s.n}/${s.d}`;
  }
}

type Operator = '+' | '-' | '*' | '/';

export default function FractionCalculator({ onBack }: { onBack: () => void }) {
  const [isMixed, setIsMixed] = useState(false);
  const [op, setOp] = useState<Operator>('+');
  const [showSteps, setShowSteps] = useState(false);

  // Fraction 1
  const [w1, setW1] = useState('');
  const [n1, setN1] = useState('');
  const [d1, setD1] = useState('1');

  // Fraction 2
  const [w2, setW2] = useState('');
  const [n2, setN2] = useState('');
  const [d2, setD2] = useState('1');

  const [shake, setShake] = useState(false);

  // Calculation Logic
  const calculation = useMemo(() => {
    try {
      const getVal = (v: string) => (v === '' ? 0 : parseInt(v));
      const getDen = (v: string) => (v === '' || v === '0' ? 1 : parseInt(v));

      const den1 = getDen(d1);
      const den2 = getDen(d2);

      // Convert to improper
      const num1 = getVal(w1) * den1 + (getVal(w1) < 0 ? -getVal(n1) : getVal(n1));
      const num2 = getVal(w2) * den2 + (getVal(w2) < 0 ? -getVal(n2) : getVal(n2));

      const f1 = new Fraction(num1, den1);
      const f2 = new Fraction(num2, den2);

      let result: Fraction;
      let steps: string[] = [];

      if (op === '+' || op === '-') {
        const commonDen = lcm(f1.d, f2.d);
        const mult1 = commonDen / f1.d;
        const mult2 = commonDen / f2.d;
        const newN1 = f1.n * mult1;
        const newN2 = f2.n * mult2;

        steps.push(`Find the Least Common Denominator (LCD): ${commonDen}`);
        steps.push(`Adjust fractions: ${newN1}/${commonDen} ${op} ${newN2}/${commonDen}`);
        
        const resN = op === '+' ? newN1 + newN2 : newN1 - newN2;
        result = new Fraction(resN, commonDen);
        steps.push(`Result: ${resN}/${commonDen}`);
      } else if (op === '*') {
        result = new Fraction(f1.n * f2.n, f1.d * f2.d);
        steps.push(`Multiply numerators: ${f1.n} × ${f2.n} = ${f1.n * f2.n}`);
        steps.push(`Multiply denominators: ${f1.d} × ${f2.d} = ${f1.d * f2.d}`);
        steps.push(`Result: ${result.n}/${result.d}`);
      } else {
        if (f2.n === 0) throw new Error("Cannot divide by zero");
        result = new Fraction(f1.n * f2.d, f1.d * f2.n);
        steps.push(`Invert the second fraction: ${f2.d}/${f2.n}`);
        steps.push(`Multiply: (${f1.n} × ${f2.d}) / (${f1.d} × ${f2.n})`);
        steps.push(`Result: ${result.n}/${result.d}`);
      }

      const simplified = result.simplify();
      if (gcd(result.n, result.d) > 1) {
        steps.push(`Simplify by dividing by GCD (${gcd(result.n, result.d)}): ${simplified.toString()}`);
      }

      return { result: simplified, steps, error: null };
    } catch (e: any) {
      return { result: null, steps: [], error: e.message };
    }
  }, [w1, n1, d1, w2, n2, d2, op]);

  const clearAll = () => {
    setW1(''); setN1(''); setD1('1');
    setW2(''); setN2(''); setD2('1');
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

  const isImproper = (n: string, d: string) => {
    const num = Math.abs(parseInt(n) || 0);
    const den = Math.abs(parseInt(d) || 1);
    return num >= den && den !== 0;
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-12 px-4 sm:px-6 lg:px-8 font-inter">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button 
            onClick={onBack}
            className="flex items-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors group"
          >
            <ChevronLeft className="w-5 h-5 mr-1 group-hover:-translate-x-1 transition-transform" />
            Back
          </button>
          <div className="flex items-center gap-3">
            <div className="bg-cyan-500 p-2 rounded-xl shadow-lg shadow-cyan-500/20">
              <Divide className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
              Fraction <span className="text-lime-500">Calculator</span>
            </h1>
          </div>
          <button 
            onClick={clearAll}
            onMouseEnter={() => setShake(true)}
            onMouseLeave={() => setShake(false)}
            className={`p-2 text-slate-400 hover:text-rose-500 transition-colors ${shake ? 'animate-shake' : ''}`}
            title="Clear All"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>

        {/* Interactive Chalkboard Card */}
        <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 md:p-12 shadow-2xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-cyan-500 to-lime-400"></div>
          
          {/* Controls */}
          <div className="flex justify-center mb-12">
            <button 
              onClick={() => setIsMixed(!isMixed)}
              className={`flex items-center gap-2 px-6 py-2 rounded-full text-sm font-bold transition-all ${
                isMixed 
                ? 'bg-lime-400 text-slate-900 shadow-lg shadow-lime-400/20' 
                : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              Mixed Numbers {isMixed ? 'ON' : 'OFF'}
            </button>
          </div>

          {/* Calculator Interface */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
            
            {/* Fraction 1 */}
            <div className="flex items-center gap-4">
              {isMixed && (
                <input 
                  type="number"
                  value={w1}
                  onChange={(e) => setW1(e.target.value)}
                  placeholder="0"
                  className="w-16 h-20 text-3xl font-black text-center bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-2xl focus:outline-none focus:border-cyan-500 transition-all"
                />
              )}
              <div className="flex flex-col items-center gap-2">
                <input 
                  type="number"
                  value={n1}
                  onChange={(e) => setN1(e.target.value)}
                  placeholder="N"
                  className="w-20 h-16 text-2xl font-black text-center bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl focus:outline-none focus:border-cyan-500 transition-all"
                />
                <div className={`w-24 h-1.5 rounded-full transition-all duration-300 ${
                  isImproper(n1, d1) ? 'bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]' : 'bg-slate-200 dark:bg-slate-700'
                }`}></div>
                <input 
                  type="number"
                  value={d1}
                  onChange={(e) => setD1(e.target.value)}
                  placeholder="D"
                  className={`w-20 h-16 text-2xl font-black text-center bg-slate-50 dark:bg-slate-800 border-2 rounded-xl focus:outline-none transition-all ${
                    d1 === '0' ? 'border-rose-500' : 'border-slate-100 dark:border-slate-700 focus:border-cyan-500'
                  }`}
                />
              </div>
            </div>

            {/* Operator */}
            <div className="relative group">
              <select 
                value={op}
                onChange={(e) => setOp(e.target.value as Operator)}
                className="appearance-none bg-lime-400 text-slate-900 w-16 h-16 rounded-2xl text-3xl font-black flex items-center justify-center text-center cursor-pointer hover:scale-110 transition-transform focus:outline-none shadow-lg shadow-lime-400/20"
              >
                <option value="+">+</option>
                <option value="-">−</option>
                <option value="*">×</option>
                <option value="/">÷</option>
              </select>
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 pointer-events-none">
                <ChevronDown className="w-4 h-4 text-slate-900/50" />
              </div>
            </div>

            {/* Fraction 2 */}
            <div className="flex items-center gap-4">
              {isMixed && (
                <input 
                  type="number"
                  value={w2}
                  onChange={(e) => setW2(e.target.value)}
                  placeholder="0"
                  className="w-16 h-20 text-3xl font-black text-center bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-2xl focus:outline-none focus:border-cyan-500 transition-all"
                />
              )}
              <div className="flex flex-col items-center gap-2">
                <input 
                  type="number"
                  value={n2}
                  onChange={(e) => setN2(e.target.value)}
                  placeholder="N"
                  className="w-20 h-16 text-2xl font-black text-center bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl focus:outline-none focus:border-cyan-500 transition-all"
                />
                <div className={`w-24 h-1.5 rounded-full transition-all duration-300 ${
                  isImproper(n2, d2) ? 'bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]' : 'bg-slate-200 dark:bg-slate-700'
                }`}></div>
                <input 
                  type="number"
                  value={d2}
                  onChange={(e) => setD2(e.target.value)}
                  placeholder="D"
                  className={`w-20 h-16 text-2xl font-black text-center bg-slate-50 dark:bg-slate-800 border-2 rounded-xl focus:outline-none transition-all ${
                    d2 === '0' ? 'border-rose-500' : 'border-slate-100 dark:border-slate-700 focus:border-cyan-500'
                  }`}
                />
              </div>
            </div>
          </div>

          {/* Results Dashboard */}
          <div className="mt-16 pt-12 border-t border-slate-100 dark:border-slate-800">
            {calculation.error ? (
              <div className="flex items-center justify-center gap-3 text-rose-500 font-bold">
                <Info className="w-5 h-5" />
                {calculation.error}
              </div>
            ) : calculation.result ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center p-6 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-slate-100 dark:border-slate-700">
                  <span className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Simplified</span>
                  <span className="text-3xl font-black text-cyan-500">{calculation.result.toString()}</span>
                </div>
                <div className="text-center p-6 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-slate-100 dark:border-slate-700">
                  <span className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Mixed Number</span>
                  <span className="text-3xl font-black text-lime-500">
                    {(() => {
                      const m = calculation.result.toMixed();
                      if (m.numerator === 0) return m.whole;
                      return `${m.whole !== 0 ? m.whole + ' ' : ''}${m.numerator}/${m.denominator}`;
                    })()}
                  </span>
                </div>
                <div className="text-center p-6 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-slate-100 dark:border-slate-700">
                  <span className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Decimal</span>
                  <span className="text-3xl font-black text-slate-900 dark:text-white">{calculation.result.toDecimal()}</span>
                </div>
              </div>
            ) : null}
          </div>

          {/* Steps Accordion */}
          {calculation.steps.length > 0 && (
            <div className="mt-8">
              <button 
                onClick={() => setShowSteps(!showSteps)}
                className="w-full flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <Calculator className="w-4 h-4 text-cyan-500" />
                  Show Calculation Steps
                </div>
                {showSteps ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              
              {showSteps && (
                <div className="mt-4 p-6 bg-slate-50 dark:bg-slate-800/30 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700 space-y-3">
                  {calculation.steps.map((step, i) => (
                    <div key={i} className="flex gap-3 text-sm text-slate-600 dark:text-slate-400">
                      <span className="font-black text-cyan-500">{i + 1}.</span>
                      {step}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer Info */}
        <div className="mt-12 text-center">
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            ZestCalc's Fraction Engine uses the Euclidean algorithm for GCD and LCM to ensure mathematically perfect results every time.
          </p>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-4px) rotate(-2deg); }
          75% { transform: translateX(4px) rotate(2deg); }
        }
        .animate-shake {
          animation: shake 0.2s ease-in-out infinite;
        }
      `}} />
    </div>
  );
}
