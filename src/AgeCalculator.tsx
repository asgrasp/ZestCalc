import { useState, useEffect } from 'react';
import { ArrowLeft, Calendar, Clock, Share2, CheckCircle2, Gift } from 'lucide-react';

interface AgeCalculatorProps {
  onBack: () => void;
}

interface AgeResults {
  years: number;
  months: number;
  days: number;
  totalMonths: number;
  totalWeeks: number;
  totalDays: number;
  totalHours: number;
  totalMinutes: number;
  daysToNextBirthday: number;
}

export default function AgeCalculator({ onBack }: AgeCalculatorProps) {
  const [dob, setDob] = useState<string>('');
  const [targetDate, setTargetDate] = useState<string>('');
  const [results, setResults] = useState<AgeResults | null>(null);
  const [copied, setCopied] = useState(false);

  // Set default target date to today
  useEffect(() => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    setTargetDate(`${yyyy}-${mm}-${dd}`);
  }, []);

  const calculateAge = () => {
    if (!dob || !targetDate) return;

    // Parse dates as local midnight to avoid timezone shifts
    const [bYear, bMonth, bDay] = dob.split('-').map(Number);
    const [tYear, tMonth, tDay] = targetDate.split('-').map(Number);

    const d1 = new Date(bYear, bMonth - 1, bDay);
    const d2 = new Date(tYear, tMonth - 1, tDay);

    if (d2 < d1) {
      alert("Target date must be after Date of Birth.");
      return;
    }

    // Calculate exact years, months, days
    let years = d2.getFullYear() - d1.getFullYear();
    let months = d2.getMonth() - d1.getMonth();
    let days = d2.getDate() - d1.getDate();

    if (days < 0) {
      months--;
      // Get days in the previous month
      const prevMonth = new Date(d2.getFullYear(), d2.getMonth(), 0);
      days += prevMonth.getDate();
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    // Calculate totals
    const diffTime = d2.getTime() - d1.getTime();
    const totalDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const totalWeeks = Math.floor(totalDays / 7);
    const totalMonths = years * 12 + months;
    const totalHours = totalDays * 24;
    const totalMinutes = totalHours * 60;

    // Calculate next birthday
    let nextBday = new Date(d2.getFullYear(), d1.getMonth(), d1.getDate());
    if (nextBday < d2) {
      nextBday.setFullYear(d2.getFullYear() + 1);
    }
    const daysToNextBirthday = Math.ceil((nextBday.getTime() - d2.getTime()) / (1000 * 60 * 60 * 24));

    setResults({
      years,
      months,
      days,
      totalMonths,
      totalWeeks,
      totalDays,
      totalHours,
      totalMinutes,
      daysToNextBirthday
    });
    setCopied(false);
  };

  const handleShare = () => {
    if (!results) return;
    const text = `I am exactly ${results.years} Years, ${results.months} Months, and ${results.days} Days old! Calculated via ZestCalc.`;
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button 
        onClick={onBack}
        className="flex items-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 transition-colors mb-8 font-medium"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Tools
      </button>

      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
          Age <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-500 to-cyan-500">Calculator</span>
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400">
          Find out exactly how old you are in years, months, days, and even minutes.
        </p>
      </div>

      {/* Calculator Card */}
      <div className="relative group max-w-2xl mx-auto mb-12">
        <div className="absolute -inset-1 bg-gradient-to-r from-lime-400 to-cyan-400 rounded-3xl blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
        <div className="relative bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-6 sm:p-10 border border-slate-100 dark:border-slate-700">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Date of Birth */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Date of Birth
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Calendar className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="date"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-lime-400 focus:border-lime-400 transition-all text-lg font-medium text-slate-900 dark:text-slate-100"
                />
              </div>
            </div>

            {/* Target Date */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Age at the Date of
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Clock className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="date"
                  value={targetDate}
                  onChange={(e) => setTargetDate(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-lime-400 focus:border-lime-400 transition-all text-lg font-medium text-slate-900 dark:text-slate-100"
                />
              </div>
            </div>
          </div>

          <button
            onClick={calculateAge}
            className="w-full py-4 bg-lime-400 hover:bg-lime-500 text-slate-900 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(132,204,22,0.4)] hover:shadow-[0_0_30px_rgba(132,204,22,0.6)]"
          >
            Calculate Age
          </button>
        </div>
      </div>

      {/* Results Section */}
      {results && (
        <div className="max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700">
          {/* Primary Result Card */}
          <div className="bg-slate-900 text-white rounded-3xl shadow-2xl p-8 sm:p-12 mb-8 text-center relative overflow-hidden group">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-lime-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-700"></div>
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-700"></div>
            
            <div className="relative z-10">
              <h2 className="text-slate-400 font-medium mb-4 text-lg uppercase tracking-wider">Your Exact Age</h2>
              <div className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tighter mb-8 text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-300">
                {results.years} <span className="text-2xl sm:text-3xl text-slate-400 font-bold">Years,</span> {results.months} <span className="text-2xl sm:text-3xl text-slate-400 font-bold">Months,</span> {results.days} <span className="text-2xl sm:text-3xl text-slate-400 font-bold">Days</span>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <div className="inline-flex items-center bg-slate-800/80 backdrop-blur-sm border border-slate-700 rounded-full px-6 py-3">
                  <Gift className="w-5 h-5 text-lime-400 mr-3" />
                  <span className="text-slate-300 font-medium">
                    <strong className="text-white text-lg">{results.daysToNextBirthday}</strong> days until next birthday
                  </span>
                </div>
                
                <button 
                  onClick={handleShare}
                  className="inline-flex items-center justify-center bg-white text-slate-900 hover:bg-slate-100 rounded-full px-6 py-3 font-semibold transition-colors"
                >
                  {copied ? (
                    <>
                      <CheckCircle2 className="w-5 h-5 mr-2 text-lime-600" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Share2 className="w-5 h-5 mr-2" />
                      Share Result
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Zesty Stats Grid */}
          <h3 className="text-2xl font-bold text-center mb-6">Zesty Stats Breakdown</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-100 dark:border-slate-700 text-center hover:shadow-lg hover:-translate-y-1 transition-all">
              <div className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-2">Total Months</div>
              <div className="text-3xl font-bold text-slate-900 dark:text-slate-100">{results.totalMonths.toLocaleString()}</div>
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-100 dark:border-slate-700 text-center hover:shadow-lg hover:-translate-y-1 transition-all">
              <div className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-2">Total Weeks</div>
              <div className="text-3xl font-bold text-slate-900 dark:text-slate-100">{results.totalWeeks.toLocaleString()}</div>
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-100 dark:border-slate-700 text-center hover:shadow-lg hover:-translate-y-1 transition-all">
              <div className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-2">Total Days</div>
              <div className="text-3xl font-bold text-slate-900 dark:text-slate-100">{results.totalDays.toLocaleString()}</div>
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-100 dark:border-slate-700 text-center hover:shadow-lg hover:-translate-y-1 transition-all">
              <div className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-2">Total Hours</div>
              <div className="text-3xl font-bold text-slate-900 dark:text-slate-100">{results.totalHours.toLocaleString()}</div>
            </div>
            <div className="col-span-2 md:col-span-4 bg-gradient-to-r from-lime-400/10 to-cyan-400/10 dark:from-lime-400/5 dark:to-cyan-400/5 rounded-2xl p-6 border border-lime-200 dark:border-lime-900/30 text-center hover:shadow-lg hover:-translate-y-1 transition-all">
              <div className="text-slate-600 dark:text-slate-400 text-sm font-medium mb-2">Total Minutes Lived</div>
              <div className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-lime-600 to-cyan-600 dark:from-lime-400 dark:to-cyan-400">
                {results.totalMinutes.toLocaleString()}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
