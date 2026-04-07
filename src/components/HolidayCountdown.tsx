'use client';

import { useMemo } from 'react';
import { startOfDay } from 'date-fns';
import { getHolidayForDate } from '@/utils/holidays';
import { MonthTheme } from '@/utils/themes';

interface HolidayCountdownProps {
  currentMonth: Date;
  theme: MonthTheme;
}

interface UpcomingHoliday {
  date: Date;
  name: string;
  emoji: string;
  daysUntil: number;
}

export default function HolidayCountdown({ currentMonth, theme }: HolidayCountdownProps) {
  const upcomingHolidays = useMemo(() => {
    const today = startOfDay(new Date());
    const holidays: UpcomingHoliday[] = [];

    // Check next 365 days for holidays
    for (let i = 0; i < 365; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(today.getDate() + i);
      
      const holiday = getHolidayForDate(checkDate);
      if (holiday) {
        holidays.push({
          date: checkDate,
          name: holiday.name,
          emoji: holiday.emoji,
          daysUntil: i,
        });
      }
      
      if (holidays.length >= 3) break;
    }

    return holidays;
  }, [currentMonth]);

  if (upcomingHolidays.length === 0) return null;

  const nextHoliday = upcomingHolidays[0];

  return (
    <div 
      className="rounded-xl p-4 mb-4 transition-all duration-300"
      style={{ backgroundColor: theme.primaryLight }}
    >
      <h3 className="text-xs font-semibold uppercase tracking-wide mb-3" style={{ color: theme.primary }}>
        🎉 Upcoming Holidays
      </h3>
      
      {/* Main countdown */}
      <div className="flex items-center gap-3 mb-3">
        <div 
          className="text-4xl w-16 h-16 flex items-center justify-center rounded-xl"
          style={{ backgroundColor: theme.primary }}
        >
          <span className="text-white font-bold">{nextHoliday.daysUntil}</span>
        </div>
        <div>
          <p className="text-2xl">{nextHoliday.emoji}</p>
          <p className="font-semibold text-gray-800">{nextHoliday.name}</p>
          <p className="text-xs text-gray-600">
            {nextHoliday.daysUntil === 0 
              ? "It's today! 🎊" 
              : nextHoliday.daysUntil === 1 
                ? "Tomorrow!" 
                : `${nextHoliday.daysUntil} days away`}
          </p>
        </div>
      </div>

      {/* Other upcoming */}
      {upcomingHolidays.length > 1 && (
        <div className="border-t pt-2 mt-2" style={{ borderColor: theme.primary + '30' }}>
          <p className="text-xs text-gray-700 mb-1 font-medium">Also coming up:</p>
          <div className="flex flex-wrap gap-2">
            {upcomingHolidays.slice(1).map((holiday, i) => (
              <span 
                key={i}
                className="text-xs px-2 py-1 rounded-full bg-white/70 text-gray-800 font-medium"
              >
                {holiday.emoji} {holiday.name} ({holiday.daysUntil}d)
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
