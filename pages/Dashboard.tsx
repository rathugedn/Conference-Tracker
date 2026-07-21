import React from 'react';
import {
  BookOpen, Clock, AlertTriangle, CheckCircle, Plus, ChevronRight, Calendar, Info
} from 'lucide-react';
import { Conference, Notification, Page, Status, Priority, NotifType } from '../types';

interface DashboardProps {
  conferences: Conference[];
  notifications: Notification[];
  setCurrentPage: (p: Page) => void;
  setSelectedId: (id: string) => void;
  userName?: string;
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

function formatRelativeTime(ts: string): string {
  const now = new Date("2026-07-05T12:00:00Z");
  const date = new Date(ts);
  const diff = now.getTime() - date.getTime();
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(hours / 24);
  if (hours < 1) return "Just now";
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  return formatDate(ts);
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

function DaysChip({ days }: { days: number }) {
  if (days < 0) return <span className="text-xs text-slate-400 font-medium">Passed</span>;
  const color =
    days <= 7
      ? "text-red-600 bg-red-50 border-red-100"
      : days <= 30
      ? "text-amber-600 bg-amber-50 border-amber-100"
      : "text-blue-600 bg-blue-50 border-blue-100";
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold border ${color}`}>
      <Clock className="w-3 h-3" />
      {days}d
    </span>
  );
}

export const DashboardPage: React.FC<DashboardProps> = ({
  conferences,
  notifications,
  setCurrentPage,
  setSelectedId,
  userName = "Alex",
}) => {
  const thisWeekDeadlines = conferences.filter((c) => {
    const n = getNextDeadline(c);
    if (!n) return false;
    const d = getDaysUntil(n.date);
    return d >= 0 && d <= 7;
  });

  const stats = [
    {
      label: "Total Conferences",
      value: conferences.length,
      icon: BookOpen,
      color: "text-blue-600",
      bg: "bg-blue-50",
      badge: "+2 this year",
      badgeColor: "text-blue-600",
    },
    {
      label: "Upcoming Deadlines",
      value: conferences.filter((c) => c.status !== "completed").length,
      icon: Clock,
      color: "text-amber-600",
      bg: "bg-amber-50",
      badge: "Next in 5 days",
      badgeColor: "text-amber-600",
    },
    {
      label: "Deadlines This Week",
      value: thisWeekDeadlines.length,
      icon: AlertTriangle,
      color: "text-red-600",
      bg: "bg-red-50",
      badge: thisWeekDeadlines.length > 0 ? "Needs attention" : "All quiet",
      badgeColor: "text-red-600",
    },
    {
      label: "Completed",
      value: conferences.filter((c) => c.status === "completed").length,
      icon: CheckCircle,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      badge: "This cycle",
      badgeColor: "text-emerald-600",
    },
  ];

  const upcoming = conferences
    .flatMap((c) => {
      const n = getNextDeadline(c);
      if (!n) return [];
      const d = getDaysUntil(n.date);
      if (d < 0 || d > 365) return [];
      return [{ conf: c, next: n, days: d }];
    })
    .sort((a, b) => a.days - b.days)
    .slice(0, 6);

  const recentNotifs = [...notifications]
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    .slice(0, 4);

  function notifIcon(type: NotifType) {
    if (type === "deadline") return <Clock className="w-4 h-4 text-amber-500" />;
    if (type === "acceptance") return <CheckCircle className="w-4 h-4 text-emerald-500" />;
    if (type === "warning") return <AlertTriangle className="w-4 h-4 text-red-500" />;
    return <Info className="w-4 h-4 text-blue-500" />;
  }

  return (
    <div className="space-y-6 max-w-[1100px]">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Good day, {userName}. Here&apos;s your research snapshot for today.
          </p>
        </div>
        <button
          onClick={() => setCurrentPage("add-conference")}
          className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm shadow-blue-100 cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Add Conference
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center mb-3`}>
              <s.icon className={`w-5 h-5 ${s.color}`} />
            </div>
            <p className="text-3xl font-bold text-slate-900">{s.value}</p>
            <p className="text-sm text-slate-500 mt-0.5">{s.label}</p>
            <p className={`text-xs font-semibold mt-2 ${s.badgeColor}`}>{s.badge}</p>
          </div>
        ))}
      </div>

      {/* Main content grid */}
      <div className="grid xl:grid-cols-5 gap-6">
        {/* Upcoming Deadlines */}
        <div className="xl:col-span-3 bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-50 flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">Upcoming Deadlines</h2>
            <button
              onClick={() => setCurrentPage("conferences")}
              className="text-xs text-blue-600 font-semibold hover:text-blue-700 flex items-center gap-1 transition-colors cursor-pointer"
            >
              View all <ChevronRight className="w-3 h-3" />
            </button>
          </div>
          <div className="divide-y divide-slate-50">
            {upcoming.map(({ conf, next, days }) => (
              <div
                key={conf.id + next.label}
                className="px-6 py-4 flex items-center gap-4 hover:bg-slate-50/60 transition-colors cursor-pointer"
                onClick={() => {
                  setSelectedId(conf.id);
                  setCurrentPage("conference-detail");
                }}
              >
                <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                  <Calendar className="w-4 h-4 text-blue-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-slate-900 truncate">{conf.acronym}</p>
                  <p className="text-xs text-slate-400 truncate mt-0.5">
                    {next.label} · {formatDate(next.date)}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <PriorityBadge priority={conf.priority} />
                  <DaysChip days={days} />
                </div>
              </div>
            ))}
            {upcoming.length === 0 && (
              <div className="py-16 text-center text-slate-400 text-sm">
                No upcoming deadlines in the schedule
              </div>
            )}
          </div>
        </div>

        {/* Recent Notifications */}
        <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-50 flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">Recent Notifications</h2>
            <button
              onClick={() => setCurrentPage("notifications")}
              className="text-xs text-blue-600 font-semibold hover:text-blue-700 flex items-center gap-1 transition-colors cursor-pointer"
            >
              View all <ChevronRight className="w-3 h-3" />
            </button>
          </div>
          <div className="divide-y divide-slate-50">
            {recentNotifs.map((n) => (
              <div key={n.id} className={`px-6 py-4 ${!n.read ? "bg-blue-50/40" : ""}`}>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-white border border-slate-100 flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                    {notifIcon(n.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-slate-800 line-clamp-2 leading-relaxed">{n.title}</p>
                    <p className="text-xs text-slate-400 mt-1">{formatRelativeTime(n.timestamp)}</p>
                  </div>
                  {!n.read && (
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-1.5 shrink-0" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
