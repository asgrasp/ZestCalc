import React from 'react';
import { ChevronLeft, FileText, CheckCircle, AlertTriangle, ShieldCheck, HelpCircle } from 'lucide-react';

export default function Terms({ onBack }: { onBack: () => void }) {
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
            <FileText className="w-3 h-3" />
            Terms of Service
          </div>
          <h1 className="text-5xl font-black tracking-tight text-slate-900 dark:text-white mb-6">
            Terms <span className="text-lime-500">& Conditions</span>
          </h1>
          <p className="text-xl text-slate-500 dark:text-slate-400 leading-relaxed max-w-2xl">
            By using ZestCalc, you agree to the following terms. We've kept it simple and transparent.
          </p>
        </div>

        {/* Terms Sections */}
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl p-12 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-2xl space-y-12">
          <section>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-6 flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-cyan-500" />
              1. Acceptance of Terms
            </h2>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
              By accessing or using ZestCalc, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our website or services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-6 flex items-center gap-3">
              <AlertTriangle className="w-6 h-6 text-lime-500" />
              2. Disclaimer of Accuracy
            </h2>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
              While we strive for high precision, ZestCalc is provided "as is" without any warranties. Our tools are for informational purposes only and should not replace professional financial, medical, or legal advice. Always verify important calculations with a qualified professional.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-6 flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-cyan-500" />
              3. Intellectual Property
            </h2>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
              The ZestCalc brand, logo, and custom-designed tools are the property of ZestCalc. You may use our tools for personal or commercial purposes, but you may not redistribute, sell, or modify our code without explicit permission.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-6 flex items-center gap-3">
              <HelpCircle className="w-6 h-6 text-lime-500" />
              4. Limitation of Liability
            </h2>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
              ZestCalc and its creators shall not be liable for any damages arising from the use or inability to use our services, including but not limited to direct, indirect, incidental, or consequential damages.
            </p>
          </section>

          <section className="pt-12 border-t border-slate-100 dark:border-slate-800">
            <p className="text-xs text-slate-400 dark:text-slate-500 text-center">
              Last updated: April 5, 2026. For any questions regarding these terms, please contact us at terms@zestcalc.com.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
