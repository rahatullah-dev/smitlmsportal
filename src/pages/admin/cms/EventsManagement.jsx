import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  Plus,
  Edit3,
  Trash2,
  Eye,
  Save,
  Filter,
  Search,
  Clock,
  MapPin,
  Users as UsersIcon,
  Tag
} from 'lucide-react';

import Button from '../../../components/common/ui/Button';
import Card from '../../../components/common/ui/Card';
import Modal from '../../../components/common/ui/Modal';
import Loader from '../../../components/common/ui/Loader';
import EmptyState from '../../../components/common/ui/EmptyState';
import { FormInput, FormTextArea, FormSelect } from '../../../components/common/forms';
import { cmsService } from '../../../services/admin/cms.service';
import { useAuth } from '../../../hooks/useAuth';
import { formatDate } from '../../../utils/formatters';

const eventStatuses = [
  { value: 'upcoming', label: 'Upcoming' },
  { value: 'ongoing', label: 'Ongoing' },
  { value: 'completed', label: 'Completed' },
  { value: 'cancelled', label: 'Cancelled' }
];

const eventTypes = [
  { value: 'hackathon', label: 'Hackathon' },
  { value: 'workshop', label: 'Workshop' },
  { value: 'seminar', label: 'Seminar' },
  { value: 'webinar', label: 'Webinar' },
  { value: 'competition', label: 'Competition' },
  { value: 'job_fair', label: 'Job Fair' },
  { value: 'orientation', label: 'Orientation' },
  { value: 'graduation', label: 'Graduation' }
];

