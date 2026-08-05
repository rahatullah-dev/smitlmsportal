import React from 'react';
import { motion } from 'framer-motion';
import { Clock, ArrowRight, BookOpen, User, Star, CheckCircle2 } from 'lucide-react';
import { cardReveal } from '../../animations/motionVariants';

const levelColors = {
  Beginner: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400',
  'Beginner to Intermediate': 'bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-400',
  'Beginner to Advanced': 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300',
  Intermediate: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400',
  Advanced: 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-400',
};

export default function CourseCard({ course, onViewDetails, onApply, colorIndex = 0 }) {
  const {
    title,
    description,
    duration,
    level = 'Beginner',
    category = 'Software Development',
    instructor = 'SMIT Faculty',
    badge,
    rating = 4.9,
    enrolledCount = '10,000+',
    thumbnail
  } = course;

  const gradients = [
    'from-primary-700 via-primary-600 to-secondary-600',
    'from-emerald-700 via-teal-600 to-secondary-500',
    'from-slate-800 via-primary-800 to-teal-700',
    'from-teal-800 via-primary-700 to-emerald-600',
    'from-slate-900 via-primary-900 to-secondary-600',
  ];

  const currentGradient = gradients[colorIndex % gradients.length];

  return (
    <motion.div
      variants={cardReveal}
      className="group flex flex-col bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700/80 overflow-hidden shadow-card hover:shadow-card-hover hover:-translate-y-1.5 transition-all duration-300"
    >
      {/* Thumbnail Banner */}
      {thumbnail ? (
        <div className="h-40 relative overflow-hidden">
          <img 
            src={thumbnail} 
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/40 to-transparent" />
          
          {/* Category & Badge */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold backdrop-blur-md bg-black/30 text-white border border-white/20">
              {category}
            </span>
            <span className="px-2.5 py-1 rounded-full text-[10px] font-black bg-accent-500 text-slate-900 shadow-xs">
              {badge || 'FREE'}
            </span>
          </div>

          {/* Level Tag */}
          <div className="absolute bottom-3 left-3 z-10">
            <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${levelColors[level] || 'bg-white/90 text-slate-900'}`}>
              {level}
            </span>
          </div>
        </div>
      ) : (
        <div className={`h-40 bg-gradient-to-br ${currentGradient} relative overflow-hidden flex items-center justify-center p-4`}>
          <div className="absolute inset-0 opacity-15"
            style={{
              backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)`,
              backgroundSize: '20px 20px',
            }}
          />
          <BookOpen className="w-16 h-16 text-white/20 transform group-hover:scale-110 transition-transform duration-500" />
          
          {/* Category & Badge */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold backdrop-blur-md bg-black/30 text-white border border-white/20">
              {category}
            </span>
            <span className="px-2.5 py-1 rounded-full text-[10px] font-black bg-accent-500 text-slate-900 shadow-xs">
              {badge || 'FREE'}
            </span>
          </div>

          {/* Level Tag */}
          <div className="absolute bottom-3 left-3">
            <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${levelColors[level] || 'bg-white/90 text-slate-900'}`}>
              {level}
            </span>
          </div>
        </div>
      )}

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        <div className="flex items-center gap-1.5 text-xs text-amber-500 font-bold">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span>{rating}</span>
          <span className="text-slate-400 font-normal">({enrolledCount} enrolled)</span>
        </div>

        <h3
          onClick={() => onViewDetails && onViewDetails(course)}
          className="text-base font-bold text-slate-900 dark:text-slate-100 leading-snug line-clamp-2 cursor-pointer hover:text-primary-600 dark:hover:text-secondary-400 transition-colors"
        >
          {title}
        </h3>

        {description && (
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2">
            {description}
          </p>
        )}

        {/* Meta Info */}
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mt-auto pt-3 border-t border-slate-100 dark:border-slate-700/60">
          <span className="flex items-center gap-1.5 font-medium">
            <Clock className="w-3.5 h-3.5 text-primary-500" />
            {duration}
          </span>
          <span className="flex items-center gap-1.5 text-slate-400 font-medium">
            <User className="w-3.5 h-3.5" />
            {instructor}
          </span>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            onClick={() => onViewDetails && onViewDetails(course)}
            className="w-full py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors text-center"
          >
            Details
          </button>
          <button
            onClick={() => onApply ? onApply(course) : (onViewDetails && onViewDetails(course))}
            className="w-full py-2 text-xs font-bold rounded-xl bg-primary-600 hover:bg-primary-700 text-white transition-colors flex items-center justify-center gap-1 shadow-xs"
          >
            Apply
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
