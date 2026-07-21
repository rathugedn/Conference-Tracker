import React, { useState, useEffect } from 'react';
import {
  ChevronLeft, Edit2, Trash2, MapPin, Calendar, ExternalLink, Clock, CheckCircle2, AlertCircle
} from 'lucide-react';
import { Conference, Status, Priority } from '../types';

interface ConferenceDetailsProps {
  conference: Conference;
  onBack: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

const TODAY = "2026-07-05";

function formatDate(dateStr: string): string {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function getNextDeadline(c: Conference): { label: string; date: string } | null {
  const today = new Date(TODAY);
  const slots = [
    { label: "Abstract", date: c.abstractDeadline },
    { label: "Full Paper", date: c.fullPaperDeadline },
    { label: "Acceptance", date: c.acceptanceNotification },
    { label: "Camera Ready", date: c.cameraReadyDeadline },
    { label: "Registration", date: c.registrationDeadline },
  ];
  const upcoming = slots.filter((s) => s.date && new Date(s.date) >= today);
  return upcoming.length > 0 ? upcoming[0] : null;
}

function StatusBadge({ status }: { status: Status }) {
  const map: Record<Status, string> = {
    upcoming: "bg-blue-50 text-blue-700 border-blue-100",
    active: "bg-emerald-50 text-emerald-700 border-emerald-100",
    completed: "bg-slate-100 text-slate-500 border-slate-200",
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${map[status]}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

function PriorityBadge({ priority }: { priority: Priority }) {
  const map: Record<Priority, string> = {
    high: "bg-red-50 text-red-600",
    medium: "bg-amber-50 text-amber-600",
    low: "bg-slate-100 text-slate-500",
  };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium ${map[priority]}`}>
      {priority.charAt(0).toUpperCase() + priority.slice(1)}
    </span>
  );
}

export const ConferenceDetailPage: React.FC<ConferenceDetailsProps> = ({
  conference,
  onBack,
  onEdit,
  onDelete,
}) => {
  const [cd, setCd] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const next = getNextDeadline(conference);

  useEffect(() => {
    if (!next) return;
    function tick() {
      const now = new Date();
      const target = new Date(next!.date + "T23:59:59");
      const diff = Math.max(0, target.getTime() - now.getTime());
      setCd({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      });
    }
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [next]);

  const deadlines = [
    { label: "Abstract Deadline", date: conference.abstractDeadline, dot: "bg-purple-500" },
    { label: "Full Paper Deadline", date: conference.fullPaperDeadline, dot: "bg-blue-500" },
    { label: "Acceptance Notification", date: conference.acceptanceNotification, dot: "bg-emerald-500" },
    { label: "Camera Ready Deadline", date: conference.cameraReadyDeadline, dot: "bg-amber-500" },
    { label: "Registration Deadline", date: conference.registrationDeadline, dot: "bg-red-500" },
  ];

  function CountBox({ val, lbl }: { val: number; lbl: string }) {
    return (
      <div className="bg-slate-900 rounded-2xl px-5 py-4 text-center">
        <p className="text-3xl font-bold text-white tabular-nums leading-none">{String(val).padStart(2, "0")}</p>
        <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-2 font-medium">{lbl}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center gap-4">
        <button
          onClick={onBack}
          className="w-9 h-9 rounded-xl border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <div className="flex-1" />
        <button
          onClick={onEdit}
          className="flex items-center gap-2 px-4 py-2 border border-slate-200 text-slate-600 text-sm font-semibold rounded-xl hover:bg-slate-50 transition-colors cursor-pointer"
        >
          <Edit2 className="w-3.5 h-3.5" /> Edit
        </button>
        <button
          onClick={onDelete}
          className="flex items-center gap-2 px-4 py-2 border border-red-100 text-red-600 text-sm font-semibold rounded-xl hover:bg-red-50 transition-colors cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" /> Delete
        </button>
      </div>

      {/* Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 text-white relative overflow-hidden shadow-lg shadow-blue-500/10">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 80% 50%, white 0%, transparent 60%)" }} />
        <div className="relative flex items-start justify-between gap-6 flex-wrap">
          <div>
            <p className="text-blue-200 text-xs font-semibold uppercase tracking-widest mb-2">{conference.researchArea}</p>
            <h1 className="text-3xl font-extrabold">{conference.acronym}</h1>
            <p className="text-blue-100/90 text-sm mt-1 max-w-lg leading-relaxed">{conference.name}</p>
            <div className="flex flex-wrap items-center gap-4 mt-5 text-sm text-blue-100">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-blue-300" />
                {conference.city ? `${conference.city}, ` : ''}{conference.country}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-blue-300" />
                {formatDate(conference.startDate)} — {formatDate(conference.endDate)}
              </span>
            </div>
          </div>
          <div className="flex flex-col items-end gap-2 shrink-0">
            <div className="flex gap-2">
              <StatusBadge status={conference.status} />
              <PriorityBadge priority={conference.priority} />
            </div>
            {conference.website && (
              <a
                href={conference.website}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-blue-100 hover:text-white text-xs mt-2 bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg transition-all"
              >
                <span>Official Website</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Countdown Card */}
      {next ? (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-600" />
              <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                Countdown to {next.label} ({formatDate(next.date)})
              </h2>
            </div>
            <span className="text-xs bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full font-bold">
              Next Stage
            </span>
          </div>

          <div className="grid grid-cols-4 gap-4 max-w-lg">
            <CountBox val={cd.days} lbl="Days" />
            <CountBox val={cd.hours} lbl="Hours" />
            <CountBox val={cd.minutes} lbl="Minutes" />
            <CountBox val={cd.seconds} lbl="Seconds" />
          </div>
        </div>
      ) : (
        <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-6 flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <p className="text-sm font-medium text-emerald-800">
            All deadlines for {conference.acronym} have passed!
          </p>
        </div>
      )}

      {/* Deadlines Timeline */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
        <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-6 pb-3 border-b border-slate-100">
          Deadlines & Important Dates
        </h2>

        <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100">
          {deadlines.map((d) => {
            const hasPassed = d.date ? new Date(d.date) < new Date(TODAY) : false;
            const isNext = next && next.label.toLowerCase().includes(d.label.toLowerCase().split(' ')[0]);

            return (
              <div key={d.label} className="relative flex items-center justify-between group">
                <div
                  className={`absolute -left-6 w-3.5 h-3.5 rounded-full border-2 border-white ring-2 ${
                    hasPassed
                      ? "bg-slate-300 ring-slate-200"
                      : isNext
                      ? "bg-blue-600 ring-blue-200 animate-pulse"
                      : "bg-blue-400 ring-slate-100"
                  }`}
                />
                <div>
                  <p className={`text-sm font-bold ${hasPassed ? "text-slate-400 line-through" : "text-slate-900"}`}>
                    {d.label}
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">{formatDate(d.date)}</p>
                </div>
                {hasPassed ? (
                  <span className="text-xs text-slate-400 bg-slate-100 px-2.5 py-1 rounded-full font-medium">Passed</span>
                ) : isNext ? (
                  <span className="text-xs text-blue-600 bg-blue-50 border border-blue-100 px-2.5 py-1 rounded-full font-bold">Upcoming</span>
                ) : (
                  <span className="text-xs text-slate-500 bg-slate-50 px-2.5 py-1 rounded-full font-medium">Scheduled</span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Notes & Location details */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Venue & Location</h3>
          <p className="text-sm font-bold text-slate-900">{conference.venue || "TBD"}</p>
          <p className="text-xs text-slate-500 mt-1">{conference.city ? `${conference.city}, ` : ''}{conference.country}</p>
          <p className="text-xs text-slate-400 mt-3">Organizer: {conference.organizer || "N/A"}</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Submission Notes</h3>
          <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
            {conference.notes || "No notes provided for this conference."}
          </p>
        </div>
      </div>
    </div>
  );
};
