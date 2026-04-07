'use client';

import { useReducer, useCallback, useEffect } from 'react';
import { CalendarState, CalendarAction, DateSelection, NotesState } from '@/types/calendar';
import { getNextMonth, getPrevMonth, getMonthKey } from '@/utils/dateUtils';

const initialNotesState: NotesState = {
  monthNotes: {},
  dateNotes: [],
  rangeNotes: [],
};

const initialState: CalendarState = {
  currentMonth: new Date(),
  selectedRange: { startDate: null, endDate: null },
  hoverDate: null,
  notes: initialNotesState,
  isSelectingRange: false,
  selectedDate: null,
};

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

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
          selectedDate: null,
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
    case 'SELECT_SINGLE_DATE':
      return {
        ...state,
        selectedDate: action.payload,
        selectedRange: { startDate: null, endDate: null },
        isSelectingRange: false,
      };
    case 'HOVER_DATE':
      return { ...state, hoverDate: action.payload };
    case 'CLEAR_SELECTION':
      return {
        ...state,
        selectedRange: { startDate: null, endDate: null },
        isSelectingRange: false,
        hoverDate: null,
        selectedDate: null,
      };
    case 'UPDATE_MONTH_NOTES':
      return {
        ...state,
        notes: {
          ...state.notes,
          monthNotes: {
            ...state.notes.monthNotes,
            [action.payload.monthKey]: action.payload.text,
          },
        },
      };
    case 'ADD_DATE_NOTE':
      return {
        ...state,
        notes: {
          ...state.notes,
          dateNotes: [
            ...state.notes.dateNotes,
            {
              id: generateId(),
              date: action.payload.date,
              text: action.payload.text,
              createdAt: new Date().toISOString(),
            },
          ],
        },
      };
    case 'DELETE_DATE_NOTE':
      return {
        ...state,
        notes: {
          ...state.notes,
          dateNotes: state.notes.dateNotes.filter((note) => note.id !== action.payload),
        },
      };
    case 'ADD_RANGE_NOTE':
      return {
        ...state,
        notes: {
          ...state.notes,
          rangeNotes: [
            ...state.notes.rangeNotes,
            {
              id: generateId(),
              startDate: action.payload.startDate,
              endDate: action.payload.endDate,
              text: action.payload.text,
              createdAt: new Date().toISOString(),
            },
          ],
        },
      };
    case 'DELETE_RANGE_NOTE':
      return {
        ...state,
        notes: {
          ...state.notes,
          rangeNotes: state.notes.rangeNotes.filter((note) => note.id !== action.payload),
        },
      };
    default:
      return state;
  }
}

export function useCalendar(onRangeSelect?: (range: DateSelection) => void) {
  const [state, dispatch] = useReducer(calendarReducer, initialState);

  const nextMonth = useCallback(() => dispatch({ type: 'NEXT_MONTH' }), []);
  const prevMonth = useCallback(() => dispatch({ type: 'PREV_MONTH' }), []);
  const goToMonth = useCallback((date: Date) => dispatch({ type: 'SET_MONTH', payload: date }), []);
  
  const selectDate = useCallback((date: Date) => {
    dispatch({ type: 'SELECT_DATE', payload: date });
  }, []);

  const selectSingleDate = useCallback((date: Date | null) => {
    dispatch({ type: 'SELECT_SINGLE_DATE', payload: date });
  }, []);

  const hoverDate = useCallback((date: Date | null) => {
    dispatch({ type: 'HOVER_DATE', payload: date });
  }, []);

  const clearSelection = useCallback(() => {
    dispatch({ type: 'CLEAR_SELECTION' });
  }, []);

  const updateMonthNotes = useCallback((text: string) => {
    const monthKey = getMonthKey(state.currentMonth);
    dispatch({ type: 'UPDATE_MONTH_NOTES', payload: { monthKey, text } });
  }, [state.currentMonth]);

  const addDateNote = useCallback((date: Date, text: string) => {
    dispatch({ type: 'ADD_DATE_NOTE', payload: { date: date.toISOString(), text } });
  }, []);

  const deleteDateNote = useCallback((id: string) => {
    dispatch({ type: 'DELETE_DATE_NOTE', payload: id });
  }, []);

  const addRangeNote = useCallback((startDate: Date, endDate: Date, text: string) => {
    dispatch({
      type: 'ADD_RANGE_NOTE',
      payload: {
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
        text,
      },
    });
  }, []);

  const deleteRangeNote = useCallback((id: string) => {
    dispatch({ type: 'DELETE_RANGE_NOTE', payload: id });
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        clearSelection();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [clearSelection]);

  useEffect(() => {
    if (onRangeSelect && state.selectedRange.startDate && state.selectedRange.endDate) {
      onRangeSelect(state.selectedRange);
    }
  }, [state.selectedRange, onRangeSelect]);

  return {
    state,
    nextMonth,
    prevMonth,
    goToMonth,
    selectDate,
    selectSingleDate,
    hoverDate,
    clearSelection,
    updateMonthNotes,
    addDateNote,
    deleteDateNote,
    addRangeNote,
    deleteRangeNote,
  };
}
