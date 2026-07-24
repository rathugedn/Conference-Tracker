import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Clock } from 'lucide-react';
import { Conference, Page } from '../types';

interface CalendarViewProps {
  conferences: Conference[];
  setCurrentPage: (p: Page) => void;
  setSelectedId: (id: string) => void;
}

export const CalendarViewPage: React.FC<CalendarViewProps> = ({
  conferences,
  setCurrentPage,
  setSelectedId,
}) => {
  // Current month view state (Default to July 2026 as per mock dataset)
  const [currentDate, setCurrentDate] = useState(new Date(2026, 6, 1));
  const [selectedDay, setSelectedDay] = useState<string | null>(null);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  function prevMonth() {
    setCurrentDate(new Date(year, month - 1, 1));
  }

  function nextMonth() {
    setCurrentDate(new Date(year, month + 1, 1));
  }

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfWeek = new Date(year, month, 1).getDay();

  // Map deadlines in this month
  const eventsByDate: Record<string, Array<{ conf: Conference; label: string; date: string; color: string }>> = {};

  const deadlineFields = [
    { key: "abstractDeadline", label: "Abstract Deadline", color: "bg-purple-500" },
    { key: "fullPaperDeadline", label: "Full Paper", color: "bg-blue-500" },
    { key: "acceptanceNotification", label: "Acceptance", color: "bg-emerald-500" },
    { key: "cameraReadyDeadline", label: "Camera Ready", color: "bg-amber-500" },
    { key: "registrationDeadline", label: "Registration", color: "bg-red-500" },
  ] as const;

  conferences.forEach((c) => {
    deadlineFields.forEach(({ key, label, color }) => {
      const dateStr = c[key as keyof Conference] as string;
      if (dateStr) {
        if (!eventsByDate[dateStr]) eventsByDate[dateStr] = [];
        eventsByDate[dateStr].push({ conf: c, label, date: dateStr, color });
      }
    });
  });

  const selectedEvents = selectedDay ? eventsByDate[selectedDay] || [] : [];

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Deadline Calendar</h1>
          <p className="text-sm text-slate-500 mt-0.5">Visualize paper submission timelines across months</p>
        </div>
        <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm">
          <button onClick={prevMonth} className="p-1 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="text-sm font-bold text-slate-800 w-36 text-center">
            {monthNames[month]} {year}
          </span>
          <button onClick={nextMonth} className="p-1 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-4 bg-white p-4 rounded-xl border border-slate-100 shadow-sm text-xs font-medium text-slate-600">
        <span className="font-bold text-slate-800">Legend:</span>
        <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-purple-500" /> Abstract</div>
        <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-blue-500" /> Full Paper</div>
        <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Acceptance</div>
        <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Camera Ready</div>
        <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-red-500" /> Registration</div>
      </div>

      {/* Grid */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="grid grid-cols-7 border-b border-slate-100 bg-slate-50/70 text-center py-2.5 text-xs font-bold text-slate-400 uppercase tracking-wider">
          <div>Sun</div><div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div>
        </div>

        <div className="grid grid-cols-7 divide-x divide-y divide-slate-100">
          {/* Empty leading cells */}
          {Array.from({ length: firstDayOfWeek }).map((_, i) => (
            <div key={`empty-${i}`} className="h-28 bg-slate-50/20" />
          ))}

          {/* Days */}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const dayNum = i + 1;
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
            const dayEvents = eventsByDate[dateStr] || [];
            const isToday = dateStr === "2026-07-05";

            return (
              <div
                key={dateStr}
                onClick={() => setSelectedDay(dateStr)}
                className={`h-28 p-2 flex flex-col justify-between transition-colors cursor-pointer hover:bg-blue-50/30 ${
                  selectedDay === dateStr ? "bg-blue-50/60 ring-2 ring-blue-500/20 inset-0" : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      isToday ? "bg-blue-600 text-white shadow-sm" : "text-slate-700"
                    }`}
                  >
                    {dayNum}
                  </span>
                  {dayEvents.length > 0 && (
                    <span className="text-[10px] font-bold text-slate-400">
                      {dayEvents.length}
                    </span>
                  )}
                </div>

                <div className="space-y-1 overflow-y-auto max-h-16 scrollbar-hide">
                  {dayEvents.slice(0, 2).map((ev, idx) => (
                    <div
                      key={idx}
                      className={`text-[10px] font-bold text-white px-1.5 py-0.5 rounded truncate ${ev.color}`}
                    >
                      {ev.conf.acronym}: {ev.label.split(' ')[0]}
                    </div>
                  ))}
                  {dayEvents.length > 2 && (
                    <div className="text-[9px] font-semibold text-slate-400 pl-1">
                      +{dayEvents.length - 2} more
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Day Inspector Drawer/Modal */}
      {selectedDay && (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-3">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <CalendarIcon className="w-4 h-4 text-blue-600" />
              Deadlines on {selectedDay}
            </h3>
            <button
              onClick={() => setSelectedDay(null)}
              className="text-xs text-slate-400 hover:text-slate-600"
            >
              Close
            </button>
          </div>

          {selectedEvents.length === 0 ? (
            <p className="text-xs text-slate-400 py-4 text-center">No deadlines scheduled on this day.</p>
          ) : (
            <div className="space-y-2">
              {selectedEvents.map((ev, idx) => (
                <div
                  key={idx}
                  onClick={() => {
                    setSelectedId(ev.conf.id);
                    setCurrentPage("conference-detail");
                  }}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-3 h-3 rounded-full ${ev.color}`} />
                    <div>
                      <p className="text-xs font-bold text-slate-900">{ev.conf.acronym} — {ev.conf.name}</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">{ev.label}</p>
                    </div>
                  </div>
                  <span className="text-xs text-blue-600 font-semibold hover:underline">
                    View Conference &rarr;
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
