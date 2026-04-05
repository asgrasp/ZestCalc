import React, { useState, useEffect, useMemo } from 'react';
import { 
  ChevronLeft, 
  Triangle as TriangleIcon, 
  Ruler, 
  Compass, 
  Info, 
  AlertCircle,
  Maximize2,
  Minimize2,
  RotateCcw
} from 'lucide-react';

type SolveMethod = 'SSS' | 'SAS' | 'ASA' | 'AAS';
type AngleUnit = 'deg' | 'rad';

interface TriangleData {
  a: number;
  b: number;
  c: number;
  A: number; // in radians
  B: number; // in radians
  C: number; // in radians
  area: number;
  perimeter: number;
  semiPerimeter: number;
  classification: string;
  methodUsed: string;
}

export default function TriangleCalculator({ onBack }: { onBack: () => void }) {
  const [method, setMethod] = useState<SolveMethod>('SSS');
  const [unit, setUnit] = useState<AngleUnit>('deg');
  
  // Inputs
  const [val1, setVal1] = useState<string>('');
  const [val2, setVal2] = useState<string>('');
  const [val3, setVal3] = useState<string>('');

  const [error, setError] = useState<string | null>(null);
  const [shake, setShake] = useState(false);

  const toRad = (val: number) => unit === 'deg' ? (val * Math.PI) / 180 : val;
  const toDeg = (val: number) => unit === 'deg' ? (val * 180) / Math.PI : val;

  const triangle = useMemo((): TriangleData | null => {
    try {
      const v1 = parseFloat(val1);
      const v2 = parseFloat(val2);
      const v3 = parseFloat(val3);

      if (isNaN(v1) || isNaN(v2) || isNaN(v3)) return null;
      if (v1 <= 0 || v2 <= 0 || v3 <= 0) return null;

      let a = 0, b = 0, c = 0, A = 0, B = 0, C = 0;
      let methodUsed = '';

      if (method === 'SSS') {
        a = v1; b = v2; c = v3;
        if (a + b <= c || a + c <= b || b + c <= a) {
          throw new Error("Invalid sides: Sum of two sides must be greater than the third.");
        }
        A = Math.acos((b * b + c * c - a * a) / (2 * b * c));
        B = Math.acos((a * a + c * c - b * b) / (2 * a * c));
        C = Math.acos((a * a + b * b - c * c) / (2 * a * b));
        methodUsed = 'Law of Cosines';
      } else if (method === 'SAS') {
        // v1=a, v2=C (angle), v3=b
        a = v1; b = v3; C = toRad(v2);
        if (C >= Math.PI || C <= 0) throw new Error("Invalid angle: Must be between 0 and 180°.");
        c = Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(C));
        A = Math.acos((b * b + c * c - a * a) / (2 * b * c));
        B = Math.PI - A - C;
        methodUsed = 'Law of Cosines';
      } else if (method === 'ASA') {
        // v1=A (angle), v2=c (side), v3=B (angle)
        A = toRad(v1); B = toRad(v3); c = v2;
        if (A + B >= Math.PI || A <= 0 || B <= 0) throw new Error("Invalid angles: Sum must be less than 180°.");
        C = Math.PI - A - B;
        a = (c * Math.sin(A)) / Math.sin(C);
        b = (c * Math.sin(B)) / Math.sin(C);
        methodUsed = 'Law of Sines';
      } else if (method === 'AAS') {
        // v1=A (angle), v2=B (angle), v3=a (side)
        A = toRad(v1); B = toRad(v2); a = v3;
        if (A + B >= Math.PI || A <= 0 || B <= 0) throw new Error("Invalid angles: Sum must be less than 180°.");
        C = Math.PI - A - B;
        b = (a * Math.sin(B)) / Math.sin(A);
        c = (a * Math.sin(C)) / Math.sin(A);
        methodUsed = 'Law of Sines';
      }

      const perimeter = a + b + c;
      const s = perimeter / 2;
      const area = Math.sqrt(s * (s - a) * (s - b) * (s - c));

      // Classification
      let classification = '';
      const angles = [A, B, C].map(ang => Math.round(toDeg(ang) * 10) / 10);
      const sides = [a, b, c].map(side => Math.round(side * 10) / 10);

      if (angles.some(ang => ang === 90)) classification = 'Right';
      else if (angles.every(ang => ang < 90)) classification = 'Acute';
      else classification = 'Obtuse';

      if (sides[0] === sides[1] && sides[1] === sides[2]) classification += ' Equilateral';
      else if (sides[0] === sides[1] || sides[1] === sides[2] || sides[0] === sides[2]) classification += ' Isosceles';
      else classification += ' Scalene';

      setError(null);
      return { a, b, c, A, B, C, area, perimeter, semiPerimeter: s, classification, methodUsed };
    } catch (e: any) {
      setError(e.message);
      return null;
    }
  }, [method, unit, val1, val2, val3]);

  useEffect(() => {
    if (error) {
      setShake(true);
      const timer = setTimeout(() => setShake(false), 500);
      return () => clearTimeout(timer);
    }
  }, [error]);

  const reset = () => {
    setVal1(''); setVal2(''); setVal3('');
    setError(null);
  };

  // SVG Drawing Logic
  const svgPoints = useMemo(() => {
    if (!triangle) return null;
    const { a, b, c, A } = triangle;
    
    // Vertex A at (0,0)
    // Vertex B at (c, 0)
    // Vertex C at (b*cos(A), b*sin(A))
    const pA = { x: 0, y: 0 };
    const pB = { x: c, y: 0 };
    const pC = { x: b * Math.cos(A), y: -b * Math.sin(A) }; // Y is negative because SVG Y grows downwards

    // Normalize to fit 300x200 box
    const minX = Math.min(pA.x, pB.x, pC.x);
    const maxX = Math.max(pA.x, pB.x, pC.x);
    const minY = Math.min(pA.y, pB.y, pC.y);
    const maxY = Math.max(pA.y, pB.y, pC.y);

    const width = maxX - minX;
    const height = maxY - minY;
    const padding = 20;
    const scale = Math.min((300 - padding * 2) / width, (200 - padding * 2) / height);

    const transform = (p: { x: number, y: number }) => ({
      x: (p.x - minX) * scale + padding + (300 - padding * 2 - width * scale) / 2,
      y: (p.y - minY) * scale + padding + (200 - padding * 2 - height * scale) / 2
    });

    return {
      A: transform(pA),
      B: transform(pB),
      C: transform(pC)
    };
  }, [triangle]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-12 px-4 sm:px-6 lg:px-8 font-inter">
      <div className="max-w-6xl mx-auto">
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
            <div className="bg-cyan-500 p-2 rounded-xl shadow-lg shadow-cyan-500/20">
              <TriangleIcon className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
              Triangle <span className="text-lime-500">Lab</span>
            </h1>
          </div>
          <button 
            onClick={reset}
            className="p-2 text-slate-400 hover:text-cyan-500 transition-colors"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Inputs */}
          <div className="lg:col-span-4 space-y-6">
            <div className={`bg-white dark:bg-slate-900 rounded-[2rem] p-8 shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800 transition-all ${shake ? 'animate-shake border-rose-500' : ''}`}>
              <div className="flex flex-col gap-6">
                {/* Method Toggle */}
                <div>
                  <label className="text-xs font-black uppercase tracking-widest text-slate-400 mb-3 block">Solve By</label>
                  <div className="grid grid-cols-4 gap-2 bg-slate-50 dark:bg-slate-800 p-1 rounded-xl">
                    {(['SSS', 'SAS', 'ASA', 'AAS'] as SolveMethod[]).map((m) => (
                      <button
                        key={m}
                        onClick={() => setMethod(m)}
                        className={`py-2 rounded-lg text-xs font-bold transition-all ${method === m ? 'bg-white dark:bg-slate-700 text-cyan-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Unit Toggle */}
                <div>
                  <label className="text-xs font-black uppercase tracking-widest text-slate-400 mb-3 block">Angle Unit</label>
                  <div className="flex gap-2">
                    {(['deg', 'rad'] as AngleUnit[]).map((u) => (
                      <button
                        key={u}
                        onClick={() => setUnit(u)}
                        className={`flex-1 py-2 rounded-xl text-xs font-bold border-2 transition-all ${unit === u ? 'border-cyan-500 bg-cyan-50 dark:bg-cyan-900/20 text-cyan-600' : 'border-slate-100 dark:border-slate-800 text-slate-400'}`}
                      >
                        {u === 'deg' ? 'Degrees' : 'Radians'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Dynamic Inputs */}
                <div className="space-y-4">
                  {method === 'SSS' && (
                    <>
                      <InputBlock label="Side a" value={val1} onChange={setVal1} icon={<Ruler className="w-4 h-4" />} />
                      <InputBlock label="Side b" value={val2} onChange={setVal2} icon={<Ruler className="w-4 h-4" />} />
                      <InputBlock label="Side c" value={val3} onChange={setVal3} icon={<Ruler className="w-4 h-4" />} />
                    </>
                  )}
                  {method === 'SAS' && (
                    <>
                      <InputBlock label="Side a" value={val1} onChange={setVal1} icon={<Ruler className="w-4 h-4" />} />
                      <InputBlock label={`Angle C (${unit})`} value={val2} onChange={setVal2} icon={<Compass className="w-4 h-4" />} />
                      <InputBlock label="Side b" value={val3} onChange={setVal3} icon={<Ruler className="w-4 h-4" />} />
                    </>
                  )}
                  {method === 'ASA' && (
                    <>
                      <InputBlock label={`Angle A (${unit})`} value={val1} onChange={setVal1} icon={<Compass className="w-4 h-4" />} />
                      <InputBlock label="Side c" value={val2} onChange={setVal2} icon={<Ruler className="w-4 h-4" />} />
                      <InputBlock label={`Angle B (${unit})`} value={val3} onChange={setVal3} icon={<Compass className="w-4 h-4" />} />
                    </>
                  )}
                  {method === 'AAS' && (
                    <>
                      <InputBlock label={`Angle A (${unit})`} value={val1} onChange={setVal1} icon={<Compass className="w-4 h-4" />} />
                      <InputBlock label={`Angle B (${unit})`} value={val2} onChange={setVal2} icon={<Compass className="w-4 h-4" />} />
                      <InputBlock label="Side a" value={val3} onChange={setVal3} icon={<Ruler className="w-4 h-4" />} />
                    </>
                  )}
                </div>

                {error && (
                  <div className="p-4 bg-rose-50 dark:bg-rose-900/20 rounded-2xl border border-rose-100 dark:border-rose-800 flex items-start gap-3 text-rose-600 dark:text-rose-400 text-xs font-bold">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    {error}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right: Visualization & Results */}
          <div className="lg:col-span-8 space-y-8">
            {/* Visualization */}
            <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800 min-h-[300px] flex flex-col items-center justify-center relative">
              <div className="absolute top-6 left-8 flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-cyan-500 animate-pulse"></div>
                <span className="text-xs font-black uppercase tracking-widest text-slate-400">Live Geometry</span>
              </div>
              
              {svgPoints ? (
                <div className="w-full max-w-lg aspect-[3/2] relative">
                  <svg viewBox="0 0 300 200" className="w-full h-full drop-shadow-2xl">
                    <defs>
                      <linearGradient id="triGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#0FB9B1" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#32FF7E" stopOpacity="0.2" />
                      </linearGradient>
                    </defs>
                    <path 
                      d={`M ${svgPoints.A.x} ${svgPoints.A.y} L ${svgPoints.B.x} ${svgPoints.B.y} L ${svgPoints.C.x} ${svgPoints.C.y} Z`}
                      fill="url(#triGradient)"
                      stroke="#0FB9B1"
                      strokeWidth="3"
                      strokeLinejoin="round"
                      className="transition-all duration-500 ease-out"
                    />
                    {/* Vertices */}
                    <circle cx={svgPoints.A.x} cy={svgPoints.A.y} r="5" fill="#0FB9B1" />
                    <circle cx={svgPoints.B.x} cy={svgPoints.B.y} r="5" fill="#0FB9B1" />
                    <circle cx={svgPoints.C.x} cy={svgPoints.C.y} r="5" fill="#0FB9B1" />
                    
                    {/* Labels */}
                    <text x={svgPoints.A.x - 15} y={svgPoints.A.y} className="text-[10px] font-black fill-slate-400">A</text>
                    <text x={svgPoints.B.x + 10} y={svgPoints.B.y} className="text-[10px] font-black fill-slate-400">B</text>
                    <text x={svgPoints.C.x} y={svgPoints.C.y - 10} textAnchor="middle" className="text-[10px] font-black fill-slate-400">C</text>
                  </svg>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-4 text-slate-300 dark:text-slate-700">
                  <TriangleIcon className="w-24 h-24 stroke-1" />
                  <p className="font-bold">Enter valid dimensions to visualize</p>
                </div>
              )}

              {triangle && (
                <div className="absolute bottom-6 right-8">
                  <div className="px-4 py-2 bg-lime-400 text-slate-900 rounded-full text-xs font-black shadow-lg shadow-lime-400/20">
                    {triangle.classification}
                  </div>
                </div>
              )}
            </div>

            {/* Results Grid */}
            {triangle && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Sides & Angles */}
                <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-8 border border-slate-100 dark:border-slate-800 shadow-lg">
                  <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
                    <Compass className="w-4 h-4 text-cyan-500" />
                    Dimensions
                  </h3>
                  <div className="grid grid-cols-2 gap-y-6 gap-x-8">
                    <ResultItem label="Side a" value={triangle.a.toFixed(2)} />
                    <ResultItem label="Angle A" value={toDeg(triangle.A).toFixed(2) + '°'} tooltip={triangle.methodUsed} />
                    <ResultItem label="Side b" value={triangle.b.toFixed(2)} />
                    <ResultItem label="Angle B" value={toDeg(triangle.B).toFixed(2) + '°'} tooltip={triangle.methodUsed} />
                    <ResultItem label="Side c" value={triangle.c.toFixed(2)} />
                    <ResultItem label="Angle C" value={toDeg(triangle.C).toFixed(2) + '°'} tooltip={triangle.methodUsed} />
                  </div>
                </div>

                {/* Properties */}
                <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-8 border border-slate-100 dark:border-slate-800 shadow-lg">
                  <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
                    <Maximize2 className="w-4 h-4 text-lime-500" />
                    Properties
                  </h3>
                  <div className="space-y-6">
                    <div className="flex justify-between items-end">
                      <span className="text-sm font-bold text-slate-500 dark:text-slate-400">Area</span>
                      <span className="text-3xl font-black text-cyan-500">{triangle.area.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-end">
                      <span className="text-sm font-bold text-slate-500 dark:text-slate-400">Perimeter</span>
                      <span className="text-2xl font-black text-slate-900 dark:text-white">{triangle.perimeter.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-end">
                      <span className="text-sm font-bold text-slate-500 dark:text-slate-400">Semi-perimeter</span>
                      <span className="text-xl font-black text-slate-900 dark:text-white">{triangle.semiPerimeter.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        .animate-shake {
          animation: shake 0.2s ease-in-out 2;
        }
      `}} />
    </div>
  );
}

function InputBlock({ label, value, onChange, icon }: { label: string, value: string, onChange: (v: string) => void, icon: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">{label}</label>
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-cyan-500 transition-colors">
          {icon}
        </div>
        <input 
          type="number" 
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="0.00"
          className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-2xl pl-10 pr-4 py-3 focus:outline-none focus:border-cyan-500 transition-all font-bold text-slate-900 dark:text-white"
        />
      </div>
    </div>
  );
}

function ResultItem({ label, value, tooltip }: { label: string, value: string, tooltip?: string }) {
  return (
    <div className="group relative">
      <span className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">{label}</span>
      <span className="text-xl font-black text-slate-900 dark:text-white">{value}</span>
      {tooltip && (
        <div className="absolute -top-8 left-0 bg-slate-900 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10">
          {tooltip}
        </div>
      )}
    </div>
  );
}
