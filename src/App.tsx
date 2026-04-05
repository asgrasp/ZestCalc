import React, { useState, useEffect } from 'react';
import { Search, Moon, Sun, Calculator, HeartPulse, DollarSign, PlusSquare, ArrowRight, Zap } from 'lucide-react';
import BmiCalculator from './BmiCalculator';
import MortgageCalculator from './MortgageCalculator';
import AgeCalculator from './AgeCalculator';
import AutoLoanCalculator from './AutoLoanCalculator';
import InvestmentCalculator from './InvestmentCalculator';
import AmortizationSchedule from './AmortizationSchedule';
import RetirementCalculator from './RetirementCalculator';
import FinancialHub from './FinancialHub';
import HealthHub from './HealthHub';
import MathHub from './MathHub';
import PercentageCalculator from './PercentageCalculator';
import FractionCalculator from './FractionCalculator';
import RandomNumberGenerator from './RandomNumberGenerator';
import TriangleCalculator from './TriangleCalculator';
import StandardDeviationCalculator from './StandardDeviationCalculator';
import CalorieCalculator from './CalorieCalculator';
import BodyFatCalculator from './BodyFatCalculator';
import BmrCalculator from './BmrCalculator';
import IdealWeightCalculator from './IdealWeightCalculator';
import DateCalculator from './DateCalculator';
import TimeCalculator from './TimeCalculator';
import GpaCalculator from './GpaCalculator';
import PasswordGenerator from './PasswordGenerator';
import UtilityHub from './UtilityHub';
import About from './About';
import Privacy from './Privacy';
import Terms from './Terms';
import Footer from './Footer';
import Contact from './Contact';
import SuggestTool from './SuggestTool';

const categories = [
  {
    title: "Financial",
    icon: <DollarSign className="w-6 h-6 text-lime-500" />,
    links: ["Mortgage Calculator", "Auto Loan Calculator", "Investment Calculator", "Amortization Schedule", "Retirement Calculator"]
  },
  {
    title: "Fitness & Health",
    icon: <HeartPulse className="w-6 h-6 text-cyan-500" />,
    links: ["BMI Calculator", "Calorie Calculator", "Body Fat Calculator", "BMR Calculator", "Ideal Weight Calculator"]
  },
  {
    title: "Math",
    icon: <Calculator className="w-6 h-6 text-lime-500" />,
    links: ["Percentage Calculator", "Fraction Calculator", "Random Number Generator", "Triangle Calculator", "Standard Deviation"]
  },
  {
    title: "Other",
    icon: <PlusSquare className="w-6 h-6 text-cyan-500" />,
    links: ["Age Calculator", "Date Calculator", "Time Calculator", "GPA Calculator", "Password Generator"]
  }
];

const trendingTools = [
  {
    title: "Mortgage Calculator",
    description: "Estimate your monthly mortgage payments, including taxes and insurance.",
    icon: <DollarSign className="w-8 h-8 text-lime-500" />
  },
  {
    title: "BMI Calculator",
    description: "Check your Body Mass Index to understand your weight category.",
    icon: <HeartPulse className="w-8 h-8 text-cyan-500" />
  },
  {
    title: "Age Calculator",
    description: "Calculate your exact age in years, months, days, and even seconds.",
    icon: <PlusSquare className="w-8 h-8 text-lime-500" />
  }
];

