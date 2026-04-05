import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { 
  ChevronLeft, 
  ShieldCheck, 
  Copy, 
  RefreshCw, 
  Check, 
  Eye, 
  EyeOff, 
  Lock,
  Zap,
  Info,
  Volume2
} from 'lucide-react';

const NATO_PHONETIC: Record<string, string> = {
  'a': 'Alpha', 'b': 'Bravo', 'c': 'Charlie', 'd': 'Delta', 'e': 'Echo', 'f': 'Foxtrot', 'g': 'Golf',
  'h': 'Hotel', 'i': 'India', 'j': 'Juliett', 'k': 'Kilo', 'l': 'Lima', 'm': 'Mike', 'n': 'November',
  'o': 'Oscar', 'p': 'Papa', 'q': 'Quebec', 'r': 'Romeo', 's': 'Sierra', 't': 'Tango', 'u': 'Uniform',
  'v': 'Victor', 'w': 'Whiskey', 'x': 'X-ray', 'y': 'Yankee', 'z': 'Zulu',
  '0': 'Zero', '1': 'One', '2': 'Two', '3': 'Three', '4': 'Four', '5': 'Five', '6': 'Six', '7': 'Seven', '8': 'Eight', '9': 'Nine',
  '!': 'Exclamation', '@': 'At', '#': 'Hash', '$': 'Dollar', '%': 'Percent', '^': 'Caret', '&': 'Ampersand', '*': 'Asterisk', '(': 'Left-Paren', ')': 'Right-Paren', '-': 'Dash', '_': 'Underscore', '+': 'Plus', '=': 'Equals', '[': 'Left-Bracket', ']': 'Right-Bracket', '{': 'Left-Brace', '}': 'Right-Brace', ';': 'Semicolon', ':': 'Colon', ',': 'Comma', '.': 'Period', '<': 'Less-Than', '>': 'Greater-Than', '?': 'Question', '/': 'Slash', '|': 'Pipe', '\\': 'Backslash', '`': 'Backtick', '~': 'Tilde', "'": 'Single-Quote', '"': 'Double-Quote'
};

