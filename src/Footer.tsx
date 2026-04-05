import React from 'react';
import { ArrowUp, Zap } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: { onNavigate: (page: string) => void }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 pt-16 pb-8 font-inter">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6 cursor-pointer" onClick={() => onNavigate('home')}>
              <div className="w-8 h-8 bg-lime-400 dark:bg-lime-500 rounded-lg flex items-center justify-center shadow-lg shadow-lime-400/20">
                <Zap className="w-5 h-5 text-slate-900" />
              </div>
              <span className="text-xl font-black tracking-tighter text-slate-900 dark:text-white">
                Zest<span className="text-cyan-500">Calc</span>
              </span>
            </div>
            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-6">
              Fast. Fresh. Accurate. The ultimate suite of high-end utility tools for your digital life.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-slate-900 dark:text-white mb-6">Explore</h4>
            <ul className="space-y-4">
              <li><button onClick={() => onNavigate('home')} className="text-sm text-slate-500 dark:text-slate-400 hover:text-cyan-500 transition-colors">Home</button></li>
              <li><button onClick={() => onNavigate('financial-hub')} className="text-sm text-slate-500 dark:text-slate-400 hover:text-cyan-500 transition-colors">Financial Hub</button></li>
              <li><button onClick={() => onNavigate('health-hub')} className="text-sm text-slate-500 dark:text-slate-400 hover:text-cyan-500 transition-colors">Health Hub</button></li>
              <li><button onClick={() => onNavigate('math-hub')} className="text-sm text-slate-500 dark:text-slate-400 hover:text-cyan-500 transition-colors">Math Hub</button></li>
              <li><button onClick={() => onNavigate('utility-hub')} className="text-sm text-slate-500 dark:text-slate-400 hover:text-cyan-500 transition-colors">Utility Hub</button></li>
            </ul>
          </div>

          {/* Information */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-slate-900 dark:text-white mb-6">Information</h4>
            <ul className="space-y-4">
              <li><button onClick={() => onNavigate('about')} className="text-sm text-slate-500 dark:text-slate-400 hover:text-cyan-500 transition-colors">About ZestCalc</button></li>
              <li><button onClick={() => onNavigate('privacy')} className="text-sm text-slate-500 dark:text-slate-400 hover:text-cyan-500 transition-colors">Privacy Policy</button></li>
              <li><button onClick={() => onNavigate('terms')} className="text-sm text-slate-500 dark:text-slate-400 hover:text-cyan-500 transition-colors">Terms of Service</button></li>
              <li><button onClick={() => onNavigate('contact')} className="text-sm text-slate-500 dark:text-slate-400 hover:text-cyan-500 transition-colors">Contact Support</button></li>
            </ul>
          </div>

          {/* Newsletter/Action */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-slate-900 dark:text-white mb-6">Stay Zesty</h4>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 leading-relaxed">
              Join our community of 10k+ users simplifying their day.
            </p>
            <button 
              onClick={() => onNavigate('suggest-tool')}
              className="w-full py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-black text-xs uppercase tracking-widest hover:scale-[1.02] transition-all shadow-lg"
            >
              Suggest a Tool
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-100 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">
            © 2026 ZestCalc - Fast. Fresh. Accurate.
          </p>
          <div className="flex items-center gap-6">
            <button 
              onClick={scrollToTop}
              className="p-2 bg-slate-50 dark:bg-slate-800 rounded-lg text-slate-400 hover:text-cyan-500 transition-colors group"
            >
              <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
