import React, { useState, useEffect } from "react";
import {
  LayoutDashboard, BookOpen, Calendar, Bell, Settings, LogOut,
  Search, Star
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Page, Conference, Notification, User } from "./types";
import { conferenceService } from "./services/conferenceService";
import { authService } from "./services/authService";

import { LoginPage } from "./pages/Login";
import { RegisterPage } from "./pages/Register";
import { DashboardPage } from "./pages/Dashboard";
import { ConferencesPage } from "./pages/Conferences";
import { AddConferencePage } from "./pages/AddConference";
import { ConferenceDetailPage } from "./pages/ConferenceDetails";
import { CalendarViewPage } from "./pages/CalendarView";
import { NotificationsPage } from "./pages/Notifications";
import { SettingsViewPage } from "./pages/SettingsView";
import { FavouritesPage } from "./pages/Favourites";

export default function App() {
  const [user, setUser] = useState<User | null>(() => authService.getCurrentUser());
  const [currentPage, setCurrentPage] = useState<Page>(user ? "dashboard" : "login");
  const [selectedId, setSelectedId] = useState<string>("1");

  const [conferences, setConferences] = useState<Conference[]>(() =>
    conferenceService.getConferences()
  );
  const [notifications, setNotifications] = useState<Notification[]>(() =>
    conferenceService.getNotifications()
  );
  const [globalQuery, setGlobalQuery] = useState("");

  useEffect(() => {
    conferenceService.saveConferences(conferences);
  }, [conferences]);

  useEffect(() => {
    conferenceService.saveNotifications(notifications);
  }, [notifications]);

  // Handle auth actions
  async function handleLogin(email: string, pass: string) {
    const loggedUser = await authService.login(email, pass);
    setUser(loggedUser);
    setCurrentPage("dashboard");
  }

  async function handleRegister(name: string, email: string, pass: string) {
    const newUser = await authService.register(name, email, pass);
    setUser(newUser);
    setCurrentPage("dashboard");
  }

  function handleLogout() {
    authService.logout();
    setUser(null);
    setCurrentPage("login");
  }

  // Handle conference actions
  function handleSaveConference(c: Conference) {
    setConferences((prev) => {
      const idx = prev.findIndex((item) => item.id === c.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = c;
        return copy;
      }
      return [c, ...prev];
    });
    setSelectedId(c.id);
    setCurrentPage("conference-detail");
  }

  function handleDeleteConference(id: string) {
    setConferences((prev) => prev.filter((c) => c.id !== id));
    if (currentPage === "conference-detail") {
      setCurrentPage("conferences");
    }
  }

  function handleToggleFavorite(id: string) {
    setConferences((prev) =>
      prev.map((c) => (c.id === id ? { ...c, isFavorite: !c.isFavorite } : c))
    );
  }

  // Handle notification actions
  function handleMarkNotifRead(id: string) {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  }

  function handleMarkAllNotifsRead() {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }

  function handleClearNotif(id: string) {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }

  const unreadNotifCount = notifications.filter((n) => !n.read).length;
  const currentConf = conferences.find((c) => c.id === selectedId) || conferences[0];

  type NavItem = {
    id: Page;
    label: string;
    icon: LucideIcon;
    badge?: number;
  };

  const navItems: NavItem[] = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "conferences", label: "Conferences", icon: BookOpen },
    { id: "favourites", label: "Starred", icon: Star },
    { id: "calendar", label: "Calendar", icon: Calendar },
    { id: "notifications", label: "Notifications", icon: Bell, badge: unreadNotifCount },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  if (currentPage === "login") {
    return <LoginPage onLogin={handleLogin} onNavigate={(p) => setCurrentPage(p)} />;
  }

  if (currentPage === "register") {
    return <RegisterPage onRegister={handleRegister} onNavigate={(p) => setCurrentPage(p)} />;
  }
 
  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      {/* Sidebar Navigation */}
      <aside className="w-60 shrink-0 h-screen bg-white border-r border-slate-100 flex flex-col sticky top-0">
        <div className="h-16 px-5 flex items-center gap-3 border-b border-slate-100">
          <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center shadow-sm shadow-blue-200">
            <Calendar className="w-4 h-4 text-white" />
          </div>
          <div className="leading-none">
            <span className="text-sm font-bold text-slate-900 tracking-tight">Conf</span>
            <span className="text-sm font-bold text-blue-600 tracking-tight">Tracker</span>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-0.5">
          {navItems.map(({ id, label, icon: Icon, badge }) => {
            const active =
              currentPage === id || (id === "conferences" && currentPage === "conference-detail");
            return (
              <button
                key={id}
                onClick={() => setCurrentPage(id as Page)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${active
                    ? "bg-blue-600 text-white shadow-sm shadow-blue-200"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                  }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4 shrink-0" />
                  {label}
                </div>
                {badge !== undefined && badge > 0 && (
                  <span
                    className={`px-2 py-0.5 text-xs rounded-full font-bold ${active ? "bg-white/20 text-white" : "bg-blue-100 text-blue-700"
                      }`}
                  >
                    {badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-100 space-y-2">
          <div className="flex items-center gap-3 px-2 py-1">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white text-xs font-bold shrink-0 shadow-sm">
              {user?.name ? user.name.slice(0, 2).toUpperCase() : "AK"}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-slate-800 truncate">{user?.name || "Alex Kim"}</p>
              <p className="text-[11px] text-slate-400 truncate">{user?.email || "alex@university.edu"}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium text-slate-400 hover:bg-red-50 hover:text-red-600 transition-all cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Container */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-100 px-6 flex items-center gap-4 shrink-0">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              value={globalQuery}
              onChange={(e) => setGlobalQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  setCurrentPage("conferences");
                }
              }}
              type="text"
              placeholder="Search conferences, deadlines…"
              className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-100 rounded-xl placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all"
            />
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <button
              onClick={() => setCurrentPage("notifications")}
              className="relative w-9 h-9 rounded-xl flex items-center justify-center text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors cursor-pointer"
              title="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadNotifCount > 0 && (
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white" />
              )}
            </button>
            <div
              onClick={() => setCurrentPage("settings")}
              className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white text-xs font-bold cursor-pointer shadow-sm"
              title="Settings"
            >
              {user?.name ? user.name.slice(0, 2).toUpperCase() : "AK"}
            </div>
          </div>
        </header>

        {/* Content View */}
        <main className="flex-1 overflow-y-auto p-6 scrollbar-hide">
          {currentPage === "dashboard" && (
            <DashboardPage
              conferences={conferences}
              notifications={notifications}
              setCurrentPage={setCurrentPage}
              setSelectedId={setSelectedId}
              userName={user?.name?.split(" ")[0]}
            />
          )}

          {currentPage === "conferences" && (
            <ConferencesPage
              conferences={conferences}
              setCurrentPage={setCurrentPage}
              setSelectedId={setSelectedId}
              onDelete={handleDeleteConference}
              onToggleFavorite={handleToggleFavorite}
            />
          )}

          {currentPage === "favourites" && (
            <FavouritesPage
              conferences={conferences}
              setCurrentPage={setCurrentPage}
              setSelectedId={setSelectedId}
              onDelete={handleDeleteConference}
              onToggleFavorite={handleToggleFavorite}
            />
          )}

          {currentPage === "add-conference" && (
            <AddConferencePage
              onSave={handleSaveConference}
              onCancel={() => setCurrentPage("conferences")}
              existing={conferences.find((c) => c.id === selectedId) || null}
            />
          )}

          {currentPage === "conference-detail" && (
            <ConferenceDetailPage
              conference={currentConf}
              onBack={() => setCurrentPage("conferences")}
              onEdit={() => setCurrentPage("add-conference")}
              onDelete={() => handleDeleteConference(currentConf.id)}
            />
          )}

          {currentPage === "calendar" && (
            <CalendarViewPage
              conferences={conferences}
              setCurrentPage={setCurrentPage}
              setSelectedId={setSelectedId}
            />
          )}

          {currentPage === "notifications" && (
            <NotificationsPage
              notifications={notifications}
              onMarkRead={handleMarkNotifRead}
              onMarkAllRead={handleMarkAllNotifsRead}
              onClear={handleClearNotif}
              setCurrentPage={setCurrentPage}
              setSelectedId={setSelectedId}
            />
          )}

          {currentPage === "settings" && <SettingsViewPage user={user} />}
        </main>
      </div>
    </div>
  );
}
