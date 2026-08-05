import React, { useState } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Clock, FileText, GraduationCap, CheckSquare } from 'lucide-react';

export default function StudentCalendar() {
  const [currentMonth, setCurrentMonth] = useState('August 2026');

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const calendarEvents = [
    { date: 2, title: 'React Hooks Quiz Due', type: 'quiz', color: 'bg-indigo-500' },
    { date: 5, title: 'E-Commerce Dashboard Submission', type: 'assignment', color: 'bg-amber-500' },
    { date: 8, title: 'DevOps & AWS Webinar', type: 'event', color: 'bg-emerald-500' },
    { date: 15, title: 'SMIT Annual Tech Hackathon', type: 'event', color: 'bg-purple-500' },
    { date: 20, title: 'Mid-Term Exam Results Published', type: 'notice', color: 'bg-rose-500' },
  ];

  // 31 days grid for August
  const calendarDays = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
            Academic Calendar & Schedule
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            View course assignment deadlines, quiz dates, webinars, and official holidays.
          </p>
        </div>

        <div className="flex items-center gap-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl px-4 py-2">
          <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs font-bold text-slate-900 dark:text-slate-100 min-w-[90px] text-center">
            {currentMonth}
          </span>
          <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-4 text-xs font-bold">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-amber-500" />
          <span className="text-slate-600 dark:text-slate-300">Assignments</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-indigo-500" />
          <span className="text-slate-600 dark:text-slate-300">Quizzes</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-emerald-500" />
          <span className="text-slate-600 dark:text-slate-300">Webinars / Hackathons</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-rose-500" />
          <span className="text-slate-600 dark:text-slate-300">Notices / Results</span>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm overflow-x-auto">
        <div className="grid grid-cols-7 gap-2 min-w-[600px]">
          {daysOfWeek.map((day) => (
            <div key={day} className="text-center py-2 text-xs font-extrabold text-slate-400 uppercase">
              {day}
            </div>
          ))}

          {/* Empty offset for August 2026 starting day (Saturday = 6 days offset) */}
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={`offset-${i}`} className="h-24 p-2 rounded-2xl bg-slate-50/50 dark:bg-slate-800/20 border border-dashed border-slate-100 dark:border-slate-800/50" />
          ))}

          {calendarDays.map((dayNum) => {
            const dayEvents = calendarEvents.filter((e) => e.date === dayNum);
            return (
              <div
                key={dayNum}
                className="h-24 p-2 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-800/30 flex flex-col justify-between hover:border-smit-500 transition-colors"
              >
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{dayNum}</span>
                <div className="space-y-1">
                  {dayEvents.map((evt, idx) => (
                    <div
                      key={idx}
                      className={`p-1 rounded-lg ${evt.color} text-white text-[9px] font-bold truncate`}
                      title={evt.title}
                    >
                      {evt.title}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
