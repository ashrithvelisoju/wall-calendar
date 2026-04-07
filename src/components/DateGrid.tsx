'use client';

import { isSameDay, isToday } from 'date-fns';
import { getMonthDays, WEEKDAYS } from '@/utils/dateUtils';
import { DateSelection, DateNote } from '@/types/calendar';
import { getHolidayForDate, Holiday } from '@/utils/holidays';
import { MonthTheme } from '@/utils/themes';
import DayCell from './DayCell';

interface DateGridProps {
  currentMonth: Date;
  selectedRange: DateSelection;
  selectedDate: Date | null;
  hoverDate: Date | null;
  isSelectingRange: boolean;
  dateNotes: DateNote[];
  theme: MonthTheme;
  isDarkMode?: boolean;
  todayPulse?: boolean;
  onDateClick: (date: Date) => void;
  onDateDoubleClick: (date: Date) => void;
  onDateHover: (date: Date | null) => void;
}

export default function DateGrid({
  currentMonth,
  selectedRange,
  selectedDate,
  hoverDate,
  isSelectingRange,
  dateNotes,
  theme,
  isDarkMode = false,
  todayPulse = false,
  onDateClick,
  onDateDoubleClick,
  onDateHover,
}: DateGridProps) {
  const days = getMonthDays(currentMonth, selectedRange, hoverDate, isSelectingRange, dateNotes);

  return (
    <div className={`px-2 md:px-4 pb-4 transition-colors duration-300 ${isDarkMode ? 'bg-gray-800' : ''}`}>
      {/* Weekday headers with theme */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {WEEKDAYS.map((day) => (
          <div
            key={day}
            className="text-center text-xs font-semibold py-2"
            style={{ color: theme.primary }}
          >
            {day}
          </div>
        ))}
      </div>
      
      {/* Date grid */}
      <div className="grid grid-cols-7 gap-1">
        {days.map((dayInfo, index) => {
          const holiday: Holiday | null = dayInfo.isCurrentMonth 
            ? getHolidayForDate(dayInfo.date) 
            : null;
          const isTodayDate = isToday(dayInfo.date);
          
          return (
            <DayCell
              key={index}
              dayInfo={dayInfo}
              isSelected={selectedDate ? isSameDay(dayInfo.date, selectedDate) : false}
              holiday={holiday}
              theme={theme}
              isDarkMode={isDarkMode}
              isPulsing={todayPulse && isTodayDate}
              onClick={onDateClick}
              onDoubleClick={onDateDoubleClick}
              onHover={onDateHover}
            />
          );
        })}
      </div>
    </div>
  );
}
