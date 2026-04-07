'use client';

export interface Holiday {
  name: string;
  emoji: string;
  type: 'public' | 'observance' | 'cultural';
}

// Fixed date holidays (month is 0-indexed)
const FIXED_HOLIDAYS: Record<string, Holiday> = {
  '0-1': { name: "New Year's Day", emoji: '🎉', type: 'public' },
  '0-15': { name: 'Martin Luther King Jr. Day', emoji: '✊', type: 'public' },
  '1-2': { name: 'Groundhog Day', emoji: '🦫', type: 'observance' },
  '1-14': { name: "Valentine's Day", emoji: '❤️', type: 'cultural' },
  '2-17': { name: "St. Patrick's Day", emoji: '☘️', type: 'cultural' },
  '3-1': { name: "April Fool's Day", emoji: '🤡', type: 'cultural' },
  '3-22': { name: 'Earth Day', emoji: '🌍', type: 'observance' },
  '4-5': { name: 'Cinco de Mayo', emoji: '🇲🇽', type: 'cultural' },
  '5-14': { name: 'Flag Day', emoji: '🇺🇸', type: 'observance' },
  '5-19': { name: 'Juneteenth', emoji: '✊', type: 'public' },
  '6-4': { name: 'Independence Day', emoji: '🎆', type: 'public' },
  '9-31': { name: 'Halloween', emoji: '🎃', type: 'cultural' },
  '10-11': { name: "Veterans Day", emoji: '🎖️', type: 'public' },
  '11-24': { name: 'Christmas Eve', emoji: '🎄', type: 'observance' },
  '11-25': { name: 'Christmas Day', emoji: '🎅', type: 'public' },
  '11-31': { name: "New Year's Eve", emoji: '🥂', type: 'observance' },
};

// Calculate variable holidays that depend on the year
function getEasterDate(year: number): Date {
  // Anonymous Gregorian algorithm
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31) - 1;
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month, day);
}

function getNthDayOfMonth(year: number, month: number, dayOfWeek: number, n: number): Date {
  const firstDay = new Date(year, month, 1);
  let day = 1 + ((dayOfWeek - firstDay.getDay() + 7) % 7);
  day += (n - 1) * 7;
  return new Date(year, month, day);
}

function getLastDayOfMonth(year: number, month: number, dayOfWeek: number): Date {
  const lastDay = new Date(year, month + 1, 0);
  const diff = (lastDay.getDay() - dayOfWeek + 7) % 7;
  return new Date(year, month, lastDay.getDate() - diff);
}

function getVariableHolidays(year: number): Record<string, Holiday> {
  const holidays: Record<string, Holiday> = {};

  // MLK Day - 3rd Monday of January
  const mlk = getNthDayOfMonth(year, 0, 1, 3);
  holidays[`0-${mlk.getDate()}`] = { name: 'Martin Luther King Jr. Day', emoji: '✊', type: 'public' };

  // Presidents Day - 3rd Monday of February
  const presidents = getNthDayOfMonth(year, 1, 1, 3);
  holidays[`1-${presidents.getDate()}`] = { name: "Presidents' Day", emoji: '🇺🇸', type: 'public' };

  // Easter Sunday
  const easter = getEasterDate(year);
  holidays[`${easter.getMonth()}-${easter.getDate()}`] = { name: 'Easter Sunday', emoji: '🐰', type: 'cultural' };

  // Mother's Day - 2nd Sunday of May
  const mothers = getNthDayOfMonth(year, 4, 0, 2);
  holidays[`4-${mothers.getDate()}`] = { name: "Mother's Day", emoji: '💐', type: 'cultural' };

  // Memorial Day - Last Monday of May
  const memorial = getLastDayOfMonth(year, 4, 1);
  holidays[`4-${memorial.getDate()}`] = { name: 'Memorial Day', emoji: '🎖️', type: 'public' };

  // Father's Day - 3rd Sunday of June
  const fathers = getNthDayOfMonth(year, 5, 0, 3);
  holidays[`5-${fathers.getDate()}`] = { name: "Father's Day", emoji: '👔', type: 'cultural' };

  // Labor Day - 1st Monday of September
  const labor = getNthDayOfMonth(year, 8, 1, 1);
  holidays[`8-${labor.getDate()}`] = { name: 'Labor Day', emoji: '⚒️', type: 'public' };

  // Columbus Day - 2nd Monday of October
  const columbus = getNthDayOfMonth(year, 9, 1, 2);
  holidays[`9-${columbus.getDate()}`] = { name: 'Indigenous Peoples Day', emoji: '🌎', type: 'public' };

  // Thanksgiving - 4th Thursday of November
  const thanksgiving = getNthDayOfMonth(year, 10, 4, 4);
  holidays[`10-${thanksgiving.getDate()}`] = { name: 'Thanksgiving', emoji: '🦃', type: 'public' };

  return holidays;
}

export function getHolidaysForMonth(year: number, month: number): Map<number, Holiday> {
  const allHolidays = {
    ...FIXED_HOLIDAYS,
    ...getVariableHolidays(year),
  };

  const monthHolidays = new Map<number, Holiday>();
  
  Object.entries(allHolidays).forEach(([key, holiday]) => {
    const [m, d] = key.split('-').map(Number);
    if (m === month) {
      monthHolidays.set(d, holiday);
    }
  });

  return monthHolidays;
}

export function getHolidayForDate(date: Date): Holiday | null {
  const year = date.getFullYear();
  const month = date.getMonth();
  const day = date.getDate();
  
  const allHolidays = {
    ...FIXED_HOLIDAYS,
    ...getVariableHolidays(year),
  };

  const key = `${month}-${day}`;
  return allHolidays[key] || null;
}
