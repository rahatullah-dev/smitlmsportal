import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, ArrowRight, User } from 'lucide-react';
import { cardReveal } from '../../animations/motionVariants';

export default function EventCard({ event, onReadMore }) {
  const {
    title,
    category = 'Event',
    status = 'Upcoming',
    date,
    time,
    location,
    summary,
    speaker,
    badge,
    image
  } = event;

  return (
    <motion.div
      variants={cardReveal}
      className="group flex flex-col bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700/80 overflow-hidden shadow-card hover:shadow-card-hover hover:-translate-y-1.5 transition-all duration-300"
    >
      {/* Event Image or Header Banner */}
      {image ? (
        <div className="h-48 relative overflow-hidden">
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent" />
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-white/20 backdrop-blur-md text-white border border-white/20">
              {category}
            </span>
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
              status === 'Upcoming' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-slate-700 text-slate-300'
            }`}>
              {status}
            </span>
          </div>
          <div className="absolute bottom-3 left-3 right-3 z-10 flex items-center gap-2 text-xs text-white font-medium">
            <Calendar className="w-3.5 h-3.5 text-accent-400 shrink-0" />
            <span>{date}</span>
          </div>
        </div>
      ) : (
        <div className="h-36 bg-gradient-to-br from-slate-900 via-primary-950 to-primary-900 p-4 relative flex flex-col justify-between overflow-hidden">
          <div className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `radial-gradient(circle, #ffffff 1px, transparent 1px)`,
              backgroundSize: '16px 16px',
            }}
          />

          <div className="flex items-center justify-between relative z-10">
            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-white/10 backdrop-blur-md text-secondary-300 border border-white/10">
              {category}
            </span>
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
              status === 'Upcoming' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-slate-700 text-slate-300'
            }`}>
              {status}
            </span>
          </div>

          <div className="relative z-10 flex items-center gap-2 text-xs text-white/80 font-medium">
            <Calendar className="w-3.5 h-3.5 text-accent-400 shrink-0" />
            <span>{date}</span>
          </div>
        </div>
      )}

      {/* Content Body */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        <h3
          onClick={() => onReadMore && onReadMore(event)}
          className="text-base font-bold text-slate-900 dark:text-slate-100 leading-snug cursor-pointer hover:text-primary-600 dark:hover:text-secondary-400 transition-colors line-clamp-2"
        >
          {title}
        </h3>

        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2">
          {summary}
        </p>

        {/* Location & Speaker */}
        <div className="space-y-1.5 text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-700/60 mt-auto">
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-primary-500 shrink-0" />
            <span className="truncate">{location}</span>
          </div>
          {speaker && (
            <div className="flex items-center gap-2">
              <User className="w-3.5 h-3.5 text-secondary-500 shrink-0" />
              <span className="truncate">{speaker}</span>
            </div>
          )}
        </div>

        {/* Read More Button */}
        <button
          onClick={() => onReadMore && onReadMore(event)}
          className="w-full mt-2 py-2.5 text-xs font-bold rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200 hover:bg-primary-600 hover:text-white dark:hover:bg-primary-600 transition-colors flex items-center justify-center gap-1.5"
        >
          Read Event Details
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </motion.div>
  );
}
