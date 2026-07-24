import React, { useState } from 'react';
import { User, Bell, Shield, Download, Upload, Check } from 'lucide-react';
import { User as UserType } from '../types';

interface SettingsProps {
  user: UserType | null;
}

export const SettingsViewPage: React.FC<SettingsProps> = ({ user }) => {
  const [name, setName] = useState(user?.name || "Alex Kim");
  const [email, setEmail] = useState(user?.email || "alex@university.edu");
  const [institution, setInstitution] = useState(user?.institution || "Stanford University");
  const [researchAreas, setResearchAreas] = useState("Machine Learning, Computer Vision, AI");
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [browserAlerts, setBrowserAlerts] = useState(true);
  const [saved, setSaved] = useState(false);

  function handleSave() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function handleExportData() {
    const data = {
      conferences: localStorage.getItem('conferences'),
      notifications: localStorage.getItem('notifications'),
      user: { name, email, institution },
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'conf-tracker-export.json';
    a.click();
  }

  const inp =
    'w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all bg-white placeholder:text-slate-400';
  const lbl = 'block text-sm font-semibold text-slate-700 mb-1.5';

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
        <p className="text-sm text-slate-500 mt-0.5">Manage your profile, preferences, and backup data</p>
      </div>

      {saved && (
        <div className="p-3 bg-emerald-50 border border-emerald-100 text-emerald-700 rounded-xl text-xs font-semibold flex items-center gap-2">
          <Check className="w-4 h-4" />
          Settings saved successfully!
        </div>
      )}

      {/* Profile Section */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-4">
        <h3 className="text-sm font-bold text-slate-900 pb-3 border-b border-slate-100 uppercase tracking-wide flex items-center gap-2">
          <User className="w-4 h-4 text-blue-600" />
          Profile & Academic Info
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={lbl}>Full Name</label>
            <input className={inp} value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <label className={lbl}>Email Address</label>
            <input className={inp} value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="col-span-2">
            <label className={lbl}>Institution / University</label>
            <input className={inp} value={institution} onChange={(e) => setInstitution(e.target.value)} />
          </div>
          <div className="col-span-2">
            <label className={lbl}>Primary Research Areas (comma-separated)</label>
            <input className={inp} value={researchAreas} onChange={(e) => setResearchAreas(e.target.value)} />
          </div>
        </div>
      </div>

      {/* Notification Preferences */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-4">
        <h3 className="text-sm font-bold text-slate-900 pb-3 border-b border-slate-100 uppercase tracking-wide flex items-center gap-2">
          <Bell className="w-4 h-4 text-blue-600" />
          Notification Preferences
        </h3>
        <div className="space-y-3">
          <label className="flex items-center justify-between p-3 rounded-xl border border-slate-100 hover:bg-slate-50 cursor-pointer">
            <div>
              <p className="text-xs font-bold text-slate-800">Email Reminders</p>
              <p className="text-xs text-slate-400 mt-0.5">Receive deadline warnings 30d, 7d, and 1d prior</p>
            </div>
            <input
              type="checkbox"
              checked={emailAlerts}
              onChange={(e) => setEmailAlerts(e.target.checked)}
              className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 accent-blue-600"
            />
          </label>
          <label className="flex items-center justify-between p-3 rounded-xl border border-slate-100 hover:bg-slate-50 cursor-pointer">
            <div>
              <p className="text-xs font-bold text-slate-800">Browser Alerts</p>
              <p className="text-xs text-slate-400 mt-0.5">Show push notifications when active in app</p>
            </div>
            <input
              type="checkbox"
              checked={browserAlerts}
              onChange={(e) => setBrowserAlerts(e.target.checked)}
              className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 accent-blue-600"
            />
          </label>
        </div>
      </div>

      {/* Data Export / Import */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-4">
        <h3 className="text-sm font-bold text-slate-900 pb-3 border-b border-slate-100 uppercase tracking-wide flex items-center gap-2">
          <Shield className="w-4 h-4 text-blue-600" />
          Data Backup & Transfer
        </h3>
        <p className="text-xs text-slate-500">
          Export your tracked conferences and custom notes to a JSON file to transfer between devices.
        </p>
        <div className="flex gap-3">
          <button
            onClick={handleExportData}
            className="flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" /> Export JSON
          </button>
        </div>
      </div>

      <div className="pt-2">
        <button
          onClick={handleSave}
          className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl transition-colors shadow-sm shadow-blue-100 cursor-pointer"
        >
          Save Settings
        </button>
      </div>
    </div>
  );
};
