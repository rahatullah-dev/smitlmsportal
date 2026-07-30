import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import { cardReveal } from '../../animations/motionVariants';

export default function TestimonialCard({ testimonial }) {
  const { name, role, batch, quote, rating = 5, initial } = testimonial;

  const avatarColors = [
    'from-primary-500 to-secondary-500',
    'from-purple-500 to-indigo-500',
    'from-pink-500 to-rose-500',
    'from-amber-500 to-orange-500',
    'from-teal-500 to-cyan-500',
    'from-blue-500 to-indigo-500',
  ];

  const colorIndex = name.charCodeAt(0) % avatarColors.length;

  return (
    <motion.div
      variants={cardReveal}
      className="flex flex-col bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 group"
    >
      {/* Quote Icon */}
      <Quote className="w-8 h-8 text-primary-100 dark:text-primary-900 mb-4" />

      {/* Stars */}
      <div className="flex items-center gap-1 mb-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`w-3.5 h-3.5 ${i < rating ? 'text-accent-500 fill-accent-500' : 'text-slate-200 dark:text-slate-700'}`}
          />
        ))}
      </div>

      {/* Quote Text */}
      <blockquote className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex-1 italic">
        "{quote}"
      </blockquote>

      {/* Author */}
      <div className="flex items-center gap-3 mt-5 pt-4 border-t border-slate-100 dark:border-slate-700">
        <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${avatarColors[colorIndex]} flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-md`}>
          {initial || name.charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0">
          <p className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate group-hover:text-primary-600 dark:group-hover:text-secondary-400 transition-colors">
            {name}
          </p>
          <p className="text-[10px] text-slate-400 truncate">
            {role} {batch && `— ${batch}`}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
