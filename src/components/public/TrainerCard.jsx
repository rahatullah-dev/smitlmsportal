import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Star, Award, CheckCircle2 } from 'lucide-react';
import { cardReveal } from '../../animations/motionVariants';

export default function TrainerCard({ trainer, colorIndex = 0 }) {
  const { name, role, track, experience, bio, avatar, coverImage, skills = [] } = trainer;

  const gradients = [
    'from-primary-700 to-secondary-600',
    'from-emerald-700 to-teal-600',
    'from-slate-800 to-teal-700',
    'from-teal-800 to-emerald-700',
  ];

  return (
    <motion.div
      variants={cardReveal}
      className="group bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700/80 overflow-hidden shadow-card hover:shadow-card-hover hover:-translate-y-1.5 transition-all duration-300 flex flex-col text-center"
    >
      {/* Background Cover */}
      {coverImage ? (
        <div className="h-32 relative flex items-end justify-center overflow-hidden">
          <img 
            src={coverImage} 
            alt={`${name} cover`}
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/40 via-slate-900/60 to-slate-900/80" />
          {/* Avatar Container - Larger and Better Positioned */}
          <div className="relative w-28 h-28 rounded-2xl border-4 border-white dark:border-slate-800 translate-y-14 shadow-xl overflow-hidden bg-white dark:bg-slate-900 z-10">
            {avatar ? (
              <img 
                src={avatar} 
                alt={name} 
                className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-300" 
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-white font-extrabold text-3xl bg-primary-600">
                {name.charAt(0)}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className={`h-32 bg-gradient-to-br ${gradients[colorIndex % gradients.length]} relative flex items-end justify-center`}>
          <div className="absolute inset-0 opacity-15"
            style={{
              backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
              backgroundSize: '16px 16px',
            }}
          />
          {/* Avatar Container - Larger and Better Positioned */}
          <div className="relative w-28 h-28 rounded-2xl border-4 border-white dark:border-slate-800 translate-y-14 shadow-xl overflow-hidden bg-white dark:bg-slate-900 z-10">
            {avatar ? (
              <img 
                src={avatar} 
                alt={name} 
                className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-300" 
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-white font-extrabold text-3xl bg-primary-600">
                {name.charAt(0)}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Info Body - Adjusted padding for larger avatar */}
      <div className="pt-16 pb-6 px-5 flex-1 flex flex-col items-center justify-between space-y-3">
        <div>
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-primary-50 dark:bg-primary-950/60 text-primary-700 dark:text-secondary-400 text-[10px] font-bold border border-primary-200 dark:border-primary-800 mb-1">
            {track}
          </span>
          <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base group-hover:text-primary-600 dark:group-hover:text-secondary-400 transition-colors">
            {name}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{role}</p>
        </div>

        {bio && (
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2 px-2">
            {bio}
          </p>
        )}

        {/* Skills Pills */}
        {skills.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-1.5 pt-2">
            {skills.slice(0, 3).map((skill, idx) => (
              <span key={idx} className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-700/60 text-[10px] font-semibold text-slate-700 dark:text-slate-300">
                {skill}
              </span>
            ))}
          </div>
        )}

        <div className="w-full pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs text-slate-500 font-medium">
          <span className="flex items-center gap-1">
            <Award className="w-3.5 h-3.5 text-accent-500" />
            {experience || 'Senior Mentor'}
          </span>
          <span className="text-primary-600 dark:text-secondary-400 font-bold">
            SMIT Faculty
          </span>
        </div>
      </div>
    </motion.div>
  );
}
