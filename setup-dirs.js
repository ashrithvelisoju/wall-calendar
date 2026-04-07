const fs = require('fs');
const path = require('path');

const baseDir = __dirname;

// Create directories
const dirs = ['src/types', 'src/components', 'src/hooks', 'src/utils'];
dirs.forEach(dir => {
  const fullPath = path.join(baseDir, dir);
  fs.mkdirSync(fullPath, { recursive: true });
  console.log(`Created directory: ${fullPath}`);
});

// File contents
const files = {
  'src/types/calendar.ts': `export interface DateSelection {
  startDate: Date | null;
  endDate: Date | null;
}

export interface CalendarState {
  currentMonth: Date;
  selectedRange: DateSelection;
  hoverDate: Date | null;
  notes: Record<string, string>;
  isSelectingRange: boolean;
}

export interface DayInfo {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  isStartDate: boolean;
  isEndDate: boolean;
  isInRange: boolean;
  isHoverPreview: boolean;
  dayNumber: number;
}

export type CalendarAction =
  | { type: 'SET_MONTH'; payload: Date }
  | { type: 'NEXT_MONTH' }
  | { type: 'PREV_MONTH' }
  | { type: 'SELECT_DATE'; payload: Date }
  | { type: 'SET_HOVER_DATE'; payload: Date | null }
  | { type: 'CANCEL_SELECTION' }
  | { type: 'UPDATE_NOTE'; payload: { monthKey: string; note: string } }
  | { type: 'LOAD_NOTES'; payload: Record<string, string> };
`,

  'src/utils/dateUtils.ts': `import { DayInfo, DateSelection } from '../types/calendar';

export function getMonthDays(date: Date, selectedRange: DateSelection, hoverDate: Date | null, isSelectingRange: boolean): DayInfo[] {
  const year = date.getFullYear();
  const month = date.getMonth();
  
  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  
  // Get the day of week (0 = Sunday, adjust for Monday start)
  let startDayOfWeek = firstDayOfMonth.getDay() - 1;
  if (startDayOfWeek < 0) startDayOfWeek = 6;
  
  const daysInMonth = lastDayOfMonth.getDate();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const days: DayInfo[] = [];
  
  // Previous month days
  const prevMonth = new Date(year, month, 0);
  const prevMonthDays = prevMonth.getDate();
  for (let i = startDayOfWeek - 1; i >= 0; i--) {
    const dayNum = prevMonthDays - i;
    const dayDate = new Date(year, month - 1, dayNum);
    days.push(createDayInfo(dayDate, false, today, selectedRange, hoverDate, isSelectingRange));
  }
  
  // Current month days
  for (let day = 1; day <= daysInMonth; day++) {
    const dayDate = new Date(year, month, day);
    days.push(createDayInfo(dayDate, true, today, selectedRange, hoverDate, isSelectingRange));
  }
  
  // Next month days to fill grid (6 rows * 7 cols = 42)
  const remainingDays = 42 - days.length;
  for (let day = 1; day <= remainingDays; day++) {
    const dayDate = new Date(year, month + 1, day);
    days.push(createDayInfo(dayDate, false, today, selectedRange, hoverDate, isSelectingRange));
  }
  
  return days;
}

function createDayInfo(
  date: Date,
  isCurrentMonth: boolean,
  today: Date,
  selectedRange: DateSelection,
  hoverDate: Date | null,
  isSelectingRange: boolean
): DayInfo {
  const { startDate, endDate } = selectedRange;
  
  const isToday = isSameDay(date, today);
  const isStartDate = startDate ? isSameDay(date, startDate) : false;
  const isEndDate = endDate ? isSameDay(date, endDate) : false;
  
  let isInRange = false;
  let isHoverPreview = false;
  
  if (startDate && endDate) {
    isInRange = isWithinRange(date, startDate, endDate);
  } else if (startDate && isSelectingRange && hoverDate) {
    const rangeStart = startDate < hoverDate ? startDate : hoverDate;
    const rangeEnd = startDate < hoverDate ? hoverDate : startDate;
    isHoverPreview = isWithinRange(date, rangeStart, rangeEnd) && !isSameDay(date, startDate);
  }
  
  return {
    date,
    isCurrentMonth,
    isToday,
    isStartDate,
    isEndDate,
    isInRange,
    isHoverPreview,
    dayNumber: date.getDate(),
  };
}

export function formatMonthYear(date: Date): string {
  const months = [
    'JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE',
    'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'
  ];
  return \`\${months[date.getMonth()]} \${date.getFullYear()}\`;
}

export function getMonthKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  return \`\${year}-\${month}\`;
}

export function isSameDay(date1: Date, date2: Date): boolean {
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  );
}

export function isWithinRange(date: Date, start: Date, end: Date): boolean {
  const time = date.getTime();
  const startTime = start.getTime();
  const endTime = end.getTime();
  return time >= Math.min(startTime, endTime) && time <= Math.max(startTime, endTime);
}

export function addMonths(date: Date, months: number): Date {
  const result = new Date(date);
  result.setMonth(result.getMonth() + months);
  return result;
}

export const WEEKDAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
`,

  'src/hooks/useCalendar.ts': `'use client';

import { useReducer, useCallback, useEffect } from 'react';
import { CalendarState, CalendarAction, DateSelection } from '../types/calendar';
import { addMonths, getMonthKey } from '../utils/dateUtils';

const NOTES_STORAGE_KEY = 'wall-calendar-notes';

const initialState: CalendarState = {
  currentMonth: new Date(),
  selectedRange: { startDate: null, endDate: null },
  hoverDate: null,
  notes: {},
  isSelectingRange: false,
};

function calendarReducer(state: CalendarState, action: CalendarAction): CalendarState {
  switch (action.type) {
    case 'SET_MONTH':
      return { ...state, currentMonth: action.payload };
    
    case 'NEXT_MONTH':
      return { ...state, currentMonth: addMonths(state.currentMonth, 1) };
    
    case 'PREV_MONTH':
      return { ...state, currentMonth: addMonths(state.currentMonth, -1) };
    
    case 'SELECT_DATE': {
      const clickedDate = action.payload;
      const { startDate, endDate } = state.selectedRange;
      
      if (!state.isSelectingRange) {
        // Start a new selection
        return {
          ...state,
          selectedRange: { startDate: clickedDate, endDate: null },
          isSelectingRange: true,
        };
      } else {
        // Complete the selection
        let newStart = startDate;
        let newEnd = clickedDate;
        
        // Swap if end is before start
        if (startDate && clickedDate < startDate) {
          newStart = clickedDate;
          newEnd = startDate;
        }
        
        return {
          ...state,
          selectedRange: { startDate: newStart, endDate: newEnd },
          isSelectingRange: false,
          hoverDate: null,
        };
      }
    }
    
    case 'SET_HOVER_DATE':
      return { ...state, hoverDate: action.payload };
    
    case 'CANCEL_SELECTION':
      return {
        ...state,
        selectedRange: { startDate: null, endDate: null },
        isSelectingRange: false,
        hoverDate: null,
      };
    
    case 'UPDATE_NOTE': {
      const newNotes = { ...state.notes, [action.payload.monthKey]: action.payload.note };
      // Save to localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(newNotes));
      }
      return { ...state, notes: newNotes };
    }
    
    case 'LOAD_NOTES':
      return { ...state, notes: action.payload };
    
    default:
      return state;
  }
}

export function useCalendar() {
  const [state, dispatch] = useReducer(calendarReducer, initialState);
  
  // Load notes from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedNotes = localStorage.getItem(NOTES_STORAGE_KEY);
      if (savedNotes) {
        try {
          const parsed = JSON.parse(savedNotes);
          dispatch({ type: 'LOAD_NOTES', payload: parsed });
        } catch (e) {
          console.error('Failed to parse saved notes:', e);
        }
      }
    }
  }, []);
  
  // Keyboard listener for escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && state.isSelectingRange) {
        dispatch({ type: 'CANCEL_SELECTION' });
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [state.isSelectingRange]);
  
  const goToNextMonth = useCallback(() => dispatch({ type: 'NEXT_MONTH' }), []);
  const goToPrevMonth = useCallback(() => dispatch({ type: 'PREV_MONTH' }), []);
  const selectDate = useCallback((date: Date) => dispatch({ type: 'SELECT_DATE', payload: date }), []);
  const setHoverDate = useCallback((date: Date | null) => dispatch({ type: 'SET_HOVER_DATE', payload: date }), []);
  const cancelSelection = useCallback(() => dispatch({ type: 'CANCEL_SELECTION' }), []);
  const updateNote = useCallback((note: string) => {
    const monthKey = getMonthKey(state.currentMonth);
    dispatch({ type: 'UPDATE_NOTE', payload: { monthKey, note } });
  }, [state.currentMonth]);
  
  const currentMonthKey = getMonthKey(state.currentMonth);
  const currentNote = state.notes[currentMonthKey] || '';
  
  return {
    state,
    currentMonthKey,
    currentNote,
    goToNextMonth,
    goToPrevMonth,
    selectDate,
    setHoverDate,
    cancelSelection,
    updateNote,
  };
}
`,

  'src/components/CalendarHero.tsx': `'use client';

import React from 'react';
import { formatMonthYear } from '../utils/dateUtils';

interface CalendarHeroProps {
  currentMonth: Date;
}

// Seasonal Unsplash images for each month
const getSeasonalImage = (month: number): string => {
  const seasonalImages: Record<number, string> = {
    0: 'https://images.unsplash.com/photo-1491002052546-bf38f186af56?w=1200&h=400&fit=crop', // January - Winter
    1: 'https://images.unsplash.com/photo-1518001589385-dde9b9110974?w=1200&h=400&fit=crop', // February - Valentine/Winter
    2: 'https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?w=1200&h=400&fit=crop', // March - Spring flowers
    3: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=1200&h=400&fit=crop', // April - Spring
    4: 'https://images.unsplash.com/photo-1495107334309-fcf20504a5ab?w=1200&h=400&fit=crop', // May - Flowers
    5: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&h=400&fit=crop', // June - Summer beach
    6: 'https://images.unsplash.com/photo-1476611338391-6f395a0ebc7b?w=1200&h=400&fit=crop', // July - Summer sun
    7: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200&h=400&fit=crop', // August - Landscape
    8: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&h=400&fit=crop', // September - Early autumn
    9: 'https://images.unsplash.com/photo-1476820865390-c52aeebb9891?w=1200&h=400&fit=crop', // October - Autumn leaves
    10: 'https://images.unsplash.com/photo-1510272839903-f24f9213e29a?w=1200&h=400&fit=crop', // November - Late autumn
    11: 'https://images.unsplash.com/photo-1482517967863-00e15c9b44be?w=1200&h=400&fit=crop', // December - Winter snow
  };
  return seasonalImages[month] || seasonalImages[0];
};

export default function CalendarHero({ currentMonth }: CalendarHeroProps) {
  const month = currentMonth.getMonth();
  const imageUrl = getSeasonalImage(month);
  const monthYearText = formatMonthYear(currentMonth);
  
  return (
    <div className="relative w-full h-48 md:h-56 lg:h-64 overflow-hidden rounded-t-2xl">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-700 ease-in-out"
        style={{ backgroundImage: \`url('\${imageUrl}')\` }}
      >
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
      </div>
      
      {/* Month/Year Text */}
      <div className="absolute bottom-4 left-6 md:bottom-6 md:left-8">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-wider drop-shadow-lg">
          <span className="text-blue-400">{monthYearText.split(' ')[0]}</span>
          <span className="ml-3 text-white/90">{monthYearText.split(' ')[1]}</span>
        </h2>
      </div>
    </div>
  );
}
`,

  'src/components/MonthHeader.tsx': `'use client';

import React from 'react';
import { WEEKDAYS } from '../utils/dateUtils';

interface MonthHeaderProps {
  onPrevMonth: () => void;
  onNextMonth: () => void;
}

export default function MonthHeader({ onPrevMonth, onNextMonth }: MonthHeaderProps) {
  return (
    <div className="px-4 py-3">
      {/* Navigation */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={onPrevMonth}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
          aria-label="Previous month"
        >
          <svg
            className="w-5 h-5 text-gray-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
        
        <span className="text-sm font-medium text-gray-500">Navigate</span>
        
        <button
          onClick={onNextMonth}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
          aria-label="Next month"
        >
          <svg
            className="w-5 h-5 text-gray-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
      
      {/* Weekday Labels */}
      <div className="grid grid-cols-7 gap-1">
        {WEEKDAYS.map((day) => (
          <div
            key={day}
            className="text-center text-xs font-semibold text-gray-500 py-2"
          >
            {day}
          </div>
        ))}
      </div>
    </div>
  );
}
`,

  'src/components/DayCell.tsx': `'use client';

import React from 'react';
import { DayInfo } from '../types/calendar';

interface DayCellProps {
  day: DayInfo;
  onClick: (date: Date) => void;
  onHover: (date: Date | null) => void;
}

export default function DayCell({ day, onClick, onHover }: DayCellProps) {
  const {
    date,
    dayNumber,
    isCurrentMonth,
    isToday,
    isStartDate,
    isEndDate,
    isInRange,
    isHoverPreview,
  } = day;
  
  const handleClick = () => {
    onClick(date);
  };
  
  const handleMouseEnter = () => {
    onHover(date);
  };
  
  const handleMouseLeave = () => {
    onHover(null);
  };
  
  // Build class names
  const baseClasses = 'relative w-full aspect-square flex items-center justify-center text-sm font-medium transition-all duration-150 cursor-pointer select-none';
  
  let stateClasses = '';
  
  if (!isCurrentMonth) {
    // Ghost days from other months
    stateClasses = 'text-gray-300 hover:bg-gray-50';
  } else if (isStartDate || isEndDate) {
    // Start or end date - blue background, white text, rounded
    stateClasses = 'bg-blue-500 text-white rounded-full hover:bg-blue-600 shadow-md';
  } else if (isInRange) {
    // In range - light blue background
    stateClasses = 'bg-blue-100 text-blue-800 hover:bg-blue-200';
  } else if (isHoverPreview) {
    // Hover preview - very light blue
    stateClasses = 'bg-blue-50 text-blue-600';
  } else {
    // Default state
    stateClasses = 'text-gray-700 hover:bg-gray-100';
  }
  
  // Today indicator
  const todayClasses = isToday && !isStartDate && !isEndDate
    ? 'ring-2 ring-blue-500 ring-offset-1 rounded-full'
    : '';
  
  return (
    <button
      className={\`\${baseClasses} \${stateClasses} \${todayClasses}\`}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{ minHeight: '44px', minWidth: '44px' }}
      aria-label={\`\${date.toLocaleDateString()}\${isToday ? ' (Today)' : ''}\`}
    >
      {dayNumber}
    </button>
  );
}
`,

  'src/components/DateGrid.tsx': `'use client';

import React from 'react';
import DayCell from './DayCell';
import { DayInfo } from '../types/calendar';

interface DateGridProps {
  days: DayInfo[];
  onSelectDate: (date: Date) => void;
  onHoverDate: (date: Date | null) => void;
}

export default function DateGrid({ days, onSelectDate, onHoverDate }: DateGridProps) {
  return (
    <div className="px-4 pb-4">
      <div className="grid grid-cols-7 gap-1">
        {days.map((day, index) => (
          <DayCell
            key={\`\${day.date.toISOString()}-\${index}\`}
            day={day}
            onClick={onSelectDate}
            onHover={onHoverDate}
          />
        ))}
      </div>
    </div>
  );
}
`,

  'src/components/NotesPanel.tsx': `'use client';

import React, { useRef, useEffect } from 'react';
import { formatMonthYear } from '../utils/dateUtils';

interface NotesPanelProps {
  currentMonth: Date;
  note: string;
  onNoteChange: (note: string) => void;
}

export default function NotesPanel({ currentMonth, note, onNoteChange }: NotesPanelProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  
  // Auto-resize textarea
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = Math.max(textarea.scrollHeight, 200) + 'px';
    }
  }, [note]);
  
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onNoteChange(e.target.value);
  };
  
  const monthName = formatMonthYear(currentMonth).split(' ')[0];
  
  return (
    <div className="flex flex-col h-full bg-amber-50/50 rounded-2xl p-4 border border-amber-100">
      {/* Header */}
      <div className="flex items-center justify-between mb-3 pb-2 border-b border-amber-200/50">
        <h3 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
          <svg className="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
          Notes for {monthName}
        </h3>
        <span className="text-xs text-gray-400">Auto-saved</span>
      </div>
      
      {/* Lined Paper Textarea */}
      <div className="relative flex-1 min-h-[200px]">
        <div className="lined-paper absolute inset-0 pointer-events-none" />
        <textarea
          ref={textareaRef}
          value={note}
          onChange={handleChange}
          placeholder="Add your notes for this month..."
          className="w-full h-full min-h-[200px] p-3 bg-transparent resize-none focus:outline-none text-gray-700 placeholder-gray-400 text-sm leading-7 font-sans relative z-10"
          style={{ lineHeight: '28px' }}
        />
      </div>
    </div>
  );
}
`,

  'src/components/WallCalendar.tsx': `'use client';

import React from 'react';
import CalendarHero from './CalendarHero';
import MonthHeader from './MonthHeader';
import DateGrid from './DateGrid';
import NotesPanel from './NotesPanel';
import { useCalendar } from '../hooks/useCalendar';
import { getMonthDays } from '../utils/dateUtils';

export default function WallCalendar() {
  const {
    state,
    currentNote,
    goToNextMonth,
    goToPrevMonth,
    selectDate,
    setHoverDate,
    updateNote,
  } = useCalendar();
  
  const days = getMonthDays(
    state.currentMonth,
    state.selectedRange,
    state.hoverDate,
    state.isSelectingRange
  );
  
  // Selection status message
  const getSelectionStatus = () => {
    const { startDate, endDate } = state.selectedRange;
    if (startDate && endDate) {
      const options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };
      const start = startDate.toLocaleDateString('en-US', options);
      const end = endDate.toLocaleDateString('en-US', options);
      return \`Selected: \${start} - \${end}\`;
    }
    if (state.isSelectingRange && startDate) {
      return 'Click another date to complete selection';
    }
    return 'Click a date to start selection';
  };
  
  return (
    <div className="w-full max-w-[1100px] mx-auto">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
        {/* Main Layout - Responsive grid */}
        <div className="xl:flex">
          {/* Left Section - Hero + Calendar */}
          <div className="xl:flex-1 xl:border-r xl:border-gray-100">
            {/* Hero Image */}
            <CalendarHero currentMonth={state.currentMonth} />
            
            {/* Calendar Section */}
            <div className="p-2">
              <MonthHeader
                onPrevMonth={goToPrevMonth}
                onNextMonth={goToNextMonth}
              />
              <DateGrid
                days={days}
                onSelectDate={selectDate}
                onHoverDate={setHoverDate}
              />
              
              {/* Selection Status */}
              <div className="px-4 pb-4">
                <p className="text-xs text-center text-gray-500 bg-gray-50 rounded-lg py-2 px-3">
                  {getSelectionStatus()}
                  {state.isSelectingRange && (
                    <span className="ml-2 text-gray-400">(Press Esc to cancel)</span>
                  )}
                </p>
              </div>
            </div>
          </div>
          
          {/* Right Section - Notes Panel */}
          <div className="xl:w-80 p-4 bg-gray-50/50">
            <NotesPanel
              currentMonth={state.currentMonth}
              note={currentNote}
              onNoteChange={updateNote}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
`
};

// Write all files
Object.entries(files).forEach(([filePath, content]) => {
  const fullPath = path.join(baseDir, filePath);
  const dir = path.dirname(fullPath);
  
  // Ensure directory exists
  fs.mkdirSync(dir, { recursive: true });
  
  // Write file
  fs.writeFileSync(fullPath, content, 'utf8');
  console.log(\`Created: \${filePath}\`);
});

console.log('\\nAll files created successfully!');
console.log('\\nNext steps:');
console.log('1. Update src/app/page.tsx');
console.log('2. Update src/app/globals.css');
console.log('3. Run: npm run dev');
