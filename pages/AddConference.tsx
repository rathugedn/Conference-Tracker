import React, { useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import { Conference } from '../types';

interface AddConferenceProps {
  onSave: (c: Conference) => void;
  onCancel: () => void;
  existing?: Conference | null;
}

export const AddConferencePage: React.FC<AddConferenceProps> = ({
  onSave,
  onCancel,
  existing,
}) => {
  const blank: Omit<Conference, 'id'> = {
    name: '', acronym: '', website: '', organizer: '', country: '', city: '', venue: '',
    researchArea: '', startDate: '', endDate: '',
    abstractDeadline: '', fullPaperDeadline: '', acceptanceNotification: '',
    cameraReadyDeadline: '', registrationDeadline: '',
    status: 'upcoming', priority: 'medium', notes: '', isFavorite: false,
  };

  const [form, setForm] = useState<Omit<Conference, 'id'>>(
    existing ? { ...existing } : blank
  );

  function upd(key: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));
  }

  function handleSave() {
    onSave({ ...form, id: existing?.id ?? Date.now().toString() });
  }

  const inp =
    'w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all bg-white placeholder:text-slate-400';
  const lbl = 'block text-sm font-semibold text-slate-700 mb-1.5';

  function Section({ title, children }: { title: string; children: React.ReactNode }) {
    return (
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-4">
        <h3 className="text-sm font-bold text-slate-900 pb-3 border-b border-slate-100 uppercase tracking-wide text-blue-600">
          {title}
        </h3>
        {children}
      </div>
    );
  }

  return (
    <div className="space-y-5 max-w-3xl">
      <div className="flex items-center gap-4">
        <button
          onClick={onCancel}
          className="w-9 h-9 rounded-xl border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            {existing ? "Edit Conference" : "Add Conference"}
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">Track a conference and all its key deadlines</p>
        </div>
      </div>

      <Section title="General Information">
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2">
            <label className={lbl}>Conference Name</label>
            <input className={inp} placeholder="e.g. International Conference on Machine Learning" value={form.name} onChange={upd("name")} />
          </div>
          <div>
            <label className={lbl}>Acronym</label>
            <input className={inp} placeholder="e.g. ICML 2027" value={form.acronym} onChange={upd("acronym")} />
          </div>
          <div>
            <label className={lbl}>Website URL</label>
            <input className={inp} placeholder="https://..." value={form.website} onChange={upd("website")} />
          </div>
          <div>
            <label className={lbl}>Organizer</label>
            <input className={inp} placeholder="e.g. ACM, IEEE" value={form.organizer} onChange={upd("organizer")} />
          </div>
          <div>
            <label className={lbl}>Research Area</label>
            <input className={inp} placeholder="e.g. Computer Vision" value={form.researchArea} onChange={upd("researchArea")} />
          </div>
          <div>
            <label className={lbl}>Country</label>
            <input className={inp} placeholder="e.g. United States" value={form.country} onChange={upd("country")} />
          </div>
          <div>
            <label className={lbl}>City</label>
            <input className={inp} placeholder="e.g. San Francisco" value={form.city} onChange={upd("city")} />
          </div>
          <div className="col-span-2">
            <label className={lbl}>Venue</label>
            <input className={inp} placeholder="e.g. Moscone Center" value={form.venue} onChange={upd("venue")} />
          </div>
        </div>
      </Section>

      <Section title="Conference Dates">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={lbl}>Start Date</label>
            <input type="date" className={inp} value={form.startDate} onChange={upd("startDate")} />
          </div>
          <div>
            <label className={lbl}>End Date</label>
            <input type="date" className={inp} value={form.endDate} onChange={upd("endDate")} />
          </div>
        </div>
      </Section>

      <Section title="Submission Deadlines">
        <div className="grid grid-cols-2 gap-4">
          {[
            { key: "abstractDeadline", label: "Abstract Deadline", color: "bg-purple-100 text-purple-700" },
            { key: "fullPaperDeadline", label: "Full Paper Deadline", color: "bg-blue-100 text-blue-700" },
            { key: "acceptanceNotification", label: "Acceptance Notification", color: "bg-emerald-100 text-emerald-700" },
            { key: "cameraReadyDeadline", label: "Camera Ready Deadline", color: "bg-amber-100 text-amber-700" },
            { key: "registrationDeadline", label: "Registration Deadline", color: "bg-red-100 text-red-700" },
          ].map(({ key, label, color }) => (
            <div key={key}>
              <label className={lbl}>
                <span className={`inline-block text-xs px-2 py-0.5 rounded-full font-semibold mr-2 ${color}`}>
                  {label.split(" ")[0]}
                </span>
                {label}
              </label>
              <input
                type="date"
                className={inp}
                value={form[key as keyof typeof form] as string}
                onChange={upd(key as keyof typeof form)}
              />
            </div>
          ))}
        </div>
      </Section>

      <Section title="Status & Notes">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={lbl}>Status</label>
            <select className={inp} value={form.status} onChange={upd("status")}>
              <option value="upcoming">Upcoming</option>
              <option value="active">Active</option>
              <option value="completed">Completed</option>
            </select>
          </div>
          <div>
            <label className={lbl}>Priority</label>
            <select className={inp} value={form.priority} onChange={upd("priority")}>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
          <div className="col-span-2">
            <label className={lbl}>Notes</label>
            <textarea
              className={`${inp} h-24 resize-none`}
              placeholder="Notes on paper preparation, co-authors, submission portal links, etc."
              value={form.notes}
              onChange={upd("notes")}
            />
          </div>
        </div>
      </Section>

      <div className="flex gap-3 pb-6">
        <button
          onClick={handleSave}
          className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl transition-colors shadow-sm shadow-blue-100 cursor-pointer"
        >
          {existing ? "Save Changes" : "Save Conference"}
        </button>
        <button
          onClick={onCancel}
          className="px-6 py-2.5 bg-white hover:bg-slate-50 text-slate-600 text-sm font-semibold rounded-xl border border-slate-200 transition-colors cursor-pointer"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};
