'use client';

import { DayInfo } from '@/types/calendar';
import { Holiday } from '@/utils/holidays';
import { MonthTheme } from '@/utils/themes';
import { cn } from '@/utils/cn';

interface DayCellProps {
  dayInfo: DayInfo;
  isSelected: boolean;
  holiday?: Holiday | null;
  theme: MonthTheme;
  isDarkMode?: boolean;
  isPulsing?: boolean;
  onClick: (date: Date) => void;
  onDoubleClick: (date: Date) => void;
  onHover: (date: Date | null) => void;
}

export default function DayCell({ 
  dayInfo, 
  isSelected, 
  holiday,
  theme,
  isDarkMode = false,
  isPulsing = false,
  onClick, 
  onDoubleClick, 
  onHover 
}: DayCellProps) {
  const {
    date,
    isCurrentMonth,
    isToday,
    isStartDate,
    isEndDate,
    isInRange,
    isHoverPreview,
    dayNumber,
    hasNotes,
  } = dayInfo;

  // Generate theme-aware class names
  const themeStyles = {
    todayRing: { boxShadow: `inset 0 0 0 2px ${theme.primary}` },
    selected: { backgroundColor: theme.primary },
    inRange: { backgroundColor: isDarkMode ? theme.primary + '40' : theme.primaryLight },
    hoverPreview: { backgroundColor: isDarkMode ? theme.primary + '20' : theme.primaryLight, opacity: 0.7 },
  };

  return (
    <div className="relative group">
      <button
        onClick={() => onClick(date)}
        onDoubleClick={() => onDoubleClick(date)}
        onMouseEnter={() => onHover(date)}
        onMouseLeave={() => onHover(null)}
        className={cn(
          'relative w-full aspect-square flex flex-col items-center justify-center',
          'text-sm md:text-base font-medium transition-all duration-150',
          'touch-target rounded-lg',
          !isCurrentMonth && 'opacity-30',
          isCurrentMonth && !isStartDate && !isEndDate && !isInRange && !isHoverPreview && !isSelected && (isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'),
          isStartDate && isInRange && 'rounded-l-lg rounded-r-none',
          isEndDate && isInRange && 'rounded-r-lg rounded-l-none',
          isSelected && !isStartDate && !isEndDate && 'ring-2 ring-orange-400 bg-orange-50',
          holiday && isCurrentMonth && 'font-bold',
          isPulsing && isToday && 'animate-pulse-today',
          isDarkMode && isCurrentMonth && 'text-gray-100',
        )}
        style={{
          ...(isToday && !isStartDate && !isEndDate && !isSelected ? themeStyles.todayRing : {}),
          ...((isStartDate || isEndDate) ? themeStyles.selected : {}),
          ...(isInRange && !isStartDate && !isEndDate ? { ...themeStyles.inRange, borderRadius: 0 } : {}),
          ...(isHoverPreview && !isStartDate ? { ...themeStyles.hoverPreview, borderRadius: 0 } : {}),
          color: (isStartDate || isEndDate) ? 'white' : undefined,
        }}
        disabled={!isCurrentMonth}
      >
        {/* Holiday emoji - show above number */}
        {holiday && isCurrentMonth && (
          <span className="text-xs md:text-sm leading-none mb-0.5 select-none holiday-pulse" title={holiday.name}>
            {holiday.emoji}
          </span>
        )}
        
        <span className={holiday && isCurrentMonth ? 'text-xs md:text-sm' : ''}>
          {dayNumber}
        </span>
        
        {/* Note indicator dot */}
        {hasNotes && isCurrentMonth && !holiday && (
          <span className={cn(
            'absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full',
            (isStartDate || isEndDate) ? 'bg-white' : ''
          )} 
          style={{ backgroundColor: (isStartDate || isEndDate) ? 'white' : theme.accent }}
          />
        )}
      </button>

      {/* Holiday tooltip on hover */}
      {holiday && isCurrentMonth && (
        <div className="absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-1 px-2 py-1 bg-gray-900 text-white text-xs rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
          {holiday.emoji} {holiday.name}
          <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900" />
        </div>
      )}
    </div>
  );
}
