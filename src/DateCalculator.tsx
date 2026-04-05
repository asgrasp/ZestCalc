import React, { useState, useMemo, useEffect } from 'react';
import { 
  ChevronLeft, 
  Calendar, 
  Clock, 
  Plus, 
  Minus, 
  CalendarDays, 
  ArrowRight,
  Sparkles,
  History,
  Briefcase
} from 'lucide-react';

type TabType = 'difference' | 'add-subtract';

export default function DateCalculator({ onBack }: { onBack: () => void }) {
  const [activeTab, setActiveTab] = useState<TabType>('difference');
  const [isAnimating, setIsAnimating] = useState(false);

  // Tab 1: Difference
  const [startDate, setStartDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [includeEndDate, setIncludeEndDate] = useState(false);
  const [excludeWeekends, setExcludeWeekends] = useState(false);

  // Tab 2: Add/Subtract
  const [baseDate, setBaseDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [operation, setOperation] = useState<'add' | 'subtract'>('add');
  const [years, setYears] = useState<number>(0);
  const [months, setMonths] = useState<number>(0);
  const [weeks, setWeeks] = useState<number>(0);
  const [days, setDays] = useState<number>(0);

  const handleTabChange = (tab: TabType) => {
    if (tab === activeTab) return;
    setIsAnimating(true);
    setTimeout(() => {
      setActiveTab(tab);
      setIsAnimating(false);
    }, 200);
  };

  // Logic for Difference
  const differenceResults = useMemo(() => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    if (isNaN(start.getTime()) || isNaN(end.getTime())) return null;

    let d1 = start < end ? start : end;
    let d2 = start < end ? end : start;

    // Total Days calculation
    let totalDays = Math.floor((d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24));
    if (includeEndDate) totalDays += 1;

    // Working Days (Exclude Weekends)
    let workingDays = 0;
    if (excludeWeekends) {
      let tempDate = new Date(d1);
      const limit = includeEndDate ? totalDays : totalDays;
      for (let i = 0; i < limit; i++) {
        const day = tempDate.getDay();
        if (day !== 0 && day !== 6) workingDays++;
        tempDate.setDate(tempDate.getDate() + 1);
      }
    }

    // Breakdown calculation (Years, Months, Days)
    let y = d2.getFullYear() - d1.getFullYear();
    let m = d2.getMonth() - d1.getMonth();
    let d = d2.getDate() - d1.getDate();

    if (d < 0) {
      m--;
      const prevMonth = new Date(d2.getFullYear(), d2.getMonth(), 0);
      d += prevMonth.getDate();
    }
    if (m < 0) {
      y--;
      m += 12;
    }

    if (includeEndDate) {
      d += 1;
      // Handle day overflow
      const daysInMonth = new Date(d2.getFullYear(), d2.getMonth() + 1, 0).getDate();
      if (d >= daysInMonth) {
        d -= daysInMonth;
        m++;
        if (m >= 12) {
          m -= 12;
          y++;
        }
      }
    }

    const w = Math.floor(d / 7);
    const remainingDays = d % 7;

    return {
      years: y,
      months: m,
      weeks: w,
      days: remainingDays,
      totalDays,
      totalWeeks: (totalDays / 7).toFixed(1),
      totalHours: (totalDays * 24).toLocaleString(),
      workingDays: excludeWeekends ? workingDays : null
    };
  }, [startDate, endDate, includeEndDate, excludeWeekends]);

  // Logic for Add/Subtract
  const targetDateResult = useMemo(() => {
    const start = new Date(baseDate);
    if (isNaN(start.getTime())) return null;

    const sign = operation === 'add' ? 1 : -1;
    
    let target = new Date(start);
    target.setFullYear(target.getFullYear() + (years * sign));
    target.setMonth(target.getMonth() + (months * sign));
    
    // Days and Weeks
    const totalDaysOffset = (weeks * 7 + days) * sign;
    target.setDate(target.getDate() + totalDaysOffset);

    return target;
  }, [baseDate, operation, years, months, weeks, days]);

  const applyPreset = (offsetDays: number) => {
    setOperation('add');
    setYears(0);
    setMonths(0);
    setWeeks(0);
    setDays(offsetDays);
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
            <div className="bg-cyan-500 p-2 rounded-xl shadow-lg shadow-cyan-500/20">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
              Timeline <span className="text-lime-500">Dashboard</span>
            </h1>
          </div>
          <div className="w-20"></div>
        </div>

        {/* Tab Navigation */}
        <div className="flex p-1 bg-slate-200 dark:bg-slate-800 rounded-2xl mb-8 max-w-md mx-auto">
          <button
            onClick={() => handleTabChange('difference')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-black transition-all ${
              activeTab === 'difference' 
              ? 'bg-white dark:bg-slate-700 text-cyan-600 shadow-lg' 
              : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            <History className="w-4 h-4" />
            Difference
          </button>
          <button
            onClick={() => handleTabChange('add-subtract')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-black transition-all ${
              activeTab === 'add-subtract' 
              ? 'bg-white dark:bg-slate-700 text-lime-600 shadow-lg' 
              : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            <Plus className="w-4 h-4" />
            Add / Subtract
          </button>
        </div>

        {/* Content Area */}
        <div className={`transition-opacity duration-200 ${isAnimating ? 'opacity-0' : 'opacity-100'}`}>
          {activeTab === 'difference' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Inputs */}
              <div className="lg:col-span-5 space-y-6">
                <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800">
                  <div className="space-y-6">
                    <DateInput label="Start Date" value={startDate} onChange={setStartDate} />
                    <DateInput label="End Date" value={endDate} onChange={setEndDate} />
                    
                    <div className="space-y-4 pt-4">
                      <Toggle 
                        label="Include End Date" 
                        checked={includeEndDate} 
                        onChange={setIncludeEndDate} 
                        color="cyan"
                      />
                      <Toggle 
                        label="Exclude Weekends" 
                        checked={excludeWeekends} 
                        onChange={setExcludeWeekends} 
                        color="lime"
                        icon={<Briefcase className="w-4 h-4" />}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Results */}
              <div className="lg:col-span-7 space-y-6">
                {differenceResults && (
                  <>
                    {/* Primary Results */}
                    <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-10 shadow-xl border border-slate-100 dark:border-slate-800 relative overflow-hidden group">
                      <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                        <Clock className="w-32 h-32 text-cyan-500" />
                      </div>
                      
                      <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6">Time Span</h3>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        <ResultPill label="Years" value={differenceResults.years} />
                        <ResultPill label="Months" value={differenceResults.months} />
                        <ResultPill label="Weeks" value={differenceResults.weeks} />
                        <ResultPill label="Days" value={differenceResults.days} />
                      </div>

                      {excludeWeekends && (
                        <div className="mt-8 p-4 bg-lime-50 dark:bg-lime-900/20 rounded-2xl border border-lime-100 dark:border-lime-800 flex items-center justify-between">
                          <div className="flex items-center gap-3 text-lime-600 dark:text-lime-400 font-black text-sm">
                            <Briefcase className="w-5 h-5" />
                            Working Days
                          </div>
                          <span className="text-2xl font-black text-lime-600 dark:text-lime-400">{differenceResults.workingDays}</span>
                        </div>
                      )}
                    </div>

                    {/* Secondary Stats */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      <StatCard label="Total Days" value={differenceResults.totalDays.toLocaleString()} icon={<CalendarDays className="w-4 h-4" />} />
                      <StatCard label="Total Weeks" value={differenceResults.totalWeeks} icon={<Sparkles className="w-4 h-4" />} />
                      <StatCard label="Total Hours" value={differenceResults.totalHours} icon={<Clock className="w-4 h-4" />} />
                    </div>
                  </>
                )}
              </div>
            </div>
          ) : (
            <div className="max-w-2xl mx-auto space-y-8">
              <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-10 shadow-xl border border-slate-100 dark:border-slate-800">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                  <DateInput label="Starting Date" value={baseDate} onChange={setBaseDate} />
                  
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Operation</label>
                    <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl">
                      <button 
                        onClick={() => setOperation('add')}
                        className={`flex-1 py-3 rounded-xl flex items-center justify-center gap-2 font-black transition-all ${operation === 'add' ? 'bg-white dark:bg-slate-700 text-lime-500 shadow-md' : 'text-slate-400'}`}
                      >
                        <Plus className="w-4 h-4" /> Add
                      </button>
                      <button 
                        onClick={() => setOperation('subtract')}
                        className={`flex-1 py-3 rounded-xl flex items-center justify-center gap-2 font-black transition-all ${operation === 'subtract' ? 'bg-white dark:bg-slate-700 text-rose-500 shadow-md' : 'text-slate-400'}`}
                      >
                        <Minus className="w-4 h-4" /> Subtract
                      </button>
                    </div>
                  </div>
                </div>

                {/* Unit Inputs */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
                  <UnitInput label="Years" value={years} onChange={setYears} />
                  <UnitInput label="Months" value={months} onChange={setMonths} />
                  <UnitInput label="Weeks" value={weeks} onChange={setWeeks} />
                  <UnitInput label="Days" value={days} onChange={setDays} />
                </div>

                {/* Presets */}
                <div className="flex flex-wrap gap-3 mb-10">
                  <button onClick={() => applyPreset(30)} className="px-4 py-2 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-xs font-black text-slate-500 hover:border-cyan-500 hover:text-cyan-500 transition-all">+30 Days</button>
                  <button onClick={() => applyPreset(90)} className="px-4 py-2 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-xs font-black text-slate-500 hover:border-cyan-500 hover:text-cyan-500 transition-all">+90 Days</button>
                  <button onClick={() => { setOperation('add'); setYears(1); setMonths(0); setWeeks(0); setDays(0); }} className="px-4 py-2 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-xs font-black text-slate-500 hover:border-cyan-500 hover:text-cyan-500 transition-all">+1 Year</button>
                </div>

                {/* Target Result */}
                {targetDateResult && (
                  <div className="pt-10 border-t border-slate-100 dark:border-slate-800 text-center">
                    <span className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4 block">Target Date</span>
                    <div className="inline-block px-8 py-6 bg-lime-400/10 dark:bg-lime-400/5 rounded-[2rem] border-2 border-lime-400/20">
                      <h2 className="text-3xl md:text-4xl font-black text-lime-500 drop-shadow-[0_0_15px_rgba(50,255,126,0.3)]">
                        {targetDateResult.toLocaleDateString('en-US', { 
                          weekday: 'long', 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </h2>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function DateInput({ label, value, onChange }: { label: string, value: string, onChange: (v: string) => void }) {
  return (
    <div className="space-y-2">
      <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">{label}</label>
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-cyan-500 transition-colors">
          <CalendarDays className="w-5 h-5" />
        </div>
        <input 
          type="date" 
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-2xl pl-12 pr-4 py-4 focus:outline-none focus:border-cyan-500 transition-all font-bold text-slate-900 dark:text-white"
        />
      </div>
    </div>
  );
}

function UnitInput({ label, value, onChange }: { label: string, value: number, onChange: (v: number) => void }) {
  return (
    <div className="space-y-2">
      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">{label}</label>
      <input 
        type="number" 
        value={value}
        onChange={(e) => onChange(Math.max(0, parseInt(e.target.value) || 0))}
        className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-2xl px-4 py-4 focus:outline-none focus:border-cyan-500 transition-all font-black text-xl text-center"
      />
    </div>
  );
}

function Toggle({ label, checked, onChange, color, icon }: { label: string, checked: boolean, onChange: (v: boolean) => void, color: 'cyan' | 'lime', icon?: React.ReactNode }) {
  const activeClass = color === 'cyan' ? 'bg-cyan-500' : 'bg-lime-500';
  const borderClass = checked 
    ? (color === 'cyan' ? 'border-cyan-500 bg-cyan-50 dark:bg-cyan-900/20' : 'border-lime-500 bg-lime-50 dark:bg-lime-900/20')
    : 'border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800';
  const textClass = checked 
    ? (color === 'cyan' ? 'text-cyan-600 dark:text-cyan-400' : 'text-lime-600 dark:text-lime-400')
    : 'text-slate-500';

  return (
    <button 
      onClick={() => onChange(!checked)}
      className={`w-full flex items-center justify-between p-4 rounded-2xl border-2 transition-all ${borderClass} ${textClass}`}
    >
      <div className="flex items-center gap-3">
        {icon || <Calendar className="w-4 h-4" />}
        <span className="font-bold text-sm">{label}</span>
      </div>
      <div className={`w-10 h-6 rounded-full relative transition-colors ${checked ? activeClass : 'bg-slate-300 dark:bg-slate-600'}`}>
        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${checked ? 'left-5' : 'left-1'}`}></div>
      </div>
    </button>
  );
}

function ResultPill({ label, value }: { label: string, value: number }) {
  return (
    <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-4 text-center border border-slate-100 dark:border-slate-700">
      <div className="text-2xl font-black text-slate-900 dark:text-white">{value}</div>
      <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">{label}</div>
    </div>
  );
}

function StatCard({ label, value, icon }: { label: string, value: string, icon: React.ReactNode }) {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-800 shadow-lg">
      <div className="flex items-center gap-2 mb-2 text-slate-400">
        {icon}
        <span className="text-[10px] font-black uppercase tracking-widest">{label}</span>
      </div>
      <div className="text-xl font-black text-slate-900 dark:text-white">{value}</div>
    </div>
  );
}
