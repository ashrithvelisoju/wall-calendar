import {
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
import { DayInfo, DateSelection, DateNote } from '@/types/calendar';

export function getMonthDays(
  currentMonth: Date,
  selectedRange: DateSelection,
  hoverDate: Date | null,
  isSelectingRange: boolean,
  dateNotes: DateNote[] = []
): DayInfo[] {
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 1 });
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });

  const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd });
  const today = new Date();

  // Create a set of dates that have notes for quick lookup
  const datesWithNotes = new Set(
    dateNotes.map((note) => format(new Date(note.date), 'yyyy-MM-dd'))
  );

  return days.map((date) => {
    const isCurrentMonth = isSameMonth(date, currentMonth);
    const isToday = isSameDay(date, today);
    const isStartDate = selectedRange.startDate ? isSameDay(date, selectedRange.startDate) : false;
    const isEndDate = selectedRange.endDate ? isSameDay(date, selectedRange.endDate) : false;
    const dateKey = format(date, 'yyyy-MM-dd');
    const hasNotes = datesWithNotes.has(dateKey);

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
      hasNotes,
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
  0: 'https://images.unsplash.com/photo-1517299321609-52687d1bc55a?w=1200&h=600&fit=crop', // January - winter
  1: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=1200&h=600&fit=crop', // February - love/hearts
  2: 'https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?w=1200&h=600&fit=crop', // March - spring
  3: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=1200&h=600&fit=crop', // April - flowers
  4: 'https://images.unsplash.com/photo-1501973801540-537f08ccae7b?w=1200&h=600&fit=crop', // May - nature
  5: 'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=1200&h=600&fit=crop', // June - summer beach
  6: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&h=600&fit=crop', // July - beach
  7: 'https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?w=1200&h=600&fit=crop', // August - sunset
  8: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=1200&h=600&fit=crop', // September - fall
  9: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=600&fit=crop', // October - mountains
  10: 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?w=1200&h=600&fit=crop', // November - autumn
  11: 'https://images.unsplash.com/photo-1482517967863-00e15c9b44be?w=1200&h=600&fit=crop', // December - winter
};
