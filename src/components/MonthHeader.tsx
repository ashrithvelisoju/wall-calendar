'use client';

import { MonthTheme } from '@/utils/themes';

interface MonthHeaderProps {
  theme: MonthTheme;
  isDarkMode?: boolean;
  onPrevMonth: () => void;
  onNextMonth: () => void;
}

export default function MonthHeader({ theme, isDarkMode = false, onPrevMonth, onNextMonth }: MonthHeaderProps) {
  return (
    <div className={`px-2 md:px-4 transition-colors duration-300 ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
      <div className="flex items-center justify-between py-3">
        <button
          onClick={onPrevMonth}
          className="p-2 rounded-full transition-all duration-200 touch-target flex items-center justify-center w-10 h-10 hover:scale-110 active:scale-95"
          style={{ 
            backgroundColor: isDarkMode ? theme.primary + '30' : theme.primaryLight,
            color: theme.primary,
          }}
          aria-label="Previous month"
        >
          <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        
        {/* Center indicator showing flip hint */}
        <div className={`flex items-center gap-2 text-sm ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
          <span>◀</span>
          <span className="hidden sm:inline">Flip to change month</span>
          <span className="sm:hidden">Flip</span>
          <span>▶</span>
        </div>
        
        <button
          onClick={onNextMonth}
          className="p-2 rounded-full transition-all duration-200 touch-target flex items-center justify-center w-10 h-10 hover:scale-110 active:scale-95"
          style={{ 
            backgroundColor: isDarkMode ? theme.primary + '30' : theme.primaryLight,
            color: theme.primary,
          }}
          aria-label="Next month"
        >
          <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}
