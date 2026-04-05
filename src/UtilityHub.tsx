import React, { useState } from 'react';
import { 
  ChevronLeft, 
  Search, 
  User, 
  Calendar, 
  Clock, 
  GraduationCap, 
  Shield, 
  Hash, 
  Youtube, 
  Type,
  ArrowRight,
  Zap,
  Sparkles
} from 'lucide-react';

interface UtilityCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  useCase: string;
  onClick?: () => void;
  comingSoon?: boolean;
}

const UtilityCard: React.FC<UtilityCardProps> = ({ title, description, icon, useCase, onClick, comingSoon }) => (
  <div className={`group relative bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-[2.5rem] p-8 border-2 transition-all duration-500 flex flex-col h-full ${
    comingSoon 
    ? 'border-slate-100 dark:border-slate-800 opacity-60 grayscale cursor-not-allowed' 
    : 'border-transparent hover:border-cyan-400 hover:shadow-2xl hover:shadow-cyan-400/10 cursor-pointer'
  }`}>
    <div className="flex items-start justify-between mb-6">
      <div className={`p-4 rounded-2xl transition-transform duration-500 group-hover:scale-110 ${
        comingSoon ? 'bg-slate-100 dark:bg-slate-800' : 'bg-gradient-to-br from-cyan-500 to-cyan-600 shadow-lg shadow-cyan-500/20'
      }`}>
        {React.cloneElement(icon as React.ReactElement, { 
          className: `w-6 h-6 ${comingSoon ? 'text-slate-400' : 'text-white'}` 
        })}
      </div>
      {comingSoon && (
        <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-[10px] font-black uppercase tracking-widest text-slate-500 rounded-full animate-pulse">
          Coming Soon
        </span>
      )}
    </div>

    <div className="mb-4">
      <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-cyan-500 mb-2">
        <Sparkles className="w-3 h-3" />
        {useCase}
      </span>
      <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2">{title}</h3>
      <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
        {description}
      </p>
    </div>

    <div className="mt-auto pt-6">
      <button 
        onClick={onClick}
        disabled={comingSoon}
        className={`w-full py-4 rounded-2xl font-black text-sm flex items-center justify-center gap-2 transition-all ${
          comingSoon
          ? 'bg-slate-100 dark:bg-slate-800 text-slate-400'
          : 'bg-gradient-to-r from-cyan-500 to-lime-400 hover:from-cyan-400 hover:to-lime-300 text-slate-900 shadow-lg shadow-cyan-500/10 hover:scale-[1.02] active:scale-[0.98]'
        }`}
      >
        {comingSoon ? 'Locked' : 'Launch Tool'}
        {!comingSoon && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
      </button>
    </div>
  </div>
);

export default function UtilityHub({ onBack, onNavigate }: { onBack: () => void, onNavigate: (page: string) => void }) {
  const [searchQuery, setSearchQuery] = useState('');

  const tools: { id: string; title: string; description: string; icon: React.ReactNode; useCase: string; tags: string[]; comingSoon?: boolean }[] = [
    {
      id: 'age',
      title: "Age Calculator",
      description: "Calculate your exact age down to the second and discover your next birthday milestones.",
      icon: <User />,
      useCase: "Life-timer Tracking",
      tags: ['age', 'birthday', 'time', 'life']
    },
    {
      id: 'date',
      title: "Date Calculator",
      description: "Find the duration between dates or add/subtract time with weekend exclusion support.",
      icon: <Calendar />,
      useCase: "Project Management",
      tags: ['date', 'duration', 'calendar', 'planning']
    },
    {
      id: 'time',
      title: "Time Calculator",
      description: "Add or subtract time durations and convert between hours, minutes, and seconds instantly.",
      icon: <Clock />,
      useCase: "Timesheet Utility",
      tags: ['time', 'clock', 'duration', 'conversion']
    },
    {
      id: 'gpa',
      title: "GPA Calculator",
      description: "Track your academic progress with term and cumulative GPA calculations on a 4.0 scale.",
      icon: <GraduationCap />,
      useCase: "Student Essential",
      tags: ['gpa', 'grades', 'school', 'academic']
    },
    {
      id: 'password',
      title: "Password Generator",
      description: "Generate cryptographically strong, random passwords with phonetic readouts for security.",
      icon: <Shield />,
      useCase: "Cybersecurity Tool",
      tags: ['password', 'security', 'crypto', 'vault']
    },
    {
      id: 'random',
      title: "Random Number Gen",
      description: "Generate batches of random numbers with no-duplicate mode for giveaways and research.",
      icon: <Hash />,
      useCase: "Batch Generation",
      tags: ['random', 'rng', 'number', 'giveaway']
    }
  ];

  const filteredTools = tools.filter(tool => 
    tool.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tool.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tool.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 relative font-inter overflow-hidden">
      {/* Mesh Gradient Background */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden opacity-40 dark:opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-cyan-400/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-lime-400/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header Navigation */}
        <div className="mb-16">
          <button 
            onClick={onBack}
            className="flex items-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors group mb-8"
          >
            <ChevronLeft className="w-5 h-5 mr-1 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </button>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-lime-400/10 rounded-full text-lime-600 dark:text-lime-400 text-xs font-black uppercase tracking-widest mb-4">
                <Zap className="w-3 h-3" />
                Utility Suite
              </div>
              <h1 className="text-5xl font-black tracking-tight text-slate-900 dark:text-white mb-4">
                Everyday <span className="text-cyan-500">Utilities</span>
              </h1>
              <p className="text-slate-500 dark:text-slate-400 text-lg leading-relaxed">
                From tracking time to securing your digital life, discover the Zesty tools that simplify your day. Versatile, fast, and built for efficiency.
              </p>
            </div>

            {/* Search Bar */}
            <div className="relative w-full md:w-96 group">
              <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                <Search className="w-5 h-5 text-slate-400 group-focus-within:text-cyan-500 transition-colors" />
              </div>
              <input 
                type="text" 
                placeholder="Search utilities (e.g. 'time', 'secure')..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 rounded-full pl-14 pr-6 py-5 focus:outline-none focus:border-cyan-500 focus:shadow-2xl focus:shadow-cyan-500/10 transition-all text-slate-900 dark:text-white font-medium shadow-xl shadow-slate-200/50 dark:shadow-none"
              />
            </div>
          </div>
        </div>

        {/* Utility Grid */}
        {filteredTools.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTools.map((tool) => (
              <UtilityCard 
                key={tool.id}
                title={tool.title}
                description={tool.description}
                icon={tool.icon}
                useCase={tool.useCase}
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
            <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-2">No utilities found</h3>
            <p className="text-slate-500 dark:text-slate-400">Try searching for something else, like "password" or "date".</p>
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
            Missing a tool? <button className="text-cyan-500 hover:underline">Suggest a utility</button> or explore our <button className="text-lime-500 hover:underline">Math Suite</button>.
          </p>
        </div>
      </div>
    </div>
  );
}
