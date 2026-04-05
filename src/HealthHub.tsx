import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Activity, 
  Flame, 
  Dumbbell, 
  Zap, 
  Target, 
  Clock, 
  ArrowRight, 
  Sparkles,
  ChevronRight,
  Info
} from 'lucide-react';

interface Tool {
  id: string;
  title: string;
  description: string;
  icon: any;
  fact: string;
  isComingSoon?: boolean;
}

const healthTools: Tool[] = [
  {
    id: 'bmi',
    title: 'BMI Calculator',
    description: 'Calculate your Body Mass Index to see if you are within a healthy weight range for your height.',
    icon: Activity,
    fact: 'Standard health metric for adults.'
  },
  {
    id: 'calorie',
    title: 'Calorie Calculator',
    description: 'Determine your Total Daily Energy Expenditure (TDEE) based on your activity level and goals.',
    icon: Flame,
    fact: 'Uses Mifflin-St Jeor formula.'
  },
  {
    id: 'bodyfat',
    title: 'Body Fat Calculator',
    description: 'Estimate your body fat percentage using the U.S. Navy circumference method.',
    icon: Dumbbell,
    fact: 'High-precision composition analysis.'
  },
  {
    id: 'bmr',
    title: 'BMR Calculator',
    description: 'Find your Basal Metabolic Rate—the calories your body burns at complete rest.',
    icon: Zap,
    fact: 'Essential for metabolic planning.'
  },
  {
    id: 'idealweight',
    title: 'Ideal Weight Calculator',
    description: 'Discover your scientific ideal weight range using four major medical formulas.',
    icon: Target,
    fact: 'Consensus of 4 major formulas.'
  },
  {
    id: 'age',
    title: 'Age Calculator',
    description: 'Track your precise time-of-life down to the minute and see upcoming milestones.',
    icon: Clock,
    fact: 'Precise time-of-life tracker.'
  }
];

interface HealthHubProps {
  onSelectTool: (id: string) => void;
  onBack: () => void;
}

export default function HealthHub({ onSelectTool, onBack }: HealthHubProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTools = useMemo(() => {
    return healthTools.filter(tool => 
      tool.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 relative overflow-hidden">
      {/* Wellness Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-cyan-400/10 dark:bg-cyan-400/5 rounded-full blur-[100px]"></div>
        <div className="absolute top-1/2 -right-24 w-96 h-96 bg-lime-400/10 dark:bg-lime-400/5 rounded-full blur-[100px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        
        {/* Hero Section */}
        <div className="text-center mb-16">
          <button 
            onClick={onBack}
            className="inline-flex items-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 transition-colors mb-8 font-medium group"
          >
            <ChevronRight className="w-4 h-4 mr-1 rotate-180 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </button>
          
          <h1 className="text-5xl md:text-6xl font-black tracking-tight mb-6 text-slate-900 dark:text-white">
            Health & <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-lime-500">Vitality</span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Track your body metrics and plan your fitness journey with our scientifically-backed Zesty tools.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-16">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-slate-400 group-focus-within:text-cyan-500 transition-colors" />
            </div>
            <input
              type="text"
              placeholder="Search health tools (e.g., 'BMR', 'Weight')..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-12 pr-5 py-5 bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 rounded-full text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-cyan-500/10 focus:border-cyan-500 transition-all shadow-xl shadow-slate-200/50 dark:shadow-none"
            />
          </div>
        </div>

        {/* Tool Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTools.map((tool) => (
            <div 
              key={tool.id}
              className={`group relative bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-2 rounded-[2.5rem] p-8 transition-all duration-500 flex flex-col h-full ${
                tool.isComingSoon 
                  ? 'border-slate-100 dark:border-slate-800 opacity-80' 
                  : 'border-slate-50 dark:border-slate-800 hover:border-cyan-400 dark:hover:border-cyan-500 hover:shadow-2xl hover:-translate-y-2'
              }`}
            >
              {/* Icon & Title */}
              <div className="flex items-start justify-between mb-6">
                <div className={`p-4 rounded-2xl transition-colors duration-500 ${
                  tool.isComingSoon 
                    ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 animate-pulse' 
                    : 'bg-cyan-50 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400 group-hover:bg-cyan-500 group-hover:text-white'
                }`}>
                  <tool.icon className="w-8 h-8" />
                </div>
                {tool.isComingSoon && (
                  <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-500 text-[10px] font-black uppercase tracking-widest rounded-full">
                    Coming Soon
                  </span>
                )}
              </div>

              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                {tool.title}
              </h3>
              
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-8 flex-grow">
                {tool.description}
              </p>

              {/* Quick Fact */}
              <div className="flex items-center gap-2 mb-8 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-700/50">
                <Info className="w-4 h-4 text-cyan-500" />
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  {tool.fact}
                </span>
              </div>

              {/* Action Button */}
              {!tool.isComingSoon ? (
                <button 
                  onClick={() => onSelectTool(tool.id)}
                  className="w-full py-4 px-6 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-2xl flex items-center justify-center gap-2 group/btn hover:scale-105 active:scale-95 transition-all shadow-lg hover:shadow-cyan-500/20"
                >
                  Start Tracking
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              ) : (
                <div className="w-full py-4 px-6 bg-slate-100 dark:bg-slate-800 text-slate-400 font-bold rounded-2xl flex items-center justify-center gap-2 cursor-not-allowed">
                  Notify Me
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredTools.length === 0 && (searchQuery !== '') && (
          <div className="text-center py-20">
            <div className="bg-slate-100 dark:bg-slate-900 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">No tools found</h3>
            <p className="text-slate-500 dark:text-slate-400">We couldn't find any health tools matching "{searchQuery}"</p>
            <button 
              onClick={() => setSearchQuery('')}
              className="mt-6 text-cyan-500 font-bold hover:underline"
            >
              Clear search
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
