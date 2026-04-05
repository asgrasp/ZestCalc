import React, { useState, useMemo } from 'react';
import { 
  ChevronLeft, 
  Plus, 
  X, 
  GraduationCap, 
  BookOpen, 
  TrendingUp, 
  Target, 
  Award,
  Info,
  History
} from 'lucide-react';

interface Course {
  id: string;
  name: string;
  grade: string;
  credits: string;
}

const GRADE_SCALE: Record<string, number> = {
  'A': 4.0,
  'A-': 3.7,
  'B+': 3.3,
  'B': 3.0,
  'B-': 2.7,
  'C+': 2.3,
  'C': 2.0,
  'C-': 1.7,
  'D+': 1.3,
  'D': 1.0,
  'F': 0.0
};

export default function GpaCalculator({ onBack }: { onBack: () => void }) {
  const [courses, setCourses] = useState<Course[]>([
    { id: '1', name: '', grade: 'A', credits: '3' },
    { id: '2', name: '', grade: 'B+', credits: '3' },
  ]);

  const [includePrior, setIncludePrior] = useState(false);
  const [priorGpa, setPriorGpa] = useState<string>('');
  const [priorCredits, setPriorCredits] = useState<string>('');
  const [targetGpa, setTargetGpa] = useState<string>('3.5');

  const addCourse = () => {
    setCourses([...courses, { id: Math.random().toString(36).substr(2, 9), name: '', grade: 'A', credits: '3' }]);
  };

  const removeCourse = (id: string) => {
    if (courses.length > 1) {
      setCourses(courses.filter(c => c.id !== id));
    }
  };

  const updateCourse = (id: string, field: keyof Course, value: string) => {
    setCourses(courses.map(c => c.id === id ? { ...c, [field]: value } : c));
  };

  const stats = useMemo(() => {
    let totalPoints = 0;
    let totalCredits = 0;

    courses.forEach(course => {
      const credits = parseFloat(course.credits) || 0;
      const gradeValue = GRADE_SCALE[course.grade] || 0;
      totalPoints += gradeValue * credits;
      totalCredits += credits;
    });

    const termGpa = totalCredits > 0 ? totalPoints / totalCredits : 0;

    let cumulativeGpa = termGpa;
    let cumulativeCredits = totalCredits;

    if (includePrior) {
      const pGpa = parseFloat(priorGpa) || 0;
      const pCredits = parseFloat(priorCredits) || 0;
      const pPoints = pGpa * pCredits;
      
      const combinedPoints = totalPoints + pPoints;
      const combinedCredits = totalCredits + pCredits;
      
      cumulativeCredits = combinedCredits;
      cumulativeGpa = combinedCredits > 0 ? combinedPoints / combinedCredits : 0;
    }

    return {
      termGpa,
      totalCredits,
      cumulativeGpa,
      cumulativeCredits
    };
  }, [courses, includePrior, priorGpa, priorCredits]);

  const targetAnalysis = useMemo(() => {
    const target = parseFloat(targetGpa) || 0;
    if (target <= 0 || target > 4.0) return null;

    // We assume the user wants to know what they need in the CURRENT courses to reach the target
    // Or if they are planning FUTURE credits. Let's assume they want to know what they need in REMAINING credits.
    // For simplicity, let's say they have "X" more credits to take.
    const remainingCredits = 15; // Assumption for a typical semester
    
    const currentPoints = stats.cumulativeGpa * stats.cumulativeCredits;
    const totalNeededPoints = target * (stats.cumulativeCredits + remainingCredits);
    const neededFromRemaining = totalNeededPoints - currentPoints;
    const requiredAvg = neededFromRemaining / remainingCredits;

    let gradeSuggestion = "N/A";
    if (requiredAvg <= 0) gradeSuggestion = "Already achieved!";
    else if (requiredAvg > 4.0) gradeSuggestion = "Mathematically impossible this term";
    else {
      const grades = Object.entries(GRADE_SCALE).sort((a, b) => a[1] - b[1]);
      const suggestion = grades.find(([_, val]) => val >= requiredAvg);
      gradeSuggestion = suggestion ? suggestion[0] : "A";
    }

    return {
      requiredAvg,
      gradeSuggestion,
      remainingCredits
    };
  }, [stats, targetGpa]);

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
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
              Student <span className="text-lime-500">Dashboard</span>
            </h1>
          </div>
          <div className="w-20"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Course Manager */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <BookOpen className="w-5 h-5 text-cyan-500" />
                  <h2 className="text-xs font-black uppercase tracking-widest text-slate-400">Course Manager</h2>
                </div>
                <button 
                  onClick={addCourse}
                  className="flex items-center gap-2 px-4 py-2 bg-cyan-500 hover:bg-cyan-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-lg shadow-cyan-500/20"
                >
                  <Plus className="w-3 h-3" />
                  Add Course
                </button>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-12 gap-4 px-2 mb-2">
                  <div className="col-span-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Course Name</div>
                  <div className="col-span-3 text-[10px] font-black uppercase tracking-widest text-slate-400">Grade</div>
                  <div className="col-span-2 text-[10px] font-black uppercase tracking-widest text-slate-400">Credits</div>
                  <div className="col-span-1"></div>
                </div>

                {courses.map((course) => (
                  <div key={course.id} className="grid grid-cols-12 gap-4 items-center animate-slide-in">
                    <div className="col-span-6">
                      <input 
                        type="text" 
                        placeholder="e.g. Calculus I"
                        value={course.name}
                        onChange={(e) => updateCourse(course.id, 'name', e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-500 transition-all font-bold text-sm"
                      />
                    </div>
                    <div className="col-span-3">
                      <select 
                        value={course.grade}
                        onChange={(e) => updateCourse(course.id, 'grade', e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-500 transition-all font-bold text-sm appearance-none"
                      >
                        {Object.keys(GRADE_SCALE).map(g => (
                          <option key={g} value={g}>{g}</option>
                        ))}
                      </select>
                    </div>
                    <div className="col-span-2">
                      <input 
                        type="number" 
                        value={course.credits}
                        onChange={(e) => updateCourse(course.id, 'credits', e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-500 transition-all font-bold text-sm text-center"
                      />
                    </div>
                    <div className="col-span-1 flex justify-center">
                      <button 
                        onClick={() => removeCourse(course.id)}
                        className="p-2 text-slate-300 hover:text-rose-500 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Cumulative Section */}
              <div className="mt-10 pt-8 border-t border-slate-100 dark:border-slate-800">
                <button 
                  onClick={() => setIncludePrior(!includePrior)}
                  className="flex items-center gap-3 mb-6 group"
                >
                  <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${includePrior ? 'bg-cyan-500 border-cyan-500' : 'border-slate-200 dark:border-slate-700'}`}>
                    {includePrior && <Plus className="w-3 h-3 text-white" />}
                  </div>
                  <span className="text-xs font-black uppercase tracking-widest text-slate-500 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">Include Prior GPA / Credits</span>
                </button>

                {includePrior && (
                  <div className="grid grid-cols-2 gap-6 animate-fade-in">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Prior Cumulative GPA</label>
                      <input 
                        type="number" 
                        step="0.01"
                        value={priorGpa}
                        onChange={(e) => setPriorGpa(e.target.value)}
                        placeholder="0.00"
                        className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-500 transition-all font-bold text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Prior Total Credits</label>
                      <input 
                        type="number" 
                        value={priorCredits}
                        onChange={(e) => setPriorCredits(e.target.value)}
                        placeholder="0"
                        className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-500 transition-all font-bold text-sm"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right: Live GPA Stats */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-10 shadow-2xl border border-slate-100 dark:border-slate-800 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                <TrendingUp className="w-32 h-32 text-lime-500" />
              </div>
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-8">
                  <span className="text-xs font-black uppercase tracking-widest text-slate-400">Live GPA Stats</span>
                  <div className="px-3 py-1 bg-cyan-500/10 rounded-full text-[10px] font-black text-cyan-500 uppercase tracking-widest">
                    {stats.totalCredits} Credits
                  </div>
                </div>

                <div className="text-center mb-10">
                  <h2 className="text-8xl font-black text-lime-400 drop-shadow-[0_0_20px_rgba(50,255,126,0.3)] mb-2">
                    {stats.termGpa.toFixed(2)}
                  </h2>
                  <p className="text-xs font-black uppercase tracking-widest text-slate-400">Current Term GPA</p>
                </div>

                {/* Progress Bar */}
                <div className="space-y-2 mb-10">
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-400">
                    <span>0.0</span>
                    <span>Scale 4.0</span>
                  </div>
                  <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden p-1">
                    <div 
                      className="h-full bg-gradient-to-r from-cyan-500 to-lime-400 rounded-full transition-all duration-500 shadow-[0_0_10px_rgba(50,255,126,0.5)]"
                      style={{ width: `${(stats.termGpa / 4) * 100}%` }}
                    ></div>
                  </div>
                </div>

                {includePrior && (
                  <div className="pt-8 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
                    <div className="space-y-1">
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Cumulative GPA</span>
                      <div className="text-2xl font-black text-slate-900 dark:text-white">{stats.cumulativeGpa.toFixed(2)}</div>
                    </div>
                    <div className="text-right space-y-1">
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Total Credits</span>
                      <div className="text-2xl font-black text-slate-900 dark:text-white">{stats.cumulativeCredits}</div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Target GPA Feature */}
            <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-xl relative overflow-hidden">
              <div className="absolute -right-4 -top-4 opacity-10">
                <Target className="w-24 h-24" />
              </div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <Award className="w-5 h-5 text-lime-400" />
                  <h3 className="text-xs font-black uppercase tracking-widest text-slate-400">Goal Setter</h3>
                </div>

                <div className="flex items-center gap-4 mb-8">
                  <span className="text-sm font-bold text-slate-300">I want a GPA of</span>
                  <input 
                    type="number" 
                    step="0.1"
                    value={targetGpa}
                    onChange={(e) => setTargetGpa(e.target.value)}
                    className="w-24 bg-slate-800 border-2 border-slate-700 rounded-xl px-3 py-2 focus:outline-none focus:border-lime-400 transition-all font-black text-center text-lime-400"
                  />
                </div>

                {targetAnalysis && (
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                    <p className="text-sm leading-relaxed text-slate-300">
                      To reach your goal, you need an average of <span className="text-lime-400 font-black">[{targetAnalysis.gradeSuggestion}]</span> in your remaining <span className="font-black text-white">{targetAnalysis.remainingCredits}</span> credits.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Info Card */}
            <div className="bg-cyan-500 rounded-[2rem] p-6 text-white flex gap-4 items-start shadow-lg shadow-cyan-500/20">
              <Info className="w-5 h-5 shrink-0 mt-1" />
              <div>
                <h4 className="font-black text-xs uppercase tracking-widest mb-1">Scale Info</h4>
                <p className="text-xs opacity-90 leading-relaxed">
                  This calculator uses the standard 4.0 scale where an A is 4.0, B is 3.0, etc. Check with your institution for specific weighted scales.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes slide-in {
          from { opacity: 0; transform: translateX(-10px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .animate-slide-in {
          animation: slide-in 0.3s ease-out forwards;
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
        }
      `}} />
    </div>
  );
}
