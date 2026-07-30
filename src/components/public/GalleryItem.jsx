import React from 'react';
import { motion } from 'framer-motion';
import { Maximize2, MapPin, Calendar } from 'lucide-react';
import { cardReveal } from '../../animations/motionVariants';

export default function GalleryItem({ item, onClick }) {
  const { title, category, date, location, image } = item;

  return (
    <motion.div
      variants={cardReveal}
      onClick={() => onClick && onClick(item)}
      className="group relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md cursor-pointer hover:shadow-card-hover transition-all duration-300 aspect-[4/3]"
    >
      {/* Background Image */}
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
      />

      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300 flex flex-col justify-end p-5">
        <div className="space-y-1 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-primary-600/90 text-white text-[10px] font-bold tracking-wider uppercase">
            {category}
          </span>
          <h4 className="text-base font-bold text-white leading-tight">
            {title}
          </h4>
          <div className="flex items-center gap-3 text-xs text-slate-300 font-medium pt-1">
            <span className="flex items-center gap-1"><Calendar className="w-3 h-3 text-secondary-400" /> {date}</span>
            <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-secondary-400" /> {location}</span>
          </div>
        </div>

        {/* Hover Lightbox Icon */}
        <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Maximize2 className="w-4 h-4" />
        </div>
      </div>
    </motion.div>
  );
}