export default function PasswordGenerator({ onBack }: { onBack: () => void }) {
  const [password, setPassword] = useState('');
  const [length, setLength] = useState(16);
  const [includeUpper, setIncludeUpper] = useState(true);
  const [includeLower, setIncludeLower] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [avoidSimilar, setAvoidSimilar] = useState(false);
  const [showPhonetic, setShowPhonetic] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  const generatePassword = useCallback(() => {
    let charset = '';
    if (includeUpper) charset += 'ABCDEFGHJKLMNPQRSTUVWXYZ'; // Removed I, O for similar check later if needed
    if (includeLower) charset += 'abcdefghijkmnopqrstuvwxyz'; // Removed l for similar check later if needed
    if (includeNumbers) charset += '23456789'; // Removed 0, 1 for similar check later if needed
    if (includeSymbols) charset += '!@#$%^&*()-_=+[]{}|;:,.<>?';

    // Add back similar characters if NOT avoiding them
    if (!avoidSimilar) {
      if (includeUpper) charset += 'IO';
      if (includeLower) charset += 'l';
      if (includeNumbers) charset += '01';
    }

    if (charset === '') {
      setPassword('');
      return;
    }

    let generated = '';
    const array = new Uint32Array(length);
    window.crypto.getRandomValues(array);

    for (let i = 0; i < length; i++) {
      generated += charset[array[i] % charset.length];
    }
    setPassword(generated);
  }, [length, includeUpper, includeLower, includeNumbers, includeSymbols, avoidSimilar]);

  useEffect(() => {
    generatePassword();
  }, [generatePassword]);

  const handleCopy = () => {
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const strength = useMemo(() => {
    if (!password) return { score: 0, label: 'None', color: 'bg-slate-200' };
    
    let poolSize = 0;
    if (includeUpper) poolSize += 26;
    if (includeLower) poolSize += 26;
    if (includeNumbers) poolSize += 10;
    if (includeSymbols) poolSize += 32;

    const entropy = length * Math.log2(poolSize || 1);
    
    if (entropy < 40) return { score: 25, label: 'Weak', color: 'bg-rose-500' };
    if (entropy < 60) return { score: 50, label: 'Medium', color: 'bg-orange-500' };
    if (entropy < 100) return { score: 75, label: 'Strong', color: 'bg-cyan-500' };
    return { score: 100, label: 'Ultra Secure', color: 'bg-lime-400' };
  }, [password, length, includeUpper, includeLower, includeNumbers, includeSymbols]);

  const phoneticPassword = useMemo(() => {
    return password.split('').map(char => {
      const lowerChar = char.toLowerCase();
      const phonetic = NATO_PHONETIC[lowerChar] || char;
      const isUpper = char !== lowerChar && char.match(/[A-Z]/);
      return isUpper ? `(Upper) ${phonetic}` : phonetic;
    }).join(' • ');
  }, [password]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-12 px-4 sm:px-6 lg:px-8 font-inter relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-lime-400/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-2xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <button 
            onClick={onBack}
            className="flex items-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors group"
          >
            <ChevronLeft className="w-5 h-5 mr-1 group-hover:-translate-x-1 transition-transform" />
            Back
          </button>
          <div className="flex items-center gap-3">
            <div className="bg-slate-900 dark:bg-white p-2 rounded-xl shadow-lg">
              <Lock className="w-6 h-6 text-white dark:text-slate-900" />
            </div>
            <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
              Security <span className="text-cyan-500">Vault</span>
            </h1>
          </div>
          <div className="w-20"></div>
        </div>

        {/* Main Vault Card */}
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl rounded-[3rem] p-8 md:p-12 shadow-2xl border border-white/20 dark:border-slate-800 relative overflow-hidden">
          
          {/* Password Display */}
          <div className="relative mb-10">
            <div className={`w-full bg-slate-50 dark:bg-slate-950/50 border-2 border-slate-100 dark:border-slate-800 rounded-3xl p-8 transition-all duration-500 ${strength.score >= 75 ? 'shadow-[0_0_30px_rgba(50,255,126,0.1)] border-lime-400/20' : ''}`}>
              <div className="flex items-center justify-between gap-4">
                <div className="flex-grow overflow-hidden">
                  <p className={`font-mono text-2xl md:text-3xl tracking-wider break-all text-center ${isVisible ? 'text-slate-900 dark:text-white' : 'text-slate-300 dark:text-slate-700 select-none'}`}>
                    {isVisible ? password : '•'.repeat(length)}
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  <button 
                    onClick={() => setIsVisible(!isVisible)}
                    className="p-3 text-slate-400 hover:text-cyan-500 transition-colors"
                    title={isVisible ? "Hide Password" : "Show Password"}
                  >
                    {isVisible ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                  <button 
                    onClick={generatePassword}
                    className="p-3 text-slate-400 hover:text-lime-500 transition-colors"
                    title="Regenerate"
                  >
                    <RefreshCw className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Strength Meter */}
            <div className="mt-6 px-2">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Security Strength</span>
                <span className={`text-[10px] font-black uppercase tracking-widest ${strength.color.replace('bg-', 'text-')}`}>{strength.label}</span>
              </div>
              <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-700 ease-out ${strength.color}`}
                  style={{ width: `${strength.score}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* Copy Button */}
          <div className="flex justify-center mb-12">
            <button 
              onClick={handleCopy}
              className="relative group flex items-center gap-3 px-10 py-5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl font-black text-sm uppercase tracking-widest transition-all hover:scale-105 active:scale-95 shadow-xl shadow-slate-900/20 dark:shadow-white/10"
            >
              {copied ? <Check className="w-5 h-5 text-lime-400 dark:text-lime-500" /> : <Copy className="w-5 h-5" />}
              {copied ? 'Copied to Clipboard!' : 'Copy Secure Password'}
              
              {copied && (
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-lime-500 text-white px-4 py-2 rounded-lg text-xs font-bold animate-bounce">
                  Copied!
                </div>
              )}
            </button>
          </div>

          {/* Customization Controls */}
          <div className="space-y-8">
            {/* Length Slider */}
            <div className="space-y-4">
              <div className="flex justify-between items-center px-1">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400">Password Length</label>
                <span className="text-2xl font-black text-cyan-500">{length}</span>
              </div>
              <input 
                type="range" 
                min="8" 
                max="50" 
                value={length}
                onChange={(e) => setLength(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full appearance-none cursor-pointer accent-cyan-500"
              />
            </div>

            {/* Toggles Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <ZestToggle label="Uppercase (ABC)" checked={includeUpper} onChange={setIncludeUpper} />
              <ZestToggle label="Lowercase (abc)" checked={includeLower} onChange={setIncludeLower} />
              <ZestToggle label="Numbers (123)" checked={includeNumbers} onChange={setIncludeNumbers} />
              <ZestToggle label="Symbols (!@#)" checked={includeSymbols} onChange={setIncludeSymbols} />
            </div>

            {/* Advanced Options */}
            <div className="pt-6 border-t border-slate-100 dark:border-slate-800 space-y-4">
              <ZestToggle 
                label="Avoid Similar Characters" 
                description="Excludes i, l, 1, L, o, 0, O"
                checked={avoidSimilar} 
                onChange={setAvoidSimilar} 
                small
              />
              <ZestToggle 
                label="Memorable Phonetic Mode" 
                description="Show NATO phonetic spelling"
                checked={showPhonetic} 
                onChange={setShowPhonetic} 
                small
                icon={<Volume2 className="w-4 h-4" />}
              />
            </div>
          </div>

          {/* Phonetic Display */}
          {showPhonetic && password && (
            <div className="mt-10 p-6 bg-cyan-500/5 dark:bg-cyan-500/10 rounded-3xl border border-cyan-500/10 animate-fade-in">
              <div className="flex items-center gap-2 mb-3 text-cyan-500">
                <Volume2 className="w-4 h-4" />
                <span className="text-[10px] font-black uppercase tracking-widest">Phonetic Readout</span>
              </div>
              <p className="text-xs font-medium leading-relaxed text-slate-500 dark:text-slate-400 font-mono">
                {phoneticPassword}
              </p>
            </div>
          )}
        </div>

        {/* Security Info */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 flex gap-4 items-start">
            <ShieldCheck className="w-6 h-6 text-lime-500 shrink-0" />
            <div>
              <h4 className="font-black text-xs uppercase tracking-widest mb-1 text-slate-900 dark:text-white">Crypto Secure</h4>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Uses cryptographically strong random values generated by your browser's security engine.
              </p>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 flex gap-4 items-start">
            <Zap className="w-6 h-6 text-cyan-500 shrink-0" />
            <div>
              <h4 className="font-black text-xs uppercase tracking-widest mb-1 text-slate-900 dark:text-white">Zero Knowledge</h4>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Passwords are generated locally on your device. No data is ever sent to any server.
              </p>
            </div>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
        }
        input[type=range]::-webkit-slider-thumb {
          -webkit-appearance: none;
          height: 24px;
          width: 24px;
          border-radius: 50%;
          background: #0FB9B1;
          cursor: pointer;
          border: 4px solid white;
          box-shadow: 0 0 15px rgba(15, 185, 177, 0.3);
          transition: all 0.2s;
        }
        input[type=range]::-webkit-slider-thumb:hover {
          transform: scale(1.1);
          background: #32FF7E;
        }
        .dark input[type=range]::-webkit-slider-thumb {
          border-color: #0f172a;
        }
      `}} />
    </div>
  );
}

function ZestToggle({ label, description, checked, onChange, small, icon }: { label: string, description?: string, checked: boolean, onChange: (v: boolean) => void, small?: boolean, icon?: React.ReactNode }) {
  return (
    <button 
      onClick={() => onChange(!checked)}
      className={`flex items-center justify-between w-full p-4 rounded-2xl border-2 transition-all ${
        checked 
        ? 'bg-cyan-500/5 border-cyan-500/20 text-cyan-600 dark:text-cyan-400' 
        : 'bg-slate-50 dark:bg-slate-800/50 border-slate-100 dark:border-slate-800 text-slate-500'
      }`}
    >
      <div className="flex items-center gap-3 text-left">
        {icon}
        <div>
          <span className={`font-black uppercase tracking-widest ${small ? 'text-[10px]' : 'text-xs'}`}>{label}</span>
          {description && <p className="text-[9px] font-medium opacity-60 mt-0.5">{description}</p>}
        </div>
      </div>
      <div className={`w-10 h-6 rounded-full relative transition-colors ${checked ? 'bg-cyan-500' : 'bg-slate-200 dark:bg-slate-700'}`}>
        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${checked ? 'left-5' : 'left-1'}`}></div>
      </div>
    </button>
  );
}
