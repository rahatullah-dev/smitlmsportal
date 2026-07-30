import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Users, GraduationCap, Building2, BookOpen, Star, Award } from 'lucide-react';
import { scrollReveal } from '../../animations/motionVariants';

const stats = [
  { icon: GraduationCap, value: 100000, label: 'Students Trained', suffix: '+', color: 'text-secondary-500' },
  { icon: Users, value: 200, label: 'Expert Trainers', suffix: '+', color: 'text-accent-500' },
  { icon: Building2, value: 18, label: 'Campuses', suffix: '+', color: 'text-green-500' },
  { icon: BookOpen, value: 30, label: 'Tech Courses', suffix: '+', color: 'text-blue-500' },
  { icon: Star, value: 4.9, label: 'Avg. Rating', suffix: '/5', color: 'text-yellow-500', isDecimal: true },
  { icon: Award, value: 95, label: 'Placement Rate', suffix: '%', color: 'text-purple-500' },
];

function CountUp({ target, suffix, isDecimal }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const duration = 1800;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(isDecimal ? parseFloat(current.toFixed(1)) : Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [started, target, isDecimal]);

  return (
    <span ref={ref}>
      {isDecimal ? count.toFixed(1) : count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function StatsBar() {
  return (
    <section className="bg-white dark:bg-slate-900 py-16 border-y border-slate-100 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={scrollReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
        >
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="flex flex-col items-center text-center p-4 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group"
              >
                <div className={`w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform ${stat.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <p className={`text-2xl font-black ${stat.color}`}>
                  <CountUp target={stat.value} suffix={stat.suffix} isDecimal={stat.isDecimal} />
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">{stat.label}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
