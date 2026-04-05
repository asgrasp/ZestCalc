import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Home, 
  Car, 
  TrendingUp, 
  Target, 
  Clock, 
  Calendar, 
  ArrowRight, 
  Zap,
  DollarSign,
  ChevronRight,
  Sparkles
} from 'lucide-react';

interface Tool {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  badge?: string;
  isComingSoon?: boolean;
}

interface FinancialHubProps {
  onBack: () => void;
  onLaunchTool: (id: string) => void;
}

const financialTools: Tool[] = [
  {
    id: 'mortgage',
    title: 'Mortgage Calculator',
    description: 'Estimate your monthly mortgage payments, including taxes, insurance, and HOA fees.',
    icon: <Home className="w-6 h-6 text-lime-500" />,
    badge: 'Most Popular'
  },
  {
    id: 'autoloan',
    title: 'Auto Loan Calculator',
    description: 'Calculate monthly car payments with trade-ins, sales tax, and registration fees.',
    icon: <Car className="w-6 h-6 text-cyan-500" />,
    badge: 'Advanced Logic'
  },
  {
    id: 'investment',
    title: 'Investment & Compound Interest',
    description: 'Project your wealth growth over time with customizable compounding and contributions.',
    icon: <TrendingUp className="w-6 h-6 text-lime-500" />,
    badge: 'Wealth Tool'
  },
  {
    id: 'retirement',
    title: 'Retirement Planner',
    description: 'Ensure your nest egg lasts as long as you do with inflation-adjusted drawdown logic.',
    icon: <Target className="w-6 h-6 text-cyan-500" />,
    badge: 'Essential'
  },
  {
    id: 'amortization',
    title: 'Amortization Schedule',
    description: 'Visualize your path to becoming debt-free and see the impact of extra payments.',
    icon: <Clock className="w-6 h-6 text-lime-500" />,
    badge: 'Detailed'
  },
  {
    id: 'age',
    title: 'Age Calculator',
    description: 'Calculate your exact age in years, months, and days. Perfect for financial planning milestones.',
    icon: <Calendar className="w-6 h-6 text-cyan-500" />,
  }
];

export default function FinancialHub({ onBack, onLaunchTool }: FinancialHubProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTools = useMemo(() => {
    return financialTools.filter(tool => 
      tool.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900/50 relative overflow-hidden">
      {/* Grid Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] -z-10"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_800px_at_100%_200px,#32FF7E10,transparent)] -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-lime-400/10 dark:bg-lime-400/5 border border-lime-400/20 text-lime-600 dark:text-lime-400 font-bold text-sm mb-6 animate-bounce-slow">
            <Sparkles className="w-4 h-4" />
            Financial Suite
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
            Master Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-500 to-cyan-500">Money</span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-10">
            From mortgages to retirement, use our Zesty financial suite to plan your future with precision and speed.
          </p>

          {/* Quick Search */}
          <div className="max-w-md mx-auto relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-lime-400 to-cyan-400 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
            <div className="relative flex items-center bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 overflow-hidden px-4">
              <Search className="h-5 w-5 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search financial tools..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full py-4 pl-3 pr-4 text-lg bg-transparent border-none focus:outline-none focus:ring-0 text-slate-900 dark:text-slate-100 placeholder-slate-400"
              />
            </div>
          </div>
        </div>

        {/* Tool Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTools.map((tool) => (
            <div 
              key={tool.id}
              className={`group relative bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-100 dark:border-slate-700 shadow-sm transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 ${tool.isComingSoon ? 'opacity-75 grayscale-[0.5]' : ''}`}
            >
              {/* Zesty Border Glow */}
              <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-lime-400/30 transition-colors duration-500"></div>
              
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-2xl group-hover:scale-110 transition-transform duration-500 shadow-inner">
                    {tool.icon}
                  </div>
                  {tool.badge && (
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                      tool.isComingSoon 
                        ? 'bg-slate-100 dark:bg-slate-700 text-slate-500' 
                        : 'bg-lime-400/10 dark:bg-lime-400/5 text-lime-600 dark:text-lime-400 border border-lime-400/20'
                    }`}>
                      {tool.badge}
                    </span>
                  )}
                </div>

                <h3 className="text-2xl font-bold mb-3 group-hover:text-lime-600 dark:group-hover:text-lime-400 transition-colors">
                  {tool.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed line-clamp-3">
                  {tool.description}
                </p>

                {!tool.isComingSoon ? (
                  <button 
                    onClick={() => onLaunchTool(tool.id)}
                    className="w-full py-4 px-6 rounded-xl font-bold text-white bg-slate-900 dark:bg-slate-700 group-hover:bg-gradient-to-r group-hover:from-cyan-500 group-hover:to-lime-500 transition-all duration-500 flex items-center justify-center gap-2 shadow-lg group-hover:shadow-lime-500/25"
                  >
                    Launch Tool
                    <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                ) : (
                  <div className="w-full py-4 px-6 rounded-xl font-bold text-slate-400 bg-slate-100 dark:bg-slate-900/50 text-center cursor-not-allowed">
                    Coming Soon
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredTools.length === 0 && (
          <div className="text-center py-20">
            <div className="bg-slate-100 dark:bg-slate-800 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-10 h-10 text-slate-400" />
            </div>
            <h3 className="text-2xl font-bold mb-2">No tools found</h3>
            <p className="text-slate-600 dark:text-slate-400">
              We couldn't find any financial tools matching "{searchQuery}".
            </p>
            <button 
              onClick={() => setSearchQuery('')}
              className="mt-6 text-lime-600 dark:text-lime-400 font-bold hover:underline"
            >
              Clear search
            </button>
          </div>
        )}

        {/* Back Link */}
        <div className="mt-20 text-center">
          <button 
            onClick={onBack}
            className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 font-bold transition-colors"
          >
            <ArrowRight className="w-5 h-5 rotate-180" />
            Back to All Categories
          </button>
        </div>
      </div>
    </div>
  );
}
