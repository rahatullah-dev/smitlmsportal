import React from 'react';
import { X, MapPin, Calendar } from 'lucide-react';
import Modal from '../common/ui/Modal';

export default function LightboxModal({ item, isOpen, onClose }) {
  if (!item) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={item.title} maxWidth="max-w-4xl">
      <div className="space-y-4">
        {/* Large Image View */}
        <div className="relative rounded-2xl overflow-hidden bg-slate-950 aspect-video flex items-center justify-center border border-slate-800">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-xs font-bold text-white border border-white/20">
              {item.category}
            </span>
          </div>
        </div>

        {/* Info */}
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 space-y-2">
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">{item.title}</h3>
          <p className="text-xs text-slate-600 dark:text-slate-300">{item.description}</p>
          <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-slate-500 dark:text-slate-400 font-medium">
            <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-primary-500" /> {item.date}</span>
            <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-primary-500" /> {item.location}</span>
          </div>
        </div>
      </div>
    </Modal>
  );
}
