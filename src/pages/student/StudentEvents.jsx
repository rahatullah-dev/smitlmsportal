import React, { useState, useEffect } from 'react';
import { GraduationCap, Calendar, MapPin, Clock } from 'lucide-react';
import EventCard from '../../components/student/common/EventCard';
import SkeletonLoader from '../../components/student/common/SkeletonLoader';
import Modal from '../../components/common/ui/Modal';
import Button from '../../components/common/ui/Button';
import { studentService } from '../../services/student.service';

export default function StudentEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState(null);

  useEffect(() => {
    async function loadEvents() {
      setLoading(true);
      const res = await studentService.getEvents();
      setEvents(res.data || []);
      setLoading(false);
    }
    loadEvents();
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
          Seminars, Hackathons & Events
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Participate in tech workshops, annual hackathons, guest lectures, and industry networking sessions.
        </p>
      </div>

      {loading ? (
        <SkeletonLoader count={2} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((evt) => (
            <EventCard key={evt.id} event={evt} onSelect={(e) => setSelectedEvent(e)} />
          ))}
        </div>
      )}

      {/* Event Details & Registration Modal */}
      {selectedEvent && (
        <Modal isOpen={!!selectedEvent} onClose={() => setSelectedEvent(null)} title={selectedEvent.title}>
          <div className="space-y-4">
            <div className="h-44 rounded-2xl overflow-hidden">
              <img src={selectedEvent.banner} alt={selectedEvent.title} className="w-full h-full object-cover" />
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {selectedEvent.description}
            </p>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-smit-500" />
                <span className="font-bold">{selectedEvent.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-smit-500" />
                <span>{selectedEvent.time}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-smit-500" />
                <span>{selectedEvent.location}</span>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
              <Button variant="outline" size="sm" onClick={() => setSelectedEvent(null)}>
                Close
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  alert(`Successfully registered for ${selectedEvent.title}! Confirmation ticket sent to email.`);
                  setSelectedEvent(null);
                }}
              >
                Register For Event
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