const toolToPageMap: Record<string, string> = {
  "Mortgage Calculator": "mortgage",
  "Auto Loan Calculator": "autoloan",
  "Investment Calculator": "investment",
  "Amortization Schedule": "amortization",
  "Retirement Calculator": "retirement",
  "BMI Calculator": "bmi",
  "Calorie Calculator": "calorie",
  "Body Fat Calculator": "bodyfat",
  "BMR Calculator": "bmr",
  "Ideal Weight Calculator": "idealweight",
  "Percentage Calculator": "percentage",
  "Fraction Calculator": "fraction",
  "Random Number Generator": "random",
  "Triangle Calculator": "triangle",
  "Standard Deviation": "sd",
  "Age Calculator": "age",
  "Date Calculator": "date",
  "Time Calculator": "time",
  "GPA Calculator": "gpa",
  "Password Generator": "password"
};

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [currentPage, setCurrentPage] = useState<'home' | 'bmi' | 'percentage' | 'fraction' | 'random' | 'triangle' | 'sd' | 'mortgage' | 'age' | 'date' | 'time' | 'gpa' | 'password' | 'autoloan' | 'investment' | 'amortization' | 'retirement' | 'financial-hub' | 'health-hub' | 'math-hub' | 'utility-hub' | 'calorie' | 'bodyfat' | 'bmr' | 'idealweight' | 'about' | 'privacy' | 'terms' | 'contact' | 'suggest-tool'>('home');
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const query = searchQuery.toLowerCase().trim();
    if (!query) return;

    // Find the first tool that matches the query
    const matchedTool = Object.keys(toolToPageMap).find(tool => 
      tool.toLowerCase().includes(query)
    );

    if (matchedTool) {
      setCurrentPage(toolToPageMap[matchedTool] as any);
      setSearchQuery('');
    } else {
      // If no direct tool match, check categories
      if (query.includes('finance') || query.includes('money') || query.includes('loan')) {
        setCurrentPage('financial-hub');
      } else if (query.includes('health') || query.includes('fitness') || query.includes('body')) {
        setCurrentPage('health-hub');
      } else if (query.includes('math') || query.includes('calc')) {
        setCurrentPage('math-hub');
      } else if (query.includes('utility') || query.includes('other') || query.includes('tool')) {
        setCurrentPage('utility-hub');
      }
    }
  };

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  useEffect(() => {
    const pageTitles: Record<string, string> = {
      'home': 'ZestCalc | Fast, Fresh & Accurate Online Calculators',
      'bmi': 'BMI Calculator | ZestCalc Health',
      'mortgage': 'Mortgage Calculator | ZestCalc Finance',
      'age': 'Age Calculator | ZestCalc Utilities',
      'financial-hub': 'Financial Tools | ZestCalc Suite',
      'health-hub': 'Health & Fitness Tools | ZestCalc Suite',
      'math-hub': 'Math & Science Tools | ZestCalc Suite',
      'utility-hub': 'Everyday Utility Tools | ZestCalc Suite',
      'about': 'About Us | ZestCalc',
      'privacy': 'Privacy Policy | ZestCalc',
      'terms': 'Terms of Service | ZestCalc',
      'contact': 'Contact Support | ZestCalc',
      'suggest-tool': 'Suggest a Tool | ZestCalc'
    };
    document.title = pageTitles[currentPage] || 'ZestCalc | Online Calculators';
    window.scrollTo(0, 0);
  }, [currentPage]);

  return (
    <div className={`min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-50 font-sans transition-colors duration-300`}>
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center gap-2 cursor-pointer group" onClick={() => setCurrentPage('home')}>
              <div className="w-8 h-8 bg-lime-400 dark:bg-lime-500 rounded-lg flex items-center justify-center shadow-lg shadow-lime-400/20 group-hover:scale-110 transition-transform">
                <Zap className="w-5 h-5 text-slate-900" />
              </div>
              <span className="text-xl font-black tracking-tighter text-slate-900 dark:text-white">
                Zest<span className="text-cyan-500">Calc</span>
              </span>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label="Toggle Dark Mode"
              >
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main>
        {currentPage === 'home' ? (
          <>
            {/* Hero Section */}
            <section className="relative pt-20 pb-24 lg:pt-32 lg:pb-40 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-lime-100 via-slate-50 to-slate-50 dark:from-lime-900/20 dark:via-slate-900 dark:to-slate-900 -z-10"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6">
              Calculators for <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-500 to-cyan-500">Everything</span>
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-600 dark:text-slate-400 mb-10">
              Instant answers for everyday numbers. Explore over 200+ free, lightning-fast tools for finance, health, math, and more.
            </p>
            
            <form onSubmit={handleSearch} className="max-w-3xl mx-auto relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-lime-400 to-cyan-400 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative flex items-center bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden p-2">
                <Search className="h-6 w-6 text-slate-400 ml-4" />
                <input 
                  type="text" 
                  placeholder="What do you need to calculate today?" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full py-4 pl-4 pr-4 text-lg bg-transparent border-none focus:outline-none focus:ring-0 text-slate-900 dark:text-slate-100 placeholder-slate-400"
                />
                <button 
                  type="submit"
                  className="hidden sm:block bg-slate-900 dark:bg-lime-400 text-white dark:text-slate-900 px-8 py-3 rounded-xl font-semibold hover:bg-slate-800 dark:hover:bg-lime-500 transition-colors"
                >
                  Search
                </button>
              </div>
            </form>
          </div>
        </section>

        {/* Featured / Trending Section */}
        <section className="py-16 bg-white dark:bg-slate-800/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-10">
              <h2 className="text-3xl font-bold tracking-tight">Trending Tools</h2>
              <button 
                onClick={() => setCurrentPage('utility-hub')}
                className="text-lime-600 dark:text-lime-400 font-medium hover:underline flex items-center gap-1"
              >
                View all <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {trendingTools.map((tool, idx) => (
                <div key={idx} className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-8 border border-slate-100 dark:border-slate-700 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group">
                  <div 
                    className="bg-white dark:bg-slate-700 w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform duration-300 cursor-pointer"
                    onClick={() => {
                      if (tool.title === "BMI Calculator") setCurrentPage('bmi');
                      if (tool.title === "Mortgage Calculator") setCurrentPage('mortgage');
                      if (tool.title === "Age Calculator") setCurrentPage('age');
                    }}
                  >
                    {tool.icon}
                  </div>
                  <h3 
                    className="text-xl font-bold mb-3 cursor-pointer hover:text-cyan-500 transition-colors"
                    onClick={() => {
                      if (tool.title === "BMI Calculator") setCurrentPage('bmi');
                      if (tool.title === "Mortgage Calculator") setCurrentPage('mortgage');
                      if (tool.title === "Age Calculator") setCurrentPage('age');
                    }}
                  >
                    {tool.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-6 line-clamp-2">
                    {tool.description}
                  </p>
                  <button 
                    onClick={() => {
                      if (tool.title === "BMI Calculator") setCurrentPage('bmi');
                      if (tool.title === "Mortgage Calculator") setCurrentPage('mortgage');
                      if (tool.title === "Age Calculator") setCurrentPage('age');
                    }}
                    className="w-full py-3 px-4 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl font-medium text-slate-900 dark:text-slate-100 hover:border-lime-400 dark:hover:border-lime-400 hover:text-lime-600 dark:hover:text-lime-400 transition-colors flex justify-center items-center gap-2"
                  >
                    Open Tool
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Category Grid */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold tracking-tight mb-12 text-center">Browse by Category</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {categories.map((category, idx) => (
                <div key={idx} className="bg-white dark:bg-slate-800 rounded-3xl p-8 shadow-sm border border-slate-100 dark:border-slate-700 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="bg-slate-50 dark:bg-slate-700 p-3 rounded-xl">
                      {category.icon}
                    </div>
                    <h3 className="text-2xl font-bold">{category.title}</h3>
                  </div>
                  
                  <ul className="space-y-3">
                    {category.links.map((link, linkIdx) => (
                      <li key={linkIdx}>
                        <button 
                          onClick={() => {
                            if (link === "BMI Calculator") setCurrentPage('bmi');
                            if (link === "Percentage Calculator") setCurrentPage('percentage');
                            if (link === "Fraction Calculator") setCurrentPage('fraction');
                            if (link === "Random Number Generator") setCurrentPage('random');
                            if (link === "Triangle Calculator") setCurrentPage('triangle');
                            if (link === "Standard Deviation") setCurrentPage('sd');
                            if (link === "Mortgage Calculator") setCurrentPage('mortgage');
                            if (link === "Age Calculator") setCurrentPage('age');
                            if (link === "Date Calculator") setCurrentPage('date');
                            if (link === "Time Calculator") setCurrentPage('time');
                            if (link === "GPA Calculator") setCurrentPage('gpa');
                            if (link === "Password Generator") setCurrentPage('password');
                            if (link === "Auto Loan Calculator") setCurrentPage('autoloan');
                            if (link === "Investment Calculator") setCurrentPage('investment');
                            if (link === "Amortization Schedule") setCurrentPage('amortization');
                            if (link === "Retirement Calculator") setCurrentPage('retirement');
                            if (link === "Calorie Calculator") setCurrentPage('calorie');
                            if (link === "Body Fat Calculator") setCurrentPage('bodyfat');
                            if (link === "BMR Calculator") setCurrentPage('bmr');
                            if (link === "Ideal Weight Calculator") setCurrentPage('idealweight');
                          }}
                          className="flex items-center text-slate-600 dark:text-slate-400 hover:text-lime-600 dark:hover:text-lime-400 font-medium transition-colors group"
                        >
                          <ArrowRight className="w-4 h-4 mr-2 opacity-0 -ml-6 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                          {link}
                        </button>
                      </li>
                    ))}
                  </ul>
                  
                  <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-700">
                    <button 
                      onClick={() => {
                        if (category.title === "Financial") setCurrentPage('financial-hub');
                        if (category.title === "Fitness & Health") setCurrentPage('health-hub');
                        if (category.title === "Math") setCurrentPage('math-hub');
                        if (category.title === "Other") setCurrentPage('utility-hub');
                      }}
                      className="text-sm font-semibold text-slate-900 dark:text-slate-100 hover:text-lime-600 dark:hover:text-lime-400 transition-colors"
                    >
                      Explore all {category.title} tools &rarr;
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
          </>
        ) : currentPage === 'bmi' ? (
          <BmiCalculator onBack={() => setCurrentPage('home')} />
        ) : currentPage === 'percentage' ? (
          <PercentageCalculator onBack={() => setCurrentPage('home')} />
        ) : currentPage === 'fraction' ? (
          <FractionCalculator onBack={() => setCurrentPage('home')} />
        ) : currentPage === 'random' ? (
          <RandomNumberGenerator onBack={() => setCurrentPage('home')} />
        ) : currentPage === 'triangle' ? (
          <TriangleCalculator onBack={() => setCurrentPage('home')} />
        ) : currentPage === 'sd' ? (
          <StandardDeviationCalculator onBack={() => setCurrentPage('home')} />
        ) : currentPage === 'mortgage' ? (
          <MortgageCalculator onBack={() => setCurrentPage('home')} />
        ) : currentPage === 'age' ? (
          <AgeCalculator onBack={() => setCurrentPage('home')} />
        ) : currentPage === 'date' ? (
          <DateCalculator onBack={() => setCurrentPage('home')} />
        ) : currentPage === 'time' ? (
          <TimeCalculator onBack={() => setCurrentPage('home')} />
        ) : currentPage === 'gpa' ? (
          <GpaCalculator onBack={() => setCurrentPage('home')} />
        ) : currentPage === 'password' ? (
          <PasswordGenerator onBack={() => setCurrentPage('home')} />
        ) : currentPage === 'autoloan' ? (
          <AutoLoanCalculator onBack={() => setCurrentPage('home')} />
        ) : currentPage === 'investment' ? (
          <InvestmentCalculator onBack={() => setCurrentPage('home')} />
        ) : currentPage === 'amortization' ? (
          <AmortizationSchedule onBack={() => setCurrentPage('home')} />
        ) : currentPage === 'retirement' ? (
          <RetirementCalculator onBack={() => setCurrentPage('home')} />
        ) : currentPage === 'financial-hub' ? (
          <FinancialHub 
            onBack={() => setCurrentPage('home')} 
            onLaunchTool={(id) => setCurrentPage(id)} 
          />
        ) : currentPage === 'health-hub' ? (
          <HealthHub 
            onBack={() => setCurrentPage('home')} 
            onSelectTool={(id) => setCurrentPage(id as any)} 
          />
        ) : currentPage === 'math-hub' ? (
          <MathHub 
            onBack={() => setCurrentPage('home')} 
            onNavigate={(page) => setCurrentPage(page as any)} 
          />
        ) : currentPage === 'utility-hub' ? (
          <UtilityHub 
            onBack={() => setCurrentPage('home')} 
            onNavigate={(page) => setCurrentPage(page as any)} 
          />
        ) : currentPage === 'calorie' ? (
          <CalorieCalculator onBack={() => setCurrentPage('home')} />
        ) : currentPage === 'bodyfat' ? (
          <BodyFatCalculator onBack={() => setCurrentPage('home')} />
        ) : currentPage === 'bmr' ? (
          <BmrCalculator onBack={() => setCurrentPage('home')} />
        ) : currentPage === 'idealweight' ? (
          <IdealWeightCalculator onBack={() => setCurrentPage('home')} />
        ) : currentPage === 'about' ? (
          <About onBack={() => setCurrentPage('home')} />
        ) : currentPage === 'privacy' ? (
          <Privacy onBack={() => setCurrentPage('home')} />
        ) : currentPage === 'terms' ? (
          <Terms onBack={() => setCurrentPage('home')} />
        ) : currentPage === 'contact' ? (
          <Contact onBack={() => setCurrentPage('home')} />
        ) : currentPage === 'suggest-tool' ? (
          <SuggestTool onBack={() => setCurrentPage('home')} />
        ) : null}
      </main>

      <Footer onNavigate={(page) => setCurrentPage(page as any)} />
    </div>
  );
}
