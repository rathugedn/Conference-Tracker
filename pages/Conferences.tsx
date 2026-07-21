import React, { useState } from 'react';
import {
  Search, Plus, Globe, Eye, Edit2, Trash2, Clock, AlertCircle, Star
} from 'lucide-react';
import { Conference, Page, Status, Priority } from '../types';

interface ConferencesProps {
  conferences: Conference[];
  setCurrentPage: (p: Page) => void;
  setSelectedId: (id: string) => void;
  onDelete: (id: string) => void;
  onToggleFavorite: (id: string) => void;
}

const TODAY = "2026-07-05";

function getDaysUntil(dateStr: string): number {
  if (!dateStr) return 999;
  const today = new Date(TODAY);
  const target = new Date(dateStr);
  return Math.ceil((target.getTime() - today.getTime()) / 86400000);
}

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

function DaysChip({ days }: { days: number }) {
  if (days < 0) return <span className="text-xs text-slate-400 font-medium">Passed</span>;
  const color =
    days <= 7
      ? "text-red-600 bg-red-50 border-red-100"
      : days <= 30
      ? "text-amber-600 bg-amber-50 border-amber-100"
      : "text-blue-600 bg-blue-50 border-blue-100";
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold border ${color}`}>
      <Clock className="w-3 h-3" />
      {days}d
    </span>
  );
}

export const ConferencesPage: React.FC<ConferencesProps> = ({
  conferences,
  setCurrentPage,
  setSelectedId,
  onDelete,
  onToggleFavorite,
}) => {
  const [q, setQ] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | Status>("all");

  const filtered = conferences.filter((c) => {
    const s =
      c.name.toLowerCase().includes(q.toLowerCase()) ||
      c.acronym.toLowerCase().includes(q.toLowerCase()) ||
      c.researchArea.toLowerCase().includes(q.toLowerCase()) ||
      c.country.toLowerCase().includes(q.toLowerCase());
    const t = statusFilter === "all" || c.status === statusFilter;
    return s && t;
  });

  return (
    <div className="space-y-6 max-w-[1100px]">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Conferences</h1>
          <p className="text-sm text-slate-500 mt-0.5">{filtered.length} conference{filtered.length !== 1 ? "s" : ""} tracked</p>
        </div>
        <button
          onClick={() => setCurrentPage("add-conference")}
          className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Add Conference
        </button>
      </div>

      <div className="flex flex-wrap gap-3 items-center justify-between">
        <div className="relative flex-1 min-w-[220px] max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by name, area, country…"
            className="w-full pl-9 pr-4 py-2.5 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {(["all", "upcoming", "active", "completed"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-xl border transition-all cursor-pointer ${
                statusFilter === s
                  ? "bg-blue-600 text-white border-blue-600 shadow-sm shadow-blue-100"
                  : "bg-white text-slate-500 border-slate-200 hover:border-slate-300 hover:text-slate-700"
              }`}
            >
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/60">
                <th className="w-10 px-3 py-3.5"></th>
                <th className="text-left px-4 py-3.5 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Conference
                </th>
                <th className="text-left px-4 py-3.5 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Location
                </th>
                <th className="text-left px-4 py-3.5 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Research Area
                </th>
                <th className="text-left px-4 py-3.5 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Next Deadline
                </th>
                <th className="text-left px-4 py-3.5 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="text-right px-6 py-3.5 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map((c) => {
                const next = getNextDeadline(c);
                const days = next ? getDaysUntil(next.date) : null;
                return (
                  <tr key={c.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-3 py-4 text-center">
                      <button
                        onClick={() => onToggleFavorite(c.id)}
                        className="text-slate-300 hover:text-amber-400 transition-colors cursor-pointer"
                        title={c.isFavorite ? "Remove favorite" : "Add favorite"}
                      >
                        <Star className={`w-4 h-4 ${c.isFavorite ? "fill-amber-400 text-amber-400" : ""}`} />
                      </button>
                    </td>
                    <td className="px-4 py-4">
                      <p className="text-sm font-bold text-slate-900">{c.acronym}</p>
                      <p className="text-xs text-slate-400 mt-0.5 max-w-[260px] truncate">{c.name}</p>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-1.5 text-xs text-slate-600">
                        <Globe className="w-3.5 h-3.5 text-slate-400" />
                        {c.city ? `${c.city}, ` : ''}{c.country}
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span className="text-xs bg-slate-100 text-slate-600 px-2.5 py-1 rounded-lg font-medium">
                        {c.researchArea}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      {next ? (
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-slate-700">{next.label}</span>
                            {days !== null && days >= 0 && <DaysChip days={days} />}
                          </div>
                          <p className="text-xs text-slate-400">{formatDate(next.date)}</p>
                        </div>
                      ) : (
                        <span className="text-xs text-slate-300 font-medium">All passed</span>
                      )}
                    </td>
                    <td className="px-4 py-4">
                      <StatusBadge status={c.status} />
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => { setSelectedId(c.id); setCurrentPage("conference-detail"); }}
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors cursor-pointer"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => { setSelectedId(c.id); setCurrentPage("add-conference"); }}
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-amber-600 hover:bg-amber-50 transition-colors cursor-pointer"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onDelete(c.id)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="py-20 text-center">
              <AlertCircle className="w-8 h-8 text-slate-300 mx-auto mb-3" />
              <p className="text-sm text-slate-400">No conferences match your search</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
