import React from 'react';
import { ChevronLeft, Info, Target, Users, Zap, ShieldCheck, Globe } from 'lucide-react';

export default function About({ onBack }: { onBack: () => void }) {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-12 px-4 sm:px-6 lg:px-8 font-inter relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-lime-400/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-16">
          <button 
            onClick={onBack}
            className="flex items-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors group mb-8"
          >
            <ChevronLeft className="w-5 h-5 mr-1 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </button>
          
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 rounded-full text-cyan-600 dark:text-cyan-400 text-xs font-black uppercase tracking-widest mb-6">
            <Info className="w-3 h-3" />
            Our Story
          </div>
          <h1 className="text-5xl font-black tracking-tight text-slate-900 dark:text-white mb-6">
            About <span className="text-lime-500">ZestCalc</span>
          </h1>
          <p className="text-xl text-slate-500 dark:text-slate-400 leading-relaxed max-w-2xl">
            We believe that complex calculations shouldn't be a chore. ZestCalc provides fast, fresh, and accurate tools designed to simplify your digital life.
          </p>
        </div>

        {/* Content Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-xl">
            <div className="p-4 bg-cyan-500/10 rounded-2xl w-fit mb-6">
              <Target className="w-6 h-6 text-cyan-500" />
            </div>
            <h3 className="text-xl font-black text-slate-900 dark:text-white mb-4">Our Mission</h3>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
              To empower individuals with free, high-quality utility tools that are as beautiful as they are functional. We focus on speed, precision, and user experience above all else.
            </p>
          </div>

          <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-xl">
            <div className="p-4 bg-lime-500/10 rounded-2xl w-fit mb-6">
              <Zap className="w-6 h-6 text-lime-500" />
            </div>
            <h3 className="text-xl font-black text-slate-900 dark:text-white mb-4">Why ZestCalc?</h3>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
              Unlike traditional calculator sites cluttered with ads and outdated designs, ZestCalc offers a clean, ad-free environment with a focus on modern aesthetics and real-time reactivity.
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div className="bg-slate-900 dark:bg-white rounded-[3rem] p-12 text-white dark:text-slate-900 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 p-12 opacity-10">
            <Globe className="w-64 h-64" />
          </div>
          
          <div className="relative z-10">
            <h2 className="text-3xl font-black mb-12">Built on Three Pillars</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-12">
              <div>
                <div className="text-lime-400 dark:text-lime-600 font-black text-4xl mb-4">01</div>
                <h4 className="font-black uppercase tracking-widest text-sm mb-2">Privacy First</h4>
                <p className="text-slate-400 dark:text-slate-500 text-xs leading-relaxed">
                  All calculations happen locally in your browser. We never store your personal data.
                </p>
              </div>
              <div>
                <div className="text-cyan-400 dark:text-cyan-600 font-black text-4xl mb-4">02</div>
                <h4 className="font-black uppercase tracking-widest text-sm mb-2">High Precision</h4>
                <p className="text-slate-400 dark:text-slate-500 text-xs leading-relaxed">
                  Engineered with robust mathematical logic to ensure accuracy across all our tools.
                </p>
              </div>
              <div>
                <div className="text-lime-400 dark:text-lime-600 font-black text-4xl mb-4">03</div>
                <h4 className="font-black uppercase tracking-widest text-sm mb-2">Modern Design</h4>
                <p className="text-slate-400 dark:text-slate-500 text-xs leading-relaxed">
                  A premium interface that makes using utility tools a delightful experience.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact/Support */}
        <div className="mt-16 text-center">
          <p className="text-slate-500 dark:text-slate-400 mb-6">
            Have a suggestion or found a bug? We'd love to hear from you.
          </p>
          <button className="px-8 py-4 bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 rounded-2xl font-black text-sm uppercase tracking-widest hover:border-cyan-500 transition-all shadow-lg">
            Contact Support
          </button>
        </div>
      </div>
    </div>
  );
}
