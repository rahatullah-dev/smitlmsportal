import React, { useState } from 'react';
import { Settings, Sun, Moon, Globe, Bell, Shield, Save, CheckCircle2 } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import Button from '../../components/common/ui/Button';

export default function StudentSettings() {
  const { theme, toggleTheme } = useTheme();
  const [language, setLanguage] = useState('English');
  const [notifications, setNotifications] = useState({
    emailAssignment: true,
    emailQuiz: true,
    pushAttendance: true,
    pushNotices: true,
  });
  const [saved, setSaved] = useState(false);

  const handleSaveSettings = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div>
        <h1 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
          Portal & Account Settings
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Customize interface appearance, language, email alert frequencies, and privacy preferences.
        </p>
      </div>

      {saved && (
        <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 font-bold text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>Portal settings updated successfully!</span>
        </div>
      )}

      <form onSubmit={handleSaveSettings} className="space-y-6">
        {/* Appearance Section */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-sm">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100 border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center gap-2">
            <Sun className="w-4 h-4 text-smit-500" />
            <span>Theme & Display Settings</span>
          </h3>

          <div className="flex items-center justify-between py-2 text-xs">
            <div>
              <p className="font-bold text-slate-900 dark:text-slate-100">Color Mode Theme</p>
              <p className="text-slate-500 dark:text-slate-400">Switch between light and dark high-contrast themes.</p>
            </div>
            <button
              type="button"
              onClick={toggleTheme}
              className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 font-bold text-xs flex items-center gap-2 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4 text-indigo-500" />}
              <span className="capitalize">{theme} Mode</span>
            </button>
          </div>

          <div className="flex items-center justify-between py-2 border-t border-slate-100 dark:border-slate-800 text-xs">
            <div>
              <p className="font-bold text-slate-900 dark:text-slate-100">Portal Language</p>
              <p className="text-slate-500 dark:text-slate-400">Select default interface language.</p>
            </div>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-bold"
            >
              <option value="English">English (US)</option>
              <option value="Urdu">Urdu (اردو)</option>
            </select>
          </div>
        </div>

        {/* Notification Preferences */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-sm">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100 border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center gap-2">
            <Bell className="w-4 h-4 text-smit-500" />
            <span>Notification Preferences</span>
          </h3>

          <div className="space-y-3 text-xs">
            <label className="flex items-center justify-between cursor-pointer py-1">
              <span className="font-bold text-slate-900 dark:text-slate-100">Email alerts for upcoming assignment due dates</span>
              <input
                type="checkbox"
                checked={notifications.emailAssignment}
                onChange={(e) => setNotifications({ ...notifications, emailAssignment: e.target.checked })}
                className="w-4 h-4 rounded text-smit-500 focus:ring-smit-500"
              />
            </label>
            <label className="flex items-center justify-between cursor-pointer py-1 border-t border-slate-100 dark:border-slate-800">
              <span className="font-bold text-slate-900 dark:text-slate-100">Email notifications when quiz scores are published</span>
              <input
                type="checkbox"
                checked={notifications.emailQuiz}
                onChange={(e) => setNotifications({ ...notifications, emailQuiz: e.target.checked })}
                className="w-4 h-4 rounded text-smit-500 focus:ring-smit-500"
              />
            </label>
            <label className="flex items-center justify-between cursor-pointer py-1 border-t border-slate-100 dark:border-slate-800">
              <span className="font-bold text-slate-900 dark:text-slate-100">Instant push notifications for attendance entries</span>
              <input
                type="checkbox"
                checked={notifications.pushAttendance}
                onChange={(e) => setNotifications({ ...notifications, pushAttendance: e.target.checked })}
                className="w-4 h-4 rounded text-smit-500 focus:ring-smit-500"
              />
            </label>
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end">
          <Button variant="primary" size="sm" type="submit">
            <Save className="w-4 h-4 mr-1.5" />
            Save Portal Settings
          </Button>
        </div>
      </form>
    </div>
  );
}
