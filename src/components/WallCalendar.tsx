'use client';

import { useState, useCallback, useEffect } from 'react';
import { isSameMonth } from 'date-fns';
import { useCalendar } from '@/hooks/useCalendar';
import { useDarkMode } from '@/hooks/useDarkMode';
import { useSwipeGesture } from '@/hooks/useSwipeGesture';
import { formatMonthYear, getMonthKey, DEFAULT_HERO_IMAGES } from '@/utils/dateUtils';
import { getThemeForMonth, getThemeCSSVars } from '@/utils/themes';
import { getHolidayForDate } from '@/utils/holidays';
import { exportNotesToJSON } from '@/utils/exportNotes';
import { DateSelection, MonthImages } from '@/types/calendar';
import CalendarHero from './CalendarHero';
import MonthHeader from './MonthHeader';
import DateGrid from './DateGrid';
import NotesPanel from './NotesPanel';
import Toolbar from './Toolbar';
import HolidayCountdown from './HolidayCountdown';
import Confetti from './Confetti';

interface WallCalendarProps {
  initialMonth?: Date;
  onRangeSelect?: (range: DateSelection) => void;
  heroImages?: MonthImages;
  className?: string;
}

export default function WallCalendar({
  onRangeSelect,
  heroImages = DEFAULT_HERO_IMAGES,
  className = '',
}: WallCalendarProps) {
  const {
    state,
    nextMonth,
    prevMonth,
    goToMonth,
    selectDate,
    selectSingleDate,
    hoverDate,
    updateMonthNotes,
    addDateNote,
    deleteDateNote,
    addRangeNote,
    deleteRangeNote,
  } = useCalendar(onRangeSelect);

  const { isDarkMode, toggleDarkMode } = useDarkMode();
  const [flipDirection, setFlipDirection] = useState<'next' | 'prev' | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [todayPulse, setTodayPulse] = useState(false);

  const handlePrevMonth = useCallback(() => {
    setFlipDirection('prev');
    prevMonth();
    setTimeout(() => setFlipDirection(null), 700);
  }, [prevMonth]);

  const handleNextMonth = useCallback(() => {
    setFlipDirection('next');
    nextMonth();
    setTimeout(() => setFlipDirection(null), 700);
  }, [nextMonth]);

  const handleGoToToday = useCallback(() => {
    const today = new Date();
    if (!isSameMonth(state.currentMonth, today)) {
      setFlipDirection('next');
      goToMonth(today);
      setTimeout(() => setFlipDirection(null), 700);
    }
    setTodayPulse(true);
    setTimeout(() => setTodayPulse(false), 1000);
  }, [state.currentMonth, goToMonth]);

  const handleExportNotes = useCallback(() => {
    exportNotesToJSON(state.notes);
  }, [state.notes]);

  // Handle date click with confetti for holidays
  const handleDateClick = useCallback((date: Date) => {
    const holiday = getHolidayForDate(date);
    if (holiday) {
      setShowConfetti(true);
    }
    selectDate(date);
  }, [selectDate]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      
      switch (e.key) {
        case 'ArrowLeft':
          e.preventDefault();
          handlePrevMonth();
          break;
        case 'ArrowRight':
          e.preventDefault();
          handleNextMonth();
          break;
        case 't':
        case 'T':
          e.preventDefault();
          handleGoToToday();
          break;
        case 'd':
        case 'D':
          if (!e.ctrlKey && !e.metaKey) {
            e.preventDefault();
            toggleDarkMode();
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlePrevMonth, handleNextMonth, handleGoToToday, toggleDarkMode]);

  // Swipe gestures for mobile
  const swipeHandlers = useSwipeGesture({
    onSwipeLeft: handleNextMonth,
    onSwipeRight: handlePrevMonth,
  });

  const { month, year } = formatMonthYear(state.currentMonth);
  const monthKey = getMonthKey(state.currentMonth);
  const heroImage = heroImages[state.currentMonth.getMonth()] || heroImages[0];
  const currentMonthNotes = state.notes.monthNotes[monthKey] || '';
  const isCurrentMonth = isSameMonth(state.currentMonth, new Date());
  
  // Get theme for current month
  const theme = getThemeForMonth(state.currentMonth.getMonth());
  const cssVars = getThemeCSSVars(theme);

  return (
    <div 
      className={`wall-calendar w-full max-w-[1100px] mx-auto transition-all duration-500 ${className} ${isDarkMode ? 'dark' : ''}`}
      style={cssVars as React.CSSProperties}
      {...swipeHandlers}
    >
      {/* Confetti Effect */}
      <Confetti active={showConfetti} onComplete={() => setShowConfetti(false)} />

      {/* Toolbar */}
      <Toolbar
        theme={theme}
        isDarkMode={isDarkMode}
        onToggleDarkMode={toggleDarkMode}
        onGoToToday={handleGoToToday}
        onExportNotes={handleExportNotes}
        isCurrentMonth={isCurrentMonth}
      />

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Calendar Section */}
        <div className={`flex-1 rounded-2xl shadow-xl overflow-hidden transition-colors duration-300 ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <CalendarHero 
            imageUrl={heroImage} 
            month={month} 
            year={year}
            theme={theme}
            flipDirection={flipDirection}
          />
          <MonthHeader 
            theme={theme}
            isDarkMode={isDarkMode}
            onPrevMonth={handlePrevMonth} 
            onNextMonth={handleNextMonth} 
          />
          <DateGrid
            currentMonth={state.currentMonth}
            selectedRange={state.selectedRange}
            selectedDate={state.selectedDate}
            hoverDate={state.hoverDate}
            isSelectingRange={state.isSelectingRange}
            dateNotes={state.notes.dateNotes}
            theme={theme}
            isDarkMode={isDarkMode}
            todayPulse={todayPulse}
            onDateClick={handleDateClick}
            onDateDoubleClick={selectSingleDate}
            onDateHover={hoverDate}
          />
          
          {/* Selection Info */}
          <div className="px-4 pb-4">
            {state.selectedRange.startDate && (
              <div 
                className="text-center text-sm rounded-lg py-2 px-3 transition-all duration-300"
                style={{ backgroundColor: theme.primaryLight, color: theme.primary }}
              >
                📅 Range: {state.selectedRange.startDate.toLocaleDateString()}
                {state.selectedRange.endDate && (
                  <> → {state.selectedRange.endDate.toLocaleDateString()}</>
                )}
                {!state.selectedRange.endDate && (
                  <span className="ml-2 opacity-70">(Select end date)</span>
                )}
              </div>
            )}
            {state.selectedDate && !state.selectedRange.startDate && (
              <div 
                className="text-center text-sm rounded-lg py-2 px-3 transition-all duration-300"
                style={{ backgroundColor: theme.accentLight, color: theme.accent }}
              >
                📌 Date: {state.selectedDate.toLocaleDateString()}
              </div>
            )}
          </div>

          {/* Holiday Legend */}
          <div className="px-4 pb-4">
            <div className={`flex flex-wrap justify-center gap-3 text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-red-500"></span>
                Public Holiday
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                Cultural
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                Observance
              </span>
            </div>
          </div>
        </div>

        {/* Notes Section */}
        <div className="w-full lg:w-96 space-y-4">
          {/* Holiday Countdown */}
          <HolidayCountdown currentMonth={state.currentMonth} theme={theme} />
          
          <NotesPanel
            monthNotes={currentMonthNotes}
            dateNotes={state.notes.dateNotes}
            rangeNotes={state.notes.rangeNotes}
            selectedDate={state.selectedDate}
            selectedRange={state.selectedRange}
            monthLabel={`${month} ${year}`}
            theme={theme}
            isDarkMode={isDarkMode}
            onMonthNotesChange={updateMonthNotes}
            onAddDateNote={addDateNote}
            onDeleteDateNote={deleteDateNote}
            onAddRangeNote={addRangeNote}
            onDeleteRangeNote={deleteRangeNote}
          />
        </div>
      </div>

      {/* Instructions */}
      <div className={`mt-4 text-center text-xs ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
        <p className="hidden md:block">
          ← → Navigate months • T Today • D Dark mode • Click dates for range • Double-click for notes • Escape to clear
        </p>
        <p className="md:hidden">
          Swipe to navigate • Tap dates for range • Double-tap for notes
        </p>
      </div>
    </div>
  );
}
