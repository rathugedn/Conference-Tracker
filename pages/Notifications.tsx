import React, { useState } from 'react';
import { Clock, CheckCircle, AlertTriangle, Info, Bell, Check, Trash2 } from 'lucide-react';
import { Notification, NotifType, Page } from '../types';

interface NotificationsProps {
  notifications: Notification[];
  onMarkRead: (id: string) => void;
  onMarkAllRead: () => void;
  onClear: (id: string) => void;
  setCurrentPage: (p: Page) => void;
  setSelectedId: (id: string) => void;
}

function formatDate(dateStr: string): string {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export const NotificationsPage: React.FC<NotificationsProps> = ({
  notifications,
  onMarkRead,
  onMarkAllRead,
  onClear,
  setCurrentPage,
  setSelectedId,
}) => {
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const filtered = notifications.filter((n) => filter === 'all' || !n.read);

  function notifIcon(type: NotifType) {
    if (type === 'deadline') return <Clock className="w-4 h-4 text-amber-500" />;
    if (type === 'acceptance') return <CheckCircle className="w-4 h-4 text-emerald-500" />;
    if (type === 'warning') return <AlertTriangle className="w-4 h-4 text-red-500" />;
    return <Info className="w-4 h-4 text-blue-500" />;
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Notifications</h1>
          <p className="text-sm text-slate-500 mt-0.5">Automated deadline alerts and paper submission updates</p>
        </div>
        <button
          onClick={onMarkAllRead}
          className="flex items-center gap-2 px-3.5 py-2 border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
        >
          <Check className="w-4 h-4 text-blue-600" />
          Mark all as read
        </button>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => setFilter('all')}
          className={`px-3.5 py-1.5 text-xs font-semibold rounded-xl border transition-all cursor-pointer ${
            filter === 'all'
              ? 'bg-blue-600 text-white border-blue-600 shadow-sm shadow-blue-100'
              : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
          }`}
        >
          All Notifications ({notifications.length})
        </button>
        <button
          onClick={() => setFilter('unread')}
          className={`px-3.5 py-1.5 text-xs font-semibold rounded-xl border transition-all cursor-pointer ${
            filter === 'unread'
              ? 'bg-blue-600 text-white border-blue-600 shadow-sm shadow-blue-100'
              : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
          }`}
        >
          Unread ({notifications.filter((n) => !n.read).length})
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden divide-y divide-slate-50">
        {filtered.map((n) => (
          <div
            key={n.id}
            className={`p-5 flex items-start gap-4 transition-colors ${
              !n.read ? 'bg-blue-50/30' : 'hover:bg-slate-50/50'
            }`}
          >
            <div className="w-9 h-9 rounded-xl bg-white border border-slate-100 flex items-center justify-center shrink-0 shadow-sm">
              {notifIcon(n.type)}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-4">
                <p className={`text-sm font-bold ${!n.read ? 'text-slate-900' : 'text-slate-700'}`}>
                  {n.title}
                </p>
                <span className="text-xs text-slate-400 shrink-0">{formatDate(n.timestamp)}</span>
              </div>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">{n.message}</p>

              {n.conferenceId && (
                <button
                  onClick={() => {
                    setSelectedId(n.conferenceId!);
                    setCurrentPage('conference-detail');
                  }}
                  className="mt-2.5 text-xs font-semibold text-blue-600 hover:text-blue-700 hover:underline cursor-pointer"
                >
                  View Conference Details &rarr;
                </button>
              )}
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {!n.read && (
                <button
                  onClick={() => onMarkRead(n.id)}
                  className="p-1.5 text-slate-400 hover:text-blue-600 rounded-lg hover:bg-blue-50 transition-colors cursor-pointer"
                  title="Mark as read"
                >
                  <Check className="w-4 h-4" />
                </button>
              )}
              <button
                onClick={() => onClear(n.id)}
                className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors cursor-pointer"
                title="Dismiss"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="py-16 text-center text-slate-400">
            <Bell className="w-8 h-8 text-slate-200 mx-auto mb-2" />
            <p className="text-sm">No notifications to display</p>
          </div>
        )}
      </div>
    </div>
  );
};
