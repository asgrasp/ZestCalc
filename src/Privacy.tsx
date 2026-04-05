import React from 'react';
import { ChevronLeft, Shield, Lock, EyeOff, Database, Globe, CheckCircle } from 'lucide-react';

export default function Privacy({ onBack }: { onBack: () => void }) {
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
          
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-lime-500/10 rounded-full text-lime-600 dark:text-lime-400 text-xs font-black uppercase tracking-widest mb-6">
            <Shield className="w-3 h-3" />
            Privacy Policy
          </div>
          <h1 className="text-5xl font-black tracking-tight text-slate-900 dark:text-white mb-6">
            Your Privacy <span className="text-cyan-500">Matters</span>
          </h1>
          <p className="text-xl text-slate-500 dark:text-slate-400 leading-relaxed max-w-2xl">
            We believe in complete transparency. At ZestCalc, your data stays exactly where it belongs: with you.
          </p>
        </div>

        {/* Core Privacy Principles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-xl">
            <Lock className="w-8 h-8 text-cyan-500 mb-6" />
            <h4 className="font-black text-xs uppercase tracking-widest mb-2 text-slate-900 dark:text-white">Local Processing</h4>
            <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">
              All calculations are performed locally in your browser. No data is ever sent to our servers.
            </p>
          </div>
          <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-xl">
            <EyeOff className="w-8 h-8 text-lime-500 mb-6" />
            <h4 className="font-black text-xs uppercase tracking-widest mb-2 text-slate-900 dark:text-white">No Tracking</h4>
            <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">
              We do not use tracking cookies or analytics that identify you personally. Your session is anonymous.
            </p>
          </div>
          <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-xl">
            <Database className="w-8 h-8 text-cyan-500 mb-6" />
            <h4 className="font-black text-xs uppercase tracking-widest mb-2 text-slate-900 dark:text-white">Zero Storage</h4>
            <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">
              We do not store your inputs, results, or any other information you enter into our tools.
            </p>
          </div>
        </div>

        {/* Detailed Policy */}
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl p-12 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-2xl space-y-12">
          <section>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-6 flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-lime-500" />
              Information Collection
            </h2>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
              ZestCalc does not collect any personally identifiable information (PII). When you use our calculators, the data you input is processed in real-time by your browser's JavaScript engine. This means your financial data, health metrics, and personal details never leave your device.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-6 flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-lime-500" />
              Use of Cookies
            </h2>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
              We use minimal local storage to remember your preferences, such as Dark Mode settings. These are stored locally on your device and are not accessible by us or any third party. We do not use advertising or tracking cookies.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-6 flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-lime-500" />
              Third-Party Services
            </h2>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
              Our website may contain links to other sites. Please be aware that we are not responsible for the content or privacy practices of such other sites. We encourage our users to be aware when they leave our site and to read the privacy statements of any other site that collects personally identifiable information.
            </p>
          </section>

          <section className="pt-12 border-t border-slate-100 dark:border-slate-800">
            <p className="text-xs text-slate-400 dark:text-slate-500 text-center">
              Last updated: April 5, 2026. For any questions regarding this policy, please contact us at privacy@zestcalc.com.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
