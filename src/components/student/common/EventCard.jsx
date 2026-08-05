import React from 'react';
import { Calendar, MapPin, Clock } from 'lucide-react';

export default function EventCard({ event, onSelect }) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
      <div>
        <div className="relative h-36 overflow-hidden bg-slate-100 dark:bg-slate-800">
          <img
            src={event.banner}
            alt={event.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-3 left-3 bg-smit-500 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-lg uppercase tracking-wider">
            {event.type}
          </div>
        </div>

        <div className="p-5 space-y-2">
          <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 line-clamp-1">
            {event.title}
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
            {event.description}
          </p>

          <div className="space-y-1.5 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-smit-500" />
              <span>{event.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-smit-500" />
              <span>{event.time}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-smit-500" />
              <span className="truncate">{event.location}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-5 pt-0">
        <button
          onClick={() => onSelect && onSelect(event)}
          className="w-full py-2 px-3 rounded-xl bg-slate-900 dark:bg-slate-100 hover:bg-smit-500 text-white dark:text-slate-900 dark:hover:text-white font-bold text-xs transition-colors"
        >
          View Details & Register
        </button>
      </div>
    </div>
  );
}
