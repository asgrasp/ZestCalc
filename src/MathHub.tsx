import React, { useState } from 'react';
import { 
  ChevronLeft, 
  Search, 
  Percent, 
  Divide, 
  Triangle, 
  BarChart3, 
  Shuffle, 
  Calculator, 
  GraduationCap,
  ArrowRight,
  Sparkles
} from 'lucide-react';

interface ToolCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  fact: string;
  onClick?: () => void;
  comingSoon?: boolean;
}

const ToolCard: React.FC<ToolCardProps> = ({ title, description, icon, fact, onClick, comingSoon }) => (
  <div className={`group relative bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-[2.5rem] p-8 border-2 transition-all duration-500 flex flex-col h-full ${
    comingSoon 
    ? 'border-slate-100 dark:border-slate-800 opacity-60 grayscale cursor-not-allowed' 
    : 'border-transparent hover:border-lime-400 hover:shadow-2xl hover:shadow-lime-400/10 cursor-pointer'
  }`}>
    <div className="flex items-start justify-between mb-6">
      <div className={`p-4 rounded-2xl transition-transform duration-500 group-hover:scale-110 ${
        comingSoon ? 'bg-slate-100 dark:bg-slate-800' : 'bg-cyan-500 shadow-lg shadow-cyan-500/20'
      }`}>
        {icon}
      </div>
      {comingSoon && (
        <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-[10px] font-black uppercase tracking-widest text-slate-500 rounded-full animate-pulse">
          Coming Soon
        </span>
      )}
    </div>

    <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2">{title}</h3>
    <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-6 flex-grow">
      {description}
    </p>

    <div className="mt-auto space-y-6">
      <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400">
        <Sparkles className="w-3 h-3 text-lime-500" />
        {fact}
      </div>
      
      <button 
        onClick={onClick}
        disabled={comingSoon}
        className={`w-full py-4 rounded-2xl font-black text-sm flex items-center justify-center gap-2 transition-all ${
          comingSoon
          ? 'bg-slate-100 dark:bg-slate-800 text-slate-400'
          : 'bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-400 hover:to-lime-400 text-white shadow-lg shadow-cyan-500/20 group-hover:shadow-lime-400/20'
        }`}
      >
        {comingSoon ? 'Locked' : 'Open Lab'}
        {!comingSoon && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
      </button>
    </div>
  </div>
);

export default function MathHub({ onBack, onNavigate }: { onBack: () => void, onNavigate: (page: string) => void }) {
  const [searchQuery, setSearchQuery] = useState('');

  const tools: { id: string; title: string; description: string; icon: React.ReactNode; fact: string; tags: string[]; comingSoon?: boolean }[] = [
    {
      id: 'percentage',
      title: "Percentage Calculator",
      description: "Solve basic percentages, percentage change, and reverse calculations with Zesty speed.",
      icon: <Percent />,
      fact: "Real-time computation",
      tags: ['percent', 'discount', 'change', 'math']
    },
    {
      id: 'fraction',
      title: "Fraction Calculator",
      description: "Add, subtract, multiply, and divide fractions. Supports mixed numbers and shows full steps.",
      icon: <Divide />,
      fact: "Step-by-step logic",
      tags: ['fraction', 'divide', 'mixed', 'math']
    },
    {
      id: 'triangle',
      title: "Triangle Calculator",
      description: "Solve any triangle using SSS, SAS, ASA, or AAS. Includes live SVG visualization.",
      icon: <Triangle />,
      fact: "Supports SSS, SAS, ASA",
      tags: ['triangle', 'geometry', 'angle', 'side', 'math']
    },
    {
      id: 'sd',
      title: "Standard Deviation",
      description: "Calculate population and sample statistics with live normal distribution curves.",
      icon: <BarChart3 />,
      fact: "Population & Sample logic",
      tags: ['statistics', 'sd', 'mean', 'variance', 'math']
    },
    {
      id: 'random',
      title: "Random Number Gen",
      description: "Generate batches of random numbers with no-duplicate mode and slot machine effects.",
      icon: <Shuffle />,
      fact: "Batch generator mode",
      tags: ['random', 'rng', 'shuffle', 'math']
    }
  ];

  const filteredTools = tools.filter(tool => 
    tool.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tool.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tool.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 relative font-inter overflow-hidden">
      {/* Blueprint Grid Background */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.05]" 
           style={{ backgroundImage: 'radial-gradient(#0FB9B1 1px, transparent 1px)', backgroundSize: '30px 30px' }}>
      </div>
      <div className="absolute inset-0 pointer-events-none opacity-[0.02] dark:opacity-[0.03]" 
           style={{ backgroundImage: 'linear-gradient(#0FB9B1 1px, transparent 1px), linear-gradient(90deg, #0FB9B1 1px, transparent 1px)', backgroundSize: '150px 150px' }}>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header Navigation */}
        <div className="mb-12">
          <button 
            onClick={onBack}
            className="flex items-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors group mb-8"
          >
            <ChevronLeft className="w-5 h-5 mr-1 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </button>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 rounded-full text-cyan-600 dark:text-cyan-400 text-xs font-black uppercase tracking-widest mb-4">
                <Calculator className="w-3 h-3" />
                Math & Science Suite
              </div>
              <h1 className="text-5xl font-black tracking-tight text-slate-900 dark:text-white mb-4">
                Precision <span className="text-lime-500">Math & Science</span>
              </h1>
              <p className="text-slate-500 dark:text-slate-400 text-lg leading-relaxed">
                From geometry to statistics, solve complex problems with our Zesty, high-speed calculation suite. Designed for students, engineers, and data enthusiasts.
              </p>
            </div>

            {/* Search Bar */}
            <div className="relative w-full md:w-96 group">
              <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                <Search className="w-5 h-5 text-slate-400 group-focus-within:text-cyan-500 transition-colors" />
              </div>
              <input 
                type="text" 
                placeholder="Search tools (e.g. 'angle', 'stats')..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 rounded-full pl-14 pr-6 py-5 focus:outline-none focus:border-cyan-500 focus:shadow-2xl focus:shadow-cyan-500/10 transition-all text-slate-900 dark:text-white font-medium shadow-xl shadow-slate-200/50 dark:shadow-none"
              />
            </div>
          </div>
        </div>

        {/* Lab Grid */}
        {filteredTools.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTools.map((tool) => (
              <ToolCard 
                key={tool.id}
                title={tool.title}
                description={tool.description}
                icon={tool.icon}
                fact={tool.fact}
                comingSoon={tool.comingSoon}
                onClick={() => onNavigate(tool.id)}
              />
            ))}
          </div>
        ) : (
          <div className="py-24 text-center">
            <div className="inline-flex p-6 bg-slate-100 dark:bg-slate-900 rounded-full mb-6">
              <Search className="w-12 h-12 text-slate-300" />
            </div>
            <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-2">No tools found</h3>
            <p className="text-slate-500 dark:text-slate-400">Try searching for something else, like "percent" or "triangle".</p>
            <button 
              onClick={() => setSearchQuery('')}
              className="mt-6 text-cyan-500 font-bold hover:underline"
            >
              Clear search
            </button>
          </div>
        )}

        {/* Footer Note */}
        <div className="mt-24 pt-12 border-t border-slate-100 dark:border-slate-800 text-center">
          <p className="text-slate-400 text-sm font-medium">
            Need a specific calculator? <button className="text-cyan-500 hover:underline">Request a tool</button> or check out our <button className="text-lime-500 hover:underline">Financial Suite</button>.
          </p>
        </div>
      </div>
    </div>
  );
}
