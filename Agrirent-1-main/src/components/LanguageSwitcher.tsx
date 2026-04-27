import React, { useState, useRef, useEffect } from 'react';
import { useI18n, languageLabels, Language } from '../i18n';
import { Globe } from 'lucide-react';

export default function LanguageSwitcher() {
  const { language, setLanguage } = useI18n();
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const languages: Language[] = ['en', 'hi', 'ta', 'pa', 'as'];

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-semibold text-slate-600 hover:text-[#2e7d32] hover:bg-[#4caf50]/10 transition-all"
        aria-label="Switch language"
      >
        <Globe className="w-4 h-4" />
        <span className="hidden sm:inline">{languageLabels[language]}</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 min-w-[160px] z-[60] overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
          {languages.map((lang) => (
            <button
              key={lang}
              onClick={() => { setLanguage(lang); setIsOpen(false); }}
              className={`w-full text-left px-4 py-2.5 text-sm font-medium transition-colors flex items-center justify-between gap-3 ${
                language === lang
                  ? 'bg-[#4caf50]/10 text-[#2e7d32] font-bold'
                  : 'text-slate-700 hover:bg-slate-50 hover:text-[#2e7d32]'
              }`}
            >
              <span>{languageLabels[lang]}</span>
              {language === lang && (
                <span className="w-2 h-2 rounded-full bg-[#2e7d32]"></span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
