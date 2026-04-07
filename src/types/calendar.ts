// Types for Interactive Wall Calendar Component

export interface DateSelection {
  startDate: Date | null;
  endDate: Date | null;
}

export interface DateNote {
  id: string;
  date: string; // ISO date string for single date
  text: string;
  createdAt: string;
}

export interface RangeNote {
  id: string;
  startDate: string; // ISO date string
  endDate: string; // ISO date string
  text: string;
  createdAt: string;
}

export interface NotesState {
  monthNotes: Record<string, string>; // Key: "YYYY-MM", Value: note text
  dateNotes: DateNote[]; // Notes attached to specific dates
  rangeNotes: RangeNote[]; // Notes attached to date ranges
}

export interface CalendarState {
  currentMonth: Date;
  selectedRange: DateSelection;
  hoverDate: Date | null;
  notes: NotesState;
  isSelectingRange: boolean;
  selectedDate: Date | null; // For viewing/adding notes to a specific date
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
  hasNotes: boolean; // Indicates if day has notes attached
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
  | { type: 'SELECT_SINGLE_DATE'; payload: Date | null }
  | { type: 'UPDATE_MONTH_NOTES'; payload: { monthKey: string; text: string } }
  | { type: 'ADD_DATE_NOTE'; payload: { date: string; text: string } }
  | { type: 'DELETE_DATE_NOTE'; payload: string }
  | { type: 'ADD_RANGE_NOTE'; payload: { startDate: string; endDate: string; text: string } }
  | { type: 'DELETE_RANGE_NOTE'; payload: string };
