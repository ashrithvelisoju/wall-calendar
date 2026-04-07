'use client';

import { NotesState } from '@/types/calendar';

export function exportNotesToJSON(notes: NotesState, filename: string = 'calendar-notes') {
  const exportData = {
    exportedAt: new Date().toISOString(),
    monthNotes: notes.monthNotes,
    dateNotes: notes.dateNotes,
    rangeNotes: notes.rangeNotes,
  };

  const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = `${filename}-${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function importNotesFromJSON(file: File): Promise<NotesState | null> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string);
        if (data.monthNotes && data.dateNotes && data.rangeNotes) {
          resolve({
            monthNotes: data.monthNotes,
            dateNotes: data.dateNotes,
            rangeNotes: data.rangeNotes,
          });
        } else {
          resolve(null);
        }
      } catch {
        resolve(null);
      }
    };
    reader.onerror = () => resolve(null);
    reader.readAsText(file);
  });
}
