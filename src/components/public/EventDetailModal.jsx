import React from 'react';
import { Calendar, Clock, MapPin, User, CheckCircle2, Ticket } from 'lucide-react';
import Modal from '../common/ui/Modal';
import Button from '../common/ui/Button';
import toast from 'react-hot-toast';

export default function EventDetailModal({ event, isOpen, onClose }) {
  if (!event) return null;

  const handleRegisterSeat = () => {
    toast.success(`Seat reservation registered for "${event.title}"! Check your email confirmation.`);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={event.title} maxWidth="max-w-2xl">
      <div className="space-y-6">
        {/* Banner */}
        <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 via-primary-950 to-primary-900 text-white space-y-3">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-secondary-500/20 text-secondary-300 text-xs font-bold border border-secondary-400/30">
              {event.category}
            </span>
            <span className={`px-3 py-1 rounded-full text-xs font-bold ${
              event.status === 'Upcoming' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-slate-700 text-slate-300'
            }`}>
              {event.status}
            </span>
          </div>
          <h2 className="text-xl font-extrabold">{event.title}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-white/80">
            <span className="flex items-center gap-2"><Calendar className="w-4 h-4 text-accent-400" /> {event.date}</span>
            <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-accent-400" /> {event.time}</span>
            <span className="flex items-center gap-2 sm:col-span-2"><MapPin className="w-4 h-4 text-accent-400" /> {event.location}</span>
          </div>
        </div>

        {/* Description */}
        <div>
          <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider mb-2">Event Summary</h4>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {event.description}
          </p>
        </div>

        {/* Organizer & Speaker */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60">
          <div>
            <span className="text-[10px] font-bold text-slate-500 uppercase">Featured Speaker</span>
            <p className="text-xs font-bold text-slate-900 dark:text-slate-100 mt-0.5">{event.speaker}</p>
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-500 uppercase">Organized By</span>
            <p className="text-xs font-bold text-slate-900 dark:text-slate-100 mt-0.5">{event.organizer}</p>
          </div>
        </div>

        {/* Agenda Timeline */}
        {event.agenda && (
          <div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider mb-3">Event Schedule</h4>
            <div className="space-y-2">
              {event.agenda.map((slot, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs">
                  <span className="font-bold text-primary-600 dark:text-secondary-400 shrink-0 w-28">{slot.time}</span>
                  <span className="text-slate-700 dark:text-slate-300">{slot.detail}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          {event.status === 'Upcoming' && (
            <Button onClick={handleRegisterSeat} icon={Ticket} className="bg-primary-600 hover:bg-primary-700 text-white">
              Reserve Free Seat
            </Button>
          )}
        </div>
      </div>
    </Modal>
  );
}
