import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { cardReveal } from '../../animations/motionVariants';

export default function ProcessStep({ step, index, isLast }) {
  const { number, title, description, icon: Icon } = step;

  const colors = [
    { bg: 'bg-primary-100 dark:bg-primary-900/40', text: 'text-primary-600 dark:text-secondary-400', border: 'border-primary-200 dark:border-primary-800', connector: 'bg-primary-300 dark:bg-primary-700' },
    { bg: 'bg-blue-100 dark:bg-blue-900/40', text: 'text-blue-600 dark:text-blue-400', border: 'border-blue-200 dark:border-blue-800', connector: 'bg-blue-300 dark:bg-blue-700' },
    { bg: 'bg-purple-100 dark:bg-purple-900/40', text: 'text-purple-600 dark:text-purple-400', border: 'border-purple-200 dark:border-purple-800', connector: 'bg-purple-300 dark:bg-purple-700' },
    { bg: 'bg-green-100 dark:bg-green-900/40', text: 'text-green-600 dark:text-green-400', border: 'border-green-200 dark:border-green-800', connector: 'bg-green-300 dark:bg-green-700' },
    { bg: 'bg-accent-100 dark:bg-amber-900/40', text: 'text-amber-600 dark:text-amber-400', border: 'border-amber-200 dark:border-amber-800', connector: 'bg-amber-300 dark:bg-amber-700' },
  ];

  const color = colors[index % colors.length];

  return (
    <div className="flex flex-col sm:flex-row items-start gap-6 relative">
      {/* Step Number & Connector */}
      <div className="flex flex-col items-center shrink-0">
        <motion.div
          variants={cardReveal}
          className={`w-14 h-14 rounded-2xl ${color.bg} border-2 ${color.border} flex items-center justify-center shadow-sm`}
        >
          {Icon ? (
            <Icon className={`w-6 h-6 ${color.text}`} />
          ) : (
            <span className={`text-xl font-black ${color.text}`}>{number || index + 1}</span>
          )}
        </motion.div>
        {!isLast && (
          <div className={`hidden sm:block w-0.5 h-16 mt-3 ${color.connector} rounded-full`} />
        )}
      </div>

      {/* Content */}
      <motion.div variants={cardReveal} className="flex-1 pb-8 sm:pb-0">
        <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base mb-1.5 leading-tight">
          {title}
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
          {description}
        </p>
      </motion.div>
    </div>
  );
}
