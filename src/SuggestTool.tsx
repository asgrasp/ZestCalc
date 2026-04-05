import React, { useState } from 'react';
import { ArrowLeft, Lightbulb, Send, CheckCircle2, Plus } from 'lucide-react';

interface SuggestToolProps {
  onBack: () => void;
}

export default function SuggestTool({ onBack }: SuggestToolProps) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 pt-24 pb-12 font-inter">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-500 hover:text-cyan-500 transition-colors mb-8 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </button>

        <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-700 overflow-hidden">
          <div className="p-8 md:p-12">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-lime-100 dark:bg-lime-900/30 rounded-2xl flex items-center justify-center">
                <Lightbulb className="w-6 h-6 text-lime-600 dark:text-lime-400" />
              </div>
              <div>
                <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Suggest a Tool</h1>
                <p className="text-slate-500 dark:text-slate-400">What should we build next? We'd love to hear your ideas.</p>
              </div>
            </div>

            {submitted ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-lime-100 dark:bg-lime-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-10 h-10 text-lime-600 dark:text-lime-400" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Idea Received!</h2>
                <p className="text-slate-500 dark:text-slate-400 mb-8">
                  Thank you for your suggestion. Our team reviews every idea and we'll let you know if we decide to build it.
                </p>
                <button 
                  onClick={onBack}
                  className="px-8 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-bold hover:scale-105 transition-transform"
                >
                  Return Home
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Tool Name</label>
                  <input 
                    required
                    type="text" 
                    placeholder="e.g. Crypto Profit Calculator"
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-lime-500 focus:border-transparent outline-none transition-all dark:text-white"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Category</label>
                  <select className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-lime-500 focus:border-transparent outline-none transition-all dark:text-white">
                    <option>Financial</option>
                    <option>Health & Fitness</option>
                    <option>Math</option>
                    <option>Utility</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Description</label>
                  <textarea 
                    required
                    rows={5}
                    placeholder="Tell us how the tool should work and why it would be useful."
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-lime-500 focus:border-transparent outline-none transition-all dark:text-white resize-none"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg"
                >
                  <Plus className="w-4 h-4" />
                  Submit Suggestion
                </button>
              </form>
            )}
          </div>
          
          <div className="bg-slate-50 dark:bg-slate-900/50 p-8 border-t border-slate-100 dark:border-slate-700 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center shadow-sm">
                <Lightbulb className="w-5 h-5 text-lime-500" />
              </div>
              <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Help us grow ZestCalc</span>
            </div>
            <div className="text-sm font-bold text-slate-900 dark:text-white">
              100+ tools suggested by users
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
