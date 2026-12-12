import React from 'react';
import { useTranslation } from 'react-i18next';
import { useStore } from '../../store/useStore';
import { Globe } from 'lucide-react';

export const LanguageSwitcher: React.FC = () => {
  const { i18n } = useTranslation();
  const currentLang = useStore((state) => state.currentLang);
  const setLanguage = useStore((state) => state.setLanguage);

  const languages = [
    { code: 'en', label: 'English' },
    { code: 'ta', label: 'தமிழ் (Tamil)' },
    { code: 'te', label: 'తెలుగు (Telugu)' },
    { code: 'kn', label: 'ಕನ್ನಡ (Kannada)' },
    { code: 'sr', label: 'Saurashtra' },
    { code: 'zh-CN', label: '简体中文 (Chinese)' },
    { code: 'ml', label: 'മലയാളം (Malayalam)' },
  ];

  const handleLangChange = (code: string) => {
    i18n.changeLanguage(code);
    setLanguage(code);
  };

  return (
    <div className="relative inline-flex items-center gap-1.5 bg-slate-900/90 border border-slate-800 rounded-xl px-3 py-1.5 text-xs shadow-lg">
      <Globe className="w-4 h-4 text-purple-400" />
      <select
        value={currentLang}
        onChange={(e) => handleLangChange(e.target.value)}
        className="bg-transparent text-slate-200 font-medium focus:outline-none cursor-pointer pr-1"
      >
        {languages.map((lang) => (
          <option key={lang.code} value={lang.code} className="bg-slate-900 text-slate-200">
            {lang.label}
          </option>
        ))}
      </select>
    </div>
  );
};