export default function EventsManagement() {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [eventForm, setEventForm] = useState({
    title: '',
    description: '',
    eventType: 'workshop',
    eventDate: '',
    eventTime: '',
    location: '',
    venue: '',
    capacity: '',
    registrationLink: '',
    imageURL: null,
    status: 'upcoming',
    isPublished: true,
    isFeatured: false
  });

  useEffect(() => {
    loadEvents();
  }, [filterStatus]);

  const loadEvents = async () => {
    try {
      setLoading(true);
      const result = await cmsService.getEvents(filterStatus);
      if (result.data) {
        setEvents(result.data);
      }
    } catch (error) {
      console.error('Error loading events:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setEventForm({
      title: '',
      description: '',
      eventType: 'workshop',
      eventDate: '',
      eventTime: '',
      location: '',
      venue: '',
      capacity: '',
      registrationLink: '',
      imageURL: null,
      status: 'upcoming',
      isPublished: true,
      isFeatured: false
    });
    setEditingEvent(null);
    setShowModal(true);
  };

  const handleEdit = (event) => {
    setEventForm(event);
    setEditingEvent(event);
    setShowModal(true);
  };
  const handleSave = async () => {
    try {
      if (editingEvent) {
        await cmsService.updateEvent(editingEvent.id, eventForm, user.uid);
      } else {
        await cmsService.createEvent(eventForm, user.uid);
      }
      await loadEvents();
      setShowModal(false);
    } catch (error) {
      console.error('Error saving event:', error);
    }
  };

  const handleDelete = async (eventId) => {
    if (!confirm('Are you sure you want to delete this event?')) return;
    
    try {
      await cmsService.deleteEvent(eventId);
      await loadEvents();
    } catch (error) {
      console.error('Error deleting event:', error);
    }
  };

  const filteredEvents = events.filter(event =>
    event.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    event.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return <Loader fullScreen text="Loading events..." />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Calendar className="w-7 h-7 text-primary-600" />
            Events Management
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Upcoming events, hackathons, workshops, and announcements
          </p>
        </div>
        <Button icon={Plus} onClick={handleCreate} className="shrink-0">
          Create Event
        </Button>
      </div>

      {/* Filters & Search */}
      <Card className="p-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search events..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="all">All Status</option>
            {eventStatuses.map(status => (
              <option key={status.value} value={status.value}>
                {status.label}
              </option>
            ))}
          </select>
        </div>
      </Card>

      {/* Events Grid */}
      {filteredEvents.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((event) => (
            <Card key={event.id} className="p-0 overflow-hidden group">
              {event.imageURL && (
                <div className="aspect-video bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <img
                    src={event.imageURL}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              )}
              
              <div className="p-5 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 text-lg">
                      {event.title}
                    </h3>
                    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium mt-1 ${
                      event.status === 'upcoming' ? 'bg-blue-100 text-blue-700' :
                      event.status === 'ongoing' ? 'bg-green-100 text-green-700' :
                      event.status === 'completed' ? 'bg-slate-100 text-slate-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {event.status}
                    </span>
                  </div>
                  
                  {event.isFeatured && (
                    <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs font-medium rounded">
                      Featured
                    </span>
                  )}
                </div>
                
                <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
                  {event.description}
                </p>
                
                <div className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  {event.eventDate && (
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{event.eventDate} {event.eventTime && `• ${event.eventTime}`}</span>
                    </div>
                  )}
                  {event.location && (
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span>{event.location}</span>
                    </div>
                  )}
                  {event.capacity && (
                    <div className="flex items-center gap-2">
                      <UsersIcon className="w-4 h-4" />
                      <span>Capacity: {event.capacity}</span>
                    </div>
                  )}
                </div>
                
                <div className="flex items-center gap-2 pt-3 border-t border-slate-200 dark:border-slate-700">
                  <Button
                    size="sm"
                    variant="outline"
                    icon={Edit3}
                    onClick={() => handleEdit(event)}
                    className="flex-1"
                  >
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    icon={Trash2}
                    onClick={() => handleDelete(event.id)}
                    className="text-red-600"
                  />
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Calendar}
          title="No events found"
          description={searchQuery ? "No events match your search" : "Create your first event"}
          action={!searchQuery && (
            <Button icon={Plus} onClick={handleCreate}>
              Create Event
            </Button>
          )}
        />
      )}

      {/* Event Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingEvent ? 'Edit Event' : 'Create New Event'}
        size="lg"
      >
        <div className="space-y-4 max-h-[70vh] overflow-y-auto">
          <FormInput
            label="Event Title"
            value={eventForm.title}
            onChange={(value) => setEventForm(prev => ({ ...prev, title: value }))}
            placeholder="National AI Hackathon 2024"
            required
          />
          
          <FormTextArea
            label="Description"
            value={eventForm.description}
            onChange={(value) => setEventForm(prev => ({ ...prev, description: value }))}
            placeholder="Event details and information..."
            rows={4}
          />
          
          <div className="grid grid-cols-2 gap-4">
            <FormSelect
              label="Event Type"
              value={eventForm.eventType}
              onChange={(value) => setEventForm(prev => ({ ...prev, eventType: value }))}
              options={eventTypes}
            />
            
            <FormSelect
              label="Status"
              value={eventForm.status}
              onChange={(value) => setEventForm(prev => ({ ...prev, status: value }))}
              options={eventStatuses}
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <FormInput
              label="Event Date"
              type="date"
              value={eventForm.eventDate}
              onChange={(value) => setEventForm(prev => ({ ...prev, eventDate: value }))}
            />
            
            <FormInput
              label="Event Time"
              type="time"
              value={eventForm.eventTime}
              onChange={(value) => setEventForm(prev => ({ ...prev, eventTime: value }))}
            />
          </div>
          
          <FormInput
            label="Location"
            value={eventForm.location}
            onChange={(value) => setEventForm(prev => ({ ...prev, location: value }))}
            placeholder="Karachi, Pakistan"
          />
          
          <FormInput
            label="Venue"
            value={eventForm.venue}
            onChange={(value) => setEventForm(prev => ({ ...prev, venue: value }))}
            placeholder="SMIT Main Campus"
          />
          
          <div className="grid grid-cols-2 gap-4">
            <FormInput
              label="Capacity"
              type="number"
              value={eventForm.capacity}
              onChange={(value) => setEventForm(prev => ({ ...prev, capacity: value }))}
              placeholder="100"
            />
            
            <FormInput
              label="Registration Link"
              value={eventForm.registrationLink}
              onChange={(value) => setEventForm(prev => ({ ...prev, registrationLink: value }))}
              placeholder="https://..."
            />
          </div>
          
          <div className="flex items-center gap-6">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={eventForm.isPublished}
                onChange={(e) => setEventForm(prev => ({ ...prev, isPublished: e.target.checked }))}
                className="w-4 h-4 text-primary-600 border-slate-300 rounded focus:ring-primary-500"
              />
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Published
              </span>
            </label>
            
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={eventForm.isFeatured}
                onChange={(e) => setEventForm(prev => ({ ...prev, isFeatured: e.target.checked }))}
                className="w-4 h-4 text-primary-600 border-slate-300 rounded focus:ring-primary-500"
              />
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Featured
              </span>
            </label>
          </div>
          
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-700">
            <Button variant="outline" onClick={() => setShowModal(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              disabled={!eventForm.title.trim()}
              icon={Save}
            >
              {editingEvent ? 'Update' : 'Create'} Event
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}