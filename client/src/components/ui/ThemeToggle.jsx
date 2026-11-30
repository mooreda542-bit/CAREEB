import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import { useDirection } from '../../context/DirectionContext';
import { Sun, Moon } from 'lucide-react';

export function ThemeToggle({ className = '', variant = 'button' }) {
  const { isDark, toggleTheme } = useTheme();
  const { language } = useDirection();

  const label = isDark
    ? language === 'ar' ? 'التحويل إلى الوضع الفاتح' : 'Switch to Light Mode'
    : language === 'ar' ? 'التحويل إلى الوضع الليلي' : 'Switch to Dark Mode';

  if (variant === 'switch') {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        className={`
          flex items-center justify-between p-2.5 rounded-xl border border-brand-border bg-brand-bg/50 hover:bg-brand-bg transition-colors text-xs font-semibold
          ${className}
        `}
        title={label}
        aria-label={label}
      >
        <div className="flex items-center gap-2">
          {isDark ? <Moon className="w-4 h-4 text-brand-blue" /> : <Sun className="w-4 h-4 text-amber-500" />}
          <span>{isDark ? (language === 'ar' ? 'الوضع الداكن' : 'Dark Mode') : (language === 'ar' ? 'الوضع الفاتح' : 'Light Mode')}</span>
        </div>
        <div className={`w-8 h-4 rounded-full transition-colors relative ${isDark ? 'bg-brand-blue' : 'bg-gray-300'}`}>
          <div className={`w-3 h-3 rounded-full bg-white absolute top-0.5 transition-transform ${isDark ? 'start-4.5' : 'start-0.5'}`} />
        </div>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`
        inline-flex items-center justify-center p-2 rounded-xl border border-brand-border text-brand-text-secondary hover:text-brand-navy hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors relative
        ${className}
      `}
      title={label}
      aria-label={label}
    >
      {isDark ? (
        <Sun className="w-4 h-4 text-amber-400 animate-in spin-in-90 duration-200" />
      ) : (
        <Moon className="w-4 h-4 text-brand-navy animate-in spin-in-90 duration-200" />
      )}
    </button>
  );
}
