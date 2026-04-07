'use client';

import WallCalendar from '../components/WallCalendar';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-8 px-4 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-2">
            ✨ Interactive Wall Calendar
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base">
            Select date ranges, add notes, and navigate through months with style
          </p>
        </header>
        
        {/* Calendar Component */}
        <WallCalendar />
        
        {/* Footer */}
        <footer className="text-center mt-8 text-xs text-gray-500 dark:text-gray-600">
          <p>Built with Next.js, TypeScript, and Tailwind CSS</p>
          <p className="mt-1 text-[10px]">
            Press <kbd className="px-1 py-0.5 bg-gray-200 dark:bg-gray-700 rounded text-[9px]">T</kbd> for today • 
            <kbd className="px-1 py-0.5 bg-gray-200 dark:bg-gray-700 rounded text-[9px] ml-1">D</kbd> for dark mode • 
            <kbd className="px-1 py-0.5 bg-gray-200 dark:bg-gray-700 rounded text-[9px] ml-1">← →</kbd> to navigate
          </p>
        </footer>
      </div>
    </main>
  );
}
