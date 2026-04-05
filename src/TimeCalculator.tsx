import React, { useState, useMemo } from 'react';
import { 
  ChevronLeft, 
  Clock, 
  Plus, 
  Minus, 
  Trash2, 
  RotateCcw, 
  ArrowRightLeft,
  Timer,
  Zap,
  History
} from 'lucide-react';

interface TimeRow {
  id: string;
  hours: string;
  minutes: string;
  seconds: string;
  operation: 'add' | 'subtract';
}

type TimeUnit = 'days' | 'hours' | 'minutes' | 'seconds';

export default function TimeCalculator({ onBack }: { onBack: () => void }) {
  // Feature 1: Time Adder State
  const [rows, setRows] = useState<TimeRow[]>([
    { id: '1', hours: '', minutes: '', seconds: '', operation: 'add' }
  ]);

  // Feature 2: Time Converter State
  const [convertValue, setConvertValue] = useState<string>('1');
  const [fromUnit, setFromUnit] = useState<TimeUnit>('hours');

  // Adder Logic
  const addRow = () => {
    setRows([...rows, { id: Math.random().toString(36).substr(2, 9), hours: '', minutes: '', seconds: '', operation: 'add' }]);
  };

  const removeRow = (id: string) => {
    if (rows.length > 1) {
      setRows(rows.filter(row => row.id !== id));
    } else {
      setRows([{ id: '1', hours: '', minutes: '', seconds: '', operation: 'add' }]);
    }
  };

  const updateRow = (id: string, field: keyof TimeRow, value: string) => {
    setRows(rows.map(row => row.id === id ? { ...row, [field]: value } : row));
  };

  const clearAll = () => {
    setRows([{ id: '1', hours: '', minutes: '', seconds: '', operation: 'add' }]);
  };

  const totalTime = useMemo(() => {
    let totalSeconds = 0;
    rows.forEach(row => {
      const h = parseInt(row.hours) || 0;
      const m = parseInt(row.minutes) || 0;
      const s = parseInt(row.seconds) || 0;
      const rowSeconds = (h * 3600) + (m * 60) + s;
      
      if (row.operation === 'add') {
        totalSeconds += rowSeconds;
      } else {
        totalSeconds -= rowSeconds;
      }
    });

    const isNegative = totalSeconds < 0;
    const absSeconds = Math.abs(totalSeconds);

    const h = Math.floor(absSeconds / 3600);
    const m = Math.floor((absSeconds % 3600) / 60);
    const s = absSeconds % 60;

    return { h, m, s, isNegative, totalSeconds };
  }, [rows]);

  // Converter Logic
  const conversionResults = useMemo(() => {
    const val = parseFloat(convertValue) || 0;
    let baseSeconds = 0;

    switch (fromUnit) {
      case 'days': baseSeconds = val * 86400; break;
      case 'hours': baseSeconds = val * 3600; break;
      case 'minutes': baseSeconds = val * 60; break;
      case 'seconds': baseSeconds = val; break;
    }

    return {
      days: (baseSeconds / 86400).toFixed(4),
      hours: (baseSeconds / 3600).toFixed(2),
      minutes: (baseSeconds / 60).toFixed(2),
      seconds: baseSeconds.toLocaleString()
    };
  }, [convertValue, fromUnit]);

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
            <div className="bg-lime-400 p-2 rounded-xl shadow-lg shadow-lime-400/20">
              <Timer className="w-6 h-6 text-slate-900" />
            </div>
            <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
              Time <span className="text-cyan-500">Calculator</span>
            </h1>
          </div>
          <div className="w-20"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Time Adder */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <History className="w-5 h-5 text-cyan-500" />
                  <h2 className="text-xs font-black uppercase tracking-widest text-slate-400">Time Sheet</h2>
                </div>
                <button 
                  onClick={clearAll}
                  className="flex items-center gap-2 text-[10px] font-black text-rose-500 hover:text-rose-600 transition-colors uppercase tracking-widest"
                >
                  <RotateCcw className="w-3 h-3" />
                  Clear All
                </button>
              </div>

              <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                {rows.map((row) => (
                  <div key={row.id} className="flex items-center gap-3 animate-fade-in">
                    <button 
                      onClick={() => updateRow(row.id, 'operation', row.operation === 'add' ? 'subtract' : 'add')}
                      className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${row.operation === 'add' ? 'bg-lime-400/10 text-lime-600' : 'bg-rose-400/10 text-rose-600'}`}
                    >
                      {row.operation === 'add' ? <Plus className="w-4 h-4" /> : <Minus className="w-4 h-4" />}
                    </button>
                    
                    <div className="grid grid-cols-3 gap-2 flex-grow">
                      <TimeInput value={row.hours} onChange={(v) => updateRow(row.id, 'hours', v)} placeholder="HH" />
                      <TimeInput value={row.minutes} onChange={(v) => updateRow(row.id, 'minutes', v)} placeholder="MM" />
                      <TimeInput value={row.seconds} onChange={(v) => updateRow(row.id, 'seconds', v)} placeholder="SS" />
                    </div>

                    <button 
                      onClick={() => removeRow(row.id)}
                      className="w-10 h-10 text-slate-300 hover:text-rose-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <button 
                onClick={addRow}
                className="w-full mt-6 py-4 border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-2xl flex items-center justify-center gap-2 text-slate-400 hover:border-cyan-500 hover:text-cyan-500 transition-all font-bold text-sm"
              >
                <Plus className="w-4 h-4" />
                Add Duration Row
              </button>
            </div>

            {/* Total Result */}
            <div className="bg-slate-900 rounded-[2.5rem] p-10 shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                <Clock className="w-32 h-32 text-lime-500" />
              </div>
              
              <div className="relative z-10">
                <span className="text-xs font-black uppercase tracking-widest text-slate-500 mb-4 block">Total Time</span>
                <div className="flex items-center gap-6">
                  <div className="flex items-baseline gap-2">
                    {totalTime.isNegative && <span className="text-4xl font-black text-rose-500 mr-2">-</span>}
                    <DigitalSegment value={totalTime.h} label="h" />
                    <span className="text-4xl font-black text-slate-700">:</span>
                    <DigitalSegment value={totalTime.m} label="m" />
                    <span className="text-4xl font-black text-slate-700">:</span>
                    <DigitalSegment value={totalTime.s} label="s" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Time Converter */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 shadow-xl border border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-3 mb-8">
                <ArrowRightLeft className="w-5 h-5 text-cyan-500" />
                <h2 className="text-xs font-black uppercase tracking-widest text-slate-400">Time Converter</h2>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-1 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Convert From</label>
                    <div className="flex gap-2">
                      <input 
                        type="number" 
                        value={convertValue}
                        onChange={(e) => setConvertValue(e.target.value)}
                        className="flex-grow bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-2xl px-6 py-4 focus:outline-none focus:border-cyan-500 transition-all font-black text-2xl"
                      />
                      <select 
                        value={fromUnit}
                        onChange={(e) => setFromUnit(e.target.value as TimeUnit)}
                        className="bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-2xl px-4 py-4 focus:outline-none focus:border-cyan-500 transition-all font-bold text-sm"
                      >
                        <option value="days">Days</option>
                        <option value="hours">Hours</option>
                        <option value="minutes">Minutes</option>
                        <option value="seconds">Seconds</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-6 border-t border-slate-50 dark:border-slate-800">
                  <ConvertResult label="Days" value={conversionResults.days} />
                  <ConvertResult label="Hours" value={conversionResults.hours} />
                  <ConvertResult label="Minutes" value={conversionResults.minutes} />
                  <ConvertResult label="Seconds" value={conversionResults.seconds} />
                </div>
              </div>
            </div>

            {/* Quick Tips */}
            <div className="bg-cyan-500 rounded-[2rem] p-8 text-white shadow-xl shadow-cyan-500/20">
              <div className="flex items-center gap-3 mb-4">
                <Zap className="w-5 h-5" />
                <h3 className="font-black uppercase tracking-widest text-xs">Pro Tip</h3>
              </div>
              <p className="text-sm font-medium leading-relaxed opacity-90">
                Use the Time Sheet to calculate project hours or video durations. The converter is perfect for quick unit swaps like "How many hours in 5000 minutes?"
              </p>
            </div>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e2e8f0;
          border-radius: 10px;
        }
        .dark .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #1e293b;
        }
      `}} />
    </div>
  );
}

function TimeInput({ value, onChange, placeholder }: { value: string, onChange: (v: string) => void, placeholder: string }) {
  return (
    <input 
      type="number" 
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl px-3 py-3 focus:outline-none focus:border-cyan-500 transition-all font-bold text-center text-slate-900 dark:text-white"
    />
  );
}

function DigitalSegment({ value, label }: { value: number, label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="text-5xl font-black text-lime-400 drop-shadow-[0_0_15px_rgba(50,255,126,0.4)]">
        {value.toString().padStart(2, '0')}
      </div>
      <span className="text-[10px] font-black uppercase tracking-widest text-slate-600 mt-1">{label}</span>
    </div>
  );
}

function ConvertResult({ label, value }: { label: string, value: string }) {
  return (
    <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-4 border border-slate-100 dark:border-slate-700">
      <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">{label}</div>
      <div className="text-xl font-black text-slate-900 dark:text-white truncate">{value}</div>
    </div>
  );
}
