const fs = require('fs');
const path = require('path');

const baseDir = process.cwd();

// Create directories
const dirs = [
  'src/types',
  'src/components',
  'src/hooks', 
  'src/utils'
];

dirs.forEach(dir => {
  const fullPath = path.join(baseDir, dir);
  if (!fs.existsSync(fullPath)) {
    fs.mkdirSync(fullPath, { recursive: true });
    console.log('Created:', dir);
  }
});

// File contents
const files = {
  'src/types/calendar.ts': `// Types for Interactive Wall Calendar Component

export interface DateSelection {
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

export interface MonthImages {
  [key: number]: string;
}

export type CalendarAction =
  | { type: 'SET_MONTH'; payload: Date }
  | { type: 'NEXT_MONTH' }
  | { type: 'PREV_MONTH' }
  | { type: 'SELECT_DATE'; payload: Date }
  | { type: 'HOVER_DATE'; payload: Date | null }
  | { type: 'CLEAR_SELECTION' }
  | { type: 'UPDATE_NOTES'; payload: { monthKey: string; text: string } };`,

  'src/utils/dateUtils.ts': `import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  isWithinInterval,
  format,
  addMonths,
  subMonths,
} from 'date-fns';
import { DayInfo, DateSelection } from '@/types/calendar';

export function getMonthDays(
  currentMonth: Date,
  selectedRange: DateSelection,
  hoverDate: Date | null,
  isSelectingRange: boolean
): DayInfo[] {
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 1 });
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });

  const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd });
  const today = new Date();

  return days.map((date) => {
    const isCurrentMonth = isSameMonth(date, currentMonth);
    const isToday = isSameDay(date, today);
    const isStartDate = selectedRange.startDate ? isSameDay(date, selectedRange.startDate) : false;
    const isEndDate = selectedRange.endDate ? isSameDay(date, selectedRange.endDate) : false;

    let isInRange = false;
    let isHoverPreview = false;

    if (selectedRange.startDate && selectedRange.endDate) {
      isInRange = isWithinInterval(date, {
        start: selectedRange.startDate,
        end: selectedRange.endDate,
      });
    } else if (isSelectingRange && selectedRange.startDate && hoverDate) {
      const rangeStart = selectedRange.startDate < hoverDate ? selectedRange.startDate : hoverDate;
      const rangeEnd = selectedRange.startDate < hoverDate ? hoverDate : selectedRange.startDate;
      isHoverPreview = isWithinInterval(date, { start: rangeStart, end: rangeEnd });
    }

    return {
      date,
      isCurrentMonth,
      isToday,
      isStartDate,
      isEndDate,
      isInRange: isInRange && !isStartDate && !isEndDate,
      isHoverPreview: isHoverPreview && !isStartDate,
      dayNumber: date.getDate(),
    };
  });
}

export function formatMonthYear(date: Date): { month: string; year: number } {
  return {
    month: format(date, 'MMMM').toUpperCase(),
    year: date.getFullYear(),
  };
}

export function getMonthKey(date: Date): string {
  return format(date, 'yyyy-MM');
}

export function getNextMonth(date: Date): Date {
  return addMonths(date, 1);
}

export function getPrevMonth(date: Date): Date {
  return subMonths(date, 1);
}

export const WEEKDAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

export const DEFAULT_HERO_IMAGES: Record<number, string> = {
  0: 'https://images.unsplash.com/photo-1517299321609-52687d1bc55a?w=1200&h=600&fit=crop',
  1: 'https://images.unsplash.com/photo-1486496146582-9f44c83ff7d9?w=1200&h=600&fit=crop',
  2: 'https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?w=1200&h=600&fit=crop',
  3: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=1200&h=600&fit=crop',
  4: 'https://images.unsplash.com/photo-1501973801540-537f08ccae7b?w=1200&h=600&fit=crop',
  5: 'https://images.unsplash.com/photo-1496256654245-8f3d0ef3bded?w=1200&h=600&fit=crop',
  6: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&h=600&fit=crop',
  7: 'https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?w=1200&h=600&fit=crop',
  8: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=1200&h=600&fit=crop',
  9: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=600&fit=crop',
  10: 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?w=1200&h=600&fit=crop',
  11: 'https://images.unsplash.com/photo-1482517967863-00e15c9b44be?w=1200&h=600&fit=crop',
};`,

  'src/hooks/useCalendar.ts': `'use client';

import { useReducer, useCallback, useEffect } from 'react';
import { CalendarState, CalendarAction, DateSelection } from '@/types/calendar';
import { getNextMonth, getPrevMonth, getMonthKey } from '@/utils/dateUtils';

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
      return { ...state, currentMonth: getNextMonth(state.currentMonth) };
    case 'PREV_MONTH':
      return { ...state, currentMonth: getPrevMonth(state.currentMonth) };
    case 'SELECT_DATE': {
      const clickedDate = action.payload;
      if (!state.isSelectingRange) {
        return {
          ...state,
          selectedRange: { startDate: clickedDate, endDate: null },
          isSelectingRange: true,
        };
      } else {
        const { startDate } = state.selectedRange;
        if (startDate && clickedDate < startDate) {
          return {
            ...state,
            selectedRange: { startDate: clickedDate, endDate: startDate },
            isSelectingRange: false,
          };
        }
        return {
          ...state,
          selectedRange: { startDate, endDate: clickedDate },
          isSelectingRange: false,
        };
      }
    }
    case 'HOVER_DATE':
      return { ...state, hoverDate: action.payload };
    case 'CLEAR_SELECTION':
      return {
        ...state,
        selectedRange: { startDate: null, endDate: null },
        isSelectingRange: false,
        hoverDate: null,
      };
    case 'UPDATE_NOTES':
      return {
        ...state,
        notes: { ...state.notes, [action.payload.monthKey]: action.payload.text },
      };
    default:
      return state;
  }
}

export function useCalendar(onRangeSelect?: (range: DateSelection) => void) {
  const [state, dispatch] = useReducer(calendarReducer, initialState);

  const nextMonth = useCallback(() => dispatch({ type: 'NEXT_MONTH' }), []);
  const prevMonth = useCallback(() => dispatch({ type: 'PREV_MONTH' }), []);
  
  const selectDate = useCallback((date: Date) => {
    dispatch({ type: 'SELECT_DATE', payload: date });
  }, []);

  const hoverDate = useCallback((date: Date | null) => {
    dispatch({ type: 'HOVER_DATE', payload: date });
  }, []);

  const clearSelection = useCallback(() => {
    dispatch({ type: 'CLEAR_SELECTION' });
  }, []);

  const updateNotes = useCallback((text: string) => {
    const monthKey = getMonthKey(state.currentMonth);
    dispatch({ type: 'UPDATE_NOTES', payload: { monthKey, text } });
  }, [state.currentMonth]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && state.isSelectingRange) {
        clearSelection();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [state.isSelectingRange, clearSelection]);

  useEffect(() => {
    if (onRangeSelect && state.selectedRange.startDate && state.selectedRange.endDate) {
      onRangeSelect(state.selectedRange);
    }
  }, [state.selectedRange, onRangeSelect]);

  return {
    state,
    nextMonth,
    prevMonth,
    selectDate,
    hoverDate,
    clearSelection,
    updateNotes,
  };
}`,

  'src/components/CalendarHero.tsx': `'use client';

import Image from 'next/image';

interface CalendarHeroProps {
  imageUrl: string;
  month: string;
  year: number;
}

export default function CalendarHero({ imageUrl, month, year }: CalendarHeroProps) {
  return (
    <div className="relative w-full h-48 md:h-64 lg:h-72 overflow-hidden rounded-t-2xl">
      <Image
        src={imageUrl}
        alt={\`\${month} \${year}\`}
        fill
        className="object-cover"
        priority
        unoptimized
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      <div className="absolute bottom-4 right-4 md:bottom-6 md:right-6 text-right">
        <p className="text-white/90 text-lg md:text-xl font-medium">{year}</p>
        <h2 className="text-white text-2xl md:text-4xl lg:text-5xl font-bold tracking-wide">
          {month}
        </h2>
      </div>
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 100 10" preserveAspectRatio="none" className="w-full h-8 md:h-12">
          <path d="M0,10 Q25,0 50,5 T100,10 L100,10 L0,10 Z" fill="#3B82F6" />
        </svg>
      </div>
    </div>
  );
}`,

  'src/components/MonthHeader.tsx': `'use client';

import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/solid';
import { WEEKDAYS } from '@/utils/dateUtils';

interface MonthHeaderProps {
  onPrevMonth: () => void;
  onNextMonth: () => void;
}

export default function MonthHeader({ onPrevMonth, onNextMonth }: MonthHeaderProps) {
  return (
    <div className="bg-white px-2 md:px-4">
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={onPrevMonth}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors touch-target"
          aria-label="Previous month"
        >
          <ChevronLeftIcon className="w-5 h-5 md:w-6 md:h-6 text-gray-600" />
        </button>
        <button
          onClick={onNextMonth}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors touch-target"
          aria-label="Next month"
        >
          <ChevronRightIcon className="w-5 h-5 md:w-6 md:h-6 text-gray-600" />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1">
        {WEEKDAYS.map((day) => (
          <div
            key={day}
            className="text-center text-xs md:text-sm font-semibold text-gray-500 py-2"
          >
            {day}
          </div>
        ))}
      </div>
    </div>
  );
}`,

  'src/components/DayCell.tsx': `'use client';

import { DayInfo } from '@/types/calendar';
import { cn } from '@/utils/cn';

interface DayCellProps {
  dayInfo: DayInfo;
  onClick: (date: Date) => void;
  onHover: (date: Date | null) => void;
}

export default function DayCell({ dayInfo, onClick, onHover }: DayCellProps) {
  const {
    date,
    isCurrentMonth,
    isToday,
    isStartDate,
    isEndDate,
    isInRange,
    isHoverPreview,
    dayNumber,
  } = dayInfo;

  return (
    <button
      onClick={() => onClick(date)}
      onMouseEnter={() => onHover(date)}
      onMouseLeave={() => onHover(null)}
      className={cn(
        'relative w-full aspect-square flex items-center justify-center',
        'text-sm md:text-base font-medium transition-all duration-150',
        'touch-target rounded-lg',
        !isCurrentMonth && 'opacity-30',
        isCurrentMonth && !isStartDate && !isEndDate && !isInRange && !isHoverPreview && 'hover:bg-blue-50',
        isToday && !isStartDate && !isEndDate && 'ring-2 ring-blue-500 ring-inset',
        (isStartDate || isEndDate) && 'bg-blue-500 text-white rounded-lg shadow-md',
        isInRange && 'bg-blue-100 rounded-none',
        isHoverPreview && !isStartDate && 'bg-blue-50 rounded-none',
        isStartDate && isInRange && 'rounded-l-lg rounded-r-none',
        isEndDate && isInRange && 'rounded-r-lg rounded-l-none',
      )}
      disabled={!isCurrentMonth}
    >
      {dayNumber}
    </button>
  );
}`,

  'src/utils/cn.ts': `import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}`,

  'src/components/DateGrid.tsx': `'use client';

import { getMonthDays } from '@/utils/dateUtils';
import { DateSelection } from '@/types/calendar';
import DayCell from './DayCell';

interface DateGridProps {
  currentMonth: Date;
  selectedRange: DateSelection;
  hoverDate: Date | null;
  isSelectingRange: boolean;
  onDateClick: (date: Date) => void;
  onDateHover: (date: Date | null) => void;
}

export default function DateGrid({
  currentMonth,
  selectedRange,
  hoverDate,
  isSelectingRange,
  onDateClick,
  onDateHover,
}: DateGridProps) {
  const days = getMonthDays(currentMonth, selectedRange, hoverDate, isSelectingRange);

  return (
    <div className="grid grid-cols-7 gap-1 px-2 md:px-4 pb-4">
      {days.map((dayInfo, index) => (
        <DayCell
          key={index}
          dayInfo={dayInfo}
          onClick={onDateClick}
          onHover={onDateHover}
        />
      ))}
    </div>
  );
}`,

  'src/components/NotesPanel.tsx': `'use client';

import { useEffect, useRef } from 'react';

interface NotesPanelProps {
  notes: string;
  onNotesChange: (text: string) => void;
  monthLabel: string;
}

export default function NotesPanel({ notes, onNotesChange, monthLabel }: NotesPanelProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = \`\${Math.max(200, textareaRef.current.scrollHeight)}px\`;
    }
  }, [notes]);

  return (
    <div className="bg-white rounded-2xl p-4 md:p-6 shadow-lg border border-gray-100">
      <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
        Notes - {monthLabel}
      </h3>
      <div className="lined-paper rounded-lg overflow-hidden">
        <textarea
          ref={textareaRef}
          value={notes}
          onChange={(e) => onNotesChange(e.target.value)}
          placeholder="Add your notes here..."
          className="w-full min-h-[200px] p-4 bg-transparent resize-none
                     text-gray-700 placeholder:text-gray-400
                     focus:outline-none focus:ring-0 border-0
                     font-mono text-sm leading-[28px]"
          style={{ lineHeight: '28px' }}
        />
      </div>
    </div>
  );
}`,

  'src/components/WallCalendar.tsx': `'use client';

import { useCalendar } from '@/hooks/useCalendar';
import { formatMonthYear, getMonthKey, DEFAULT_HERO_IMAGES } from '@/utils/dateUtils';
import { DateSelection, MonthImages } from '@/types/calendar';
import CalendarHero from './CalendarHero';
import MonthHeader from './MonthHeader';
import DateGrid from './DateGrid';
import NotesPanel from './NotesPanel';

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
    selectDate,
    hoverDate,
    updateNotes,
  } = useCalendar(onRangeSelect);

  const { month, year } = formatMonthYear(state.currentMonth);
  const monthKey = getMonthKey(state.currentMonth);
  const heroImage = heroImages[state.currentMonth.getMonth()] || heroImages[0];
  const currentNotes = state.notes[monthKey] || '';

  return (
    <div className={\`wall-calendar w-full max-w-[1100px] mx-auto \${className}\`}>
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1 bg-white rounded-2xl shadow-xl overflow-hidden">
          <CalendarHero imageUrl={heroImage} month={month} year={year} />
          <MonthHeader onPrevMonth={prevMonth} onNextMonth={nextMonth} />
          <DateGrid
            currentMonth={state.currentMonth}
            selectedRange={state.selectedRange}
            hoverDate={state.hoverDate}
            isSelectingRange={state.isSelectingRange}
            onDateClick={selectDate}
            onDateHover={hoverDate}
          />
        </div>
        <div className="w-full lg:w-80">
          <NotesPanel
            notes={currentNotes}
            onNotesChange={updateNotes}
            monthLabel={\`\${month} \${year}\`}
          />
        </div>
      </div>
      {state.selectedRange.startDate && (
        <div className="mt-4 text-center text-sm text-gray-600">
          Selected: {state.selectedRange.startDate.toLocaleDateString()}
          {state.selectedRange.endDate && (
            <> to {state.selectedRange.endDate.toLocaleDateString()}</>
          )}
        </div>
      )}
    </div>
  );
}`
};

// Write files
Object.entries(files).forEach(([filePath, content]) => {
  const fullPath = path.join(baseDir, filePath);
  fs.writeFileSync(fullPath, content);
  console.log('Created:', filePath);
});

console.log('\\nAll files created successfully!');
