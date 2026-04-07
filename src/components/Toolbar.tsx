'use client';

import { MonthTheme } from '@/utils/themes';

interface ToolbarProps {
  theme: MonthTheme;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  onGoToToday: () => void;
  onExportNotes: () => void;
  isCurrentMonth: boolean;
}

export default function Toolbar({
  theme,
  isDarkMode,
  onToggleDarkMode,
  onGoToToday,
  onExportNotes,
  isCurrentMonth,
}: ToolbarProps) {
  return (
    <div className="flex items-center justify-between mb-4">
      {/* Left: Today button */}
      <button
        onClick={onGoToToday}
        disabled={isCurrentMonth}
        className={`
          flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-sm
          transition-all duration-200 hover:scale-105
          disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
        `}
        style={{
          backgroundColor: isCurrentMonth ? (isDarkMode ? '#374151' : '#E5E7EB') : theme.primary,
          color: isCurrentMonth ? (isDarkMode ? '#6B7280' : '#9CA3AF') : 'white',
        }}
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        Today
      </button>

      {/* Right: Actions */}
      <div className="flex items-center gap-2">
        {/* Export button */}
        <button
          onClick={onExportNotes}
          className="p-2 rounded-lg transition-all duration-200 hover:scale-110"
          style={{ 
            backgroundColor: isDarkMode ? theme.primary + '30' : theme.primaryLight, 
            color: theme.primary 
          }}
          title="Export Notes"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
        </button>

        {/* Dark mode toggle */}
        <button
          onClick={onToggleDarkMode}
          className="p-2 rounded-lg transition-all duration-200 hover:scale-110"
          style={{ 
            backgroundColor: isDarkMode ? theme.primary + '30' : theme.primaryLight, 
            color: theme.primary 
          }}
          title={isDarkMode ? 'Light Mode' : 'Dark Mode'}
        >
          {isDarkMode ? (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          )}
        </button>

        {/* Keyboard shortcuts hint */}
        <div 
          className="hidden md:flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs"
          style={{ 
            backgroundColor: isDarkMode ? theme.primary + '30' : theme.primaryLight, 
            color: theme.primary 
          }}
        >
          <kbd className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${isDarkMode ? 'bg-gray-700 text-gray-300' : 'bg-white/50 text-gray-700'}`}>←</kbd>
          <kbd className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${isDarkMode ? 'bg-gray-700 text-gray-300' : 'bg-white/50 text-gray-700'}`}>→</kbd>
          <span className="ml-1">Navigate</span>
        </div>
      </div>
    </div>
  );
}
