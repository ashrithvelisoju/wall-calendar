'use client';

import { useState, useEffect, useRef } from 'react';
import { format } from 'date-fns';
import { DateNote, RangeNote, DateSelection } from '@/types/calendar';
import { MonthTheme } from '@/utils/themes';

interface NotesPanelProps {
  monthNotes: string;
  dateNotes: DateNote[];
  rangeNotes: RangeNote[];
  selectedDate: Date | null;
  selectedRange: DateSelection;
  monthLabel: string;
  theme: MonthTheme;
  isDarkMode?: boolean;
  onMonthNotesChange: (text: string) => void;
  onAddDateNote: (date: Date, text: string) => void;
  onDeleteDateNote: (id: string) => void;
  onAddRangeNote: (startDate: Date, endDate: Date, text: string) => void;
  onDeleteRangeNote: (id: string) => void;
}

type TabType = 'month' | 'date' | 'range';

export default function NotesPanel({
  monthNotes,
  dateNotes,
  rangeNotes,
  selectedDate,
  selectedRange,
  monthLabel,
  theme,
  isDarkMode = false,
  onMonthNotesChange,
  onAddDateNote,
  onDeleteDateNote,
  onAddRangeNote,
  onDeleteRangeNote,
}: NotesPanelProps) {
  const [activeTab, setActiveTab] = useState<TabType>('month');
  const [newDateNote, setNewDateNote] = useState('');
  const [newRangeNote, setNewRangeNote] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-switch to date tab when a date is selected
  useEffect(() => {
    if (selectedDate) {
      setActiveTab('date');
    }
  }, [selectedDate]);

  // Auto-switch to range tab when a range is selected
  useEffect(() => {
    if (selectedRange.startDate && selectedRange.endDate) {
      setActiveTab('range');
    }
  }, [selectedRange.startDate, selectedRange.endDate]);

  useEffect(() => {
    if (textareaRef.current && activeTab === 'month') {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.max(150, textareaRef.current.scrollHeight)}px`;
    }
  }, [monthNotes, activeTab]);

  const handleAddDateNote = () => {
    if (selectedDate && newDateNote.trim()) {
      onAddDateNote(selectedDate, newDateNote.trim());
      setNewDateNote('');
    }
  };

  const handleAddRangeNote = () => {
    if (selectedRange.startDate && selectedRange.endDate && newRangeNote.trim()) {
      onAddRangeNote(selectedRange.startDate, selectedRange.endDate, newRangeNote.trim());
      setNewRangeNote('');
    }
  };

  // Filter notes for the selected date
  const filteredDateNotes = selectedDate
    ? dateNotes.filter(
        (note) => format(new Date(note.date), 'yyyy-MM-dd') === format(selectedDate, 'yyyy-MM-dd')
      )
    : [];

  // Filter notes for the selected range
  const filteredRangeNotes =
    selectedRange.startDate && selectedRange.endDate
      ? rangeNotes.filter(
          (note) =>
            format(new Date(note.startDate), 'yyyy-MM-dd') ===
              format(selectedRange.startDate!, 'yyyy-MM-dd') &&
            format(new Date(note.endDate), 'yyyy-MM-dd') ===
              format(selectedRange.endDate!, 'yyyy-MM-dd')
        )
      : [];

  const tabs = [
    { id: 'month' as TabType, label: '📅 Month', count: monthNotes ? 1 : 0 },
    { id: 'date' as TabType, label: '📌 Date', count: dateNotes.length },
    { id: 'range' as TabType, label: '📆 Range', count: rangeNotes.length },
  ];

  return (
    <div className={`rounded-2xl shadow-lg border overflow-hidden transition-all duration-500 ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}>
      {/* Tab Header */}
      <div className={`flex border-b ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 px-3 py-3 text-xs font-medium transition-colors relative`}
            style={{
              color: activeTab === tab.id ? theme.primary : (isDarkMode ? '#9CA3AF' : '#6B7280'),
              borderBottom: activeTab === tab.id ? `2px solid ${theme.primary}` : '2px solid transparent',
              backgroundColor: activeTab === tab.id ? (isDarkMode ? theme.primary + '20' : theme.primaryLight) : 'transparent',
            }}
          >
            {tab.label}
            {tab.count > 0 && (
              <span 
                className="ml-1 px-1.5 py-0.5 text-[10px] rounded-full"
                style={{ backgroundColor: isDarkMode ? theme.primary + '30' : theme.primaryLight, color: theme.primary }}
              >
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="p-4 min-h-[300px]">
        {/* Month Notes Tab */}
        {activeTab === 'month' && (
          <div>
            <h3 className={`text-sm font-semibold mb-3 ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}>
              {monthLabel} Notes
            </h3>
            <div className={`lined-paper rounded-lg overflow-hidden border ${isDarkMode ? 'border-gray-600' : 'border-gray-200'}`}>
              <textarea
                ref={textareaRef}
                value={monthNotes}
                onChange={(e) => onMonthNotesChange(e.target.value)}
                placeholder="Add general notes for this month..."
                className={`w-full min-h-[200px] p-3 bg-transparent resize-none
                           focus:outline-none focus:ring-0 border-0
                           text-sm leading-7 ${isDarkMode ? 'text-gray-200 placeholder:text-gray-500' : 'text-gray-700 placeholder:text-gray-400'}`}
              />
            </div>
          </div>
        )}

        {/* Date Notes Tab */}
        {activeTab === 'date' && (
          <div>
            {selectedDate ? (
              <>
                <h3 className={`text-sm font-semibold mb-3 ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                  Notes for {format(selectedDate, 'MMMM d, yyyy')}
                </h3>
                
                {/* Add new note */}
                <div className="mb-4">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newDateNote}
                      onChange={(e) => setNewDateNote(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleAddDateNote()}
                      placeholder="Add a note..."
                      className={`flex-1 px-3 py-2 text-sm border rounded-lg
                                 focus:outline-none focus:ring-2 focus:border-transparent
                                 ${isDarkMode ? 'bg-gray-700 border-gray-600 text-gray-200 placeholder:text-gray-500' : 'border-gray-200 text-gray-700'}`}
                      style={{ '--tw-ring-color': theme.primary } as React.CSSProperties}
                    />
                    <button
                      onClick={handleAddDateNote}
                      disabled={!newDateNote.trim()}
                      className="px-4 py-2 text-white rounded-lg transition-all
                                 disabled:opacity-50 disabled:cursor-not-allowed font-medium text-sm hover:scale-105"
                      style={{ backgroundColor: theme.primary }}
                    >
                      Add
                    </button>
                  </div>
                </div>

                {/* Notes list */}
                <div className="space-y-2 max-h-[200px] overflow-y-auto">
                  {filteredDateNotes.length > 0 ? (
                    filteredDateNotes.map((note) => (
                      <div
                        key={note.id}
                        className="flex items-start gap-2 p-3 rounded-lg group border"
                        style={{ backgroundColor: isDarkMode ? theme.accent + '20' : theme.accentLight, borderColor: theme.accent + '40' }}
                      >
                        <span style={{ color: theme.accent }}>•</span>
                        <p className={`flex-1 text-sm ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}>{note.text}</p>
                        <button
                          onClick={() => onDeleteDateNote(note.id)}
                          className="text-xs text-gray-400 hover:text-red-500 transition-colors"
                        >
                          ✕
                        </button>
                      </div>
                    ))
                  ) : (
                    <p className={`text-sm text-center py-4 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                      No notes for this date yet
                    </p>
                  )}
                </div>

                {/* All Date Notes */}
                {dateNotes.length > 0 && (
                  <div className={`mt-4 pt-4 border-t ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                    <h4 className={`text-xs font-semibold uppercase mb-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      All Date Notes ({dateNotes.length})
                    </h4>
                    <div className="space-y-1 max-h-[100px] overflow-y-auto">
                      {dateNotes.map((note) => (
                        <div key={note.id} className={`text-xs flex justify-between ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                          <span>{format(new Date(note.date), 'MMM d')}: {note.text.substring(0, 30)}{note.text.length > 30 ? '...' : ''}</span>
                          <button
                            onClick={() => onDeleteDateNote(note.id)}
                            className="text-gray-400 hover:text-red-500 ml-2"
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-12">
                <div className="text-4xl mb-3">📌</div>
                <p className={`text-sm font-medium ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  Double-click on a date to add notes
                </p>
                <p className={`text-xs mt-1 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                  Or click a date twice quickly
                </p>
              </div>
            )}
          </div>
        )}

        {/* Range Notes Tab */}
        {activeTab === 'range' && (
          <div>
            {selectedRange.startDate && selectedRange.endDate ? (
              <>
                <h3 className={`text-sm font-semibold mb-3 ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                  Notes for {format(selectedRange.startDate, 'MMM d')} → {format(selectedRange.endDate, 'MMM d, yyyy')}
                </h3>
                
                {/* Add new note */}
                <div className="mb-4">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newRangeNote}
                      onChange={(e) => setNewRangeNote(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleAddRangeNote()}
                      placeholder="Add a note for this range..."
                      className={`flex-1 px-3 py-2 text-sm border rounded-lg
                                 focus:outline-none focus:ring-2 focus:border-transparent
                                 ${isDarkMode ? 'bg-gray-700 border-gray-600 text-gray-200 placeholder:text-gray-500' : 'border-gray-200 text-gray-700'}`}
                      style={{ '--tw-ring-color': theme.primary } as React.CSSProperties}
                    />
                    <button
                      onClick={handleAddRangeNote}
                      disabled={!newRangeNote.trim()}
                      className="px-4 py-2 text-white rounded-lg transition-all
                                 disabled:opacity-50 disabled:cursor-not-allowed font-medium text-sm hover:scale-105"
                      style={{ backgroundColor: theme.primary }}
                    >
                      Add
                    </button>
                  </div>
                </div>

                {/* Notes list */}
                <div className="space-y-2 max-h-[200px] overflow-y-auto">
                  {filteredRangeNotes.length > 0 ? (
                    filteredRangeNotes.map((note) => (
                      <div
                        key={note.id}
                        className="flex items-start gap-2 p-3 rounded-lg group border"
                        style={{ backgroundColor: isDarkMode ? theme.primary + '20' : theme.primaryLight, borderColor: theme.primary + '40' }}
                      >
                        <span style={{ color: theme.primary }}>•</span>
                        <p className={`flex-1 text-sm ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}>{note.text}</p>
                        <button
                          onClick={() => onDeleteRangeNote(note.id)}
                          className="text-xs text-gray-400 hover:text-red-500 transition-colors"
                        >
                          ✕
                        </button>
                      </div>
                    ))
                  ) : (
                    <p className={`text-sm text-center py-4 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                      No notes for this range yet
                    </p>
                  )}
                </div>

                {/* All Range Notes */}
                {rangeNotes.length > 0 && (
                  <div className={`mt-4 pt-4 border-t ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                    <h4 className={`text-xs font-semibold uppercase mb-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      All Range Notes ({rangeNotes.length})
                    </h4>
                    <div className="space-y-1 max-h-[100px] overflow-y-auto">
                      {rangeNotes.map((note) => (
                        <div key={note.id} className={`text-xs flex justify-between items-center ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                          <span>
                            {format(new Date(note.startDate), 'MMM d')} - {format(new Date(note.endDate), 'MMM d')}: {note.text.substring(0, 25)}{note.text.length > 25 ? '...' : ''}
                          </span>
                          <button
                            onClick={() => onDeleteRangeNote(note.id)}
                            className="text-gray-400 hover:text-red-500 ml-2"
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-12">
                <div className="text-4xl mb-3">📆</div>
                <p className={`text-sm font-medium ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  Select a date range to add notes
                </p>
                <p className={`text-xs mt-1 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                  Click a start date, then click an end date
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
