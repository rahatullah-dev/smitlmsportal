import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, GraduationCap, Play } from 'lucide-react';
import { ROUTES } from '../../constants/routes';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden min-h-[92vh] flex items-center">
      
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=1920"
          alt="SMIT Campus Students"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/95 via-primary-900/90 to-primary-800/85" />
      </div>

      {/* Animated Background Shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-secondary-500/10 blur-3xl animate-pulse-slow" />
        <div className="absolute top-1/2 -left-32 w-80 h-80 rounded-full bg-accent-500/10 blur-3xl animate-float" />
        <div className="absolute bottom-0 right-1/3 w-64 h-64 rounded-full bg-primary-400/10 blur-3xl animate-float-delayed" />

        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle, #ffffff 1px, transparent 1px)`,
            backgroundSize: '32px 32px',
          }}
        />

        {/* Decorative Circles */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          className="absolute top-16 right-16 w-64 h-64 rounded-full border border-white/5"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="absolute top-16 right-16 w-48 h-48 rounded-full border border-secondary-500/10 m-8"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left Content */}
          <div className="space-y-8">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 text-xs font-semibold text-secondary-300">
                <span className="w-2 h-2 rounded-full bg-secondary-400 animate-pulse" />
                Pakistan's Largest Free IT Training Program
              </span>
            </motion.div>

            {/* Headline */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-3"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.1] tracking-tight">
                Learn. Build.{' '}
                <span className="relative">
                  <span className="text-accent-400">Launch</span>
                  <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 200 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 5.5C50 2.5 100 2.5 199 5.5" stroke="#FFC107" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </span>
                {' '}Your Career
              </h1>
              <p className="text-lg sm:text-xl text-white/70 leading-relaxed max-w-xl font-light">
                Master industry-ready technology skills with Saylani Mass IT Training — completely free, mentor-led, and designed for Pakistan's digital future.
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                to={ROUTES.ADMISSIONS}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-accent-500 hover:bg-accent-600 text-slate-900 font-bold rounded-xl shadow-lg hover:shadow-glow-accent transition-all duration-300 hover:-translate-y-0.5 text-sm"
              >
                Apply for Free Admission
                <ArrowRight className="w-4.5 h-4.5" />
              </Link>
              <Link
                to={ROUTES.COURSES}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl border border-white/20 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 text-sm"
              >
                <Play className="w-4 h-4 text-secondary-400" />
                Explore Courses
              </Link>
            </motion.div>

            {/* Micro Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap items-center gap-6 pt-2 border-t border-white/10"
            >
              {[
                { value: '100K+', label: 'Trained Students' },
                { value: '200+', label: 'Expert Trainers' },
                { value: '18+', label: 'SMIT Campuses' },
                { value: 'FREE', label: 'No Tuition Fee' },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="text-xl font-black text-secondary-400">{stat.value}</span>
                  <span className="text-xs text-white/50 font-medium">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right - Illustration Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="hidden lg:flex justify-center items-center"
          >
            <div className="relative w-full max-w-md">
              {/* Main Card */}
              <div className="bg-white/10 backdrop-blur-md rounded-3xl border border-white/15 p-8 shadow-2xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-accent-500 flex items-center justify-center">
                    <GraduationCap className="w-5 h-5 text-slate-900" />
                  </div>
                  <div>
                    <p className="font-bold text-white text-sm">SMIT Student Portal</p>
                    <p className="text-xs text-white/50">Your Academy Dashboard</p>
                  </div>
                </div>

                {/* Progress Bars */}
                <div className="space-y-4">
                  {[
                    { course: 'React & Node.js', progress: 78, color: 'bg-secondary-400' },
                    { course: 'AI Fundamentals', progress: 52, color: 'bg-accent-400' },
                    { course: 'Database Design', progress: 91, color: 'bg-green-400' },
                  ].map((item) => (
                    <div key={item.course}>
                      <div className="flex justify-between text-xs text-white/70 mb-1.5">
                        <span>{item.course}</span>
                        <span className="font-bold text-white">{item.progress}%</span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${item.progress}%` }}
                          transition={{ duration: 1, delay: 0.8, ease: 'easeOut' }}
                          className={`h-full ${item.color} rounded-full`}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Achievement Badges */}
                <div className="flex items-center gap-2 mt-6 pt-5 border-t border-white/10">
                  <span className="text-xs text-white/50">Achievements:</span>
                  {['🏆', '⭐', '🎯', '🚀'].map((badge, i) => (
                    <motion.span
                      key={i}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 1.2 + i * 0.1 }}
                      className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-sm"
                    >
                      {badge}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Floating Notification */}
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-3 flex items-center gap-2.5 border border-slate-100"
              >
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                  <span className="text-sm">🎉</span>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-900 leading-none">New Batch Open!</p>
                  <p className="text-[9px] text-slate-400 mt-0.5">Web Dev — Jan 2025</p>
                </div>
              </motion.div>

              {/* Bottom Floating Card */}
              <motion.div
                animate={{ y: [5, -5, 5] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
                className="absolute -bottom-4 -left-4 bg-slate-900 rounded-2xl shadow-xl p-3 flex items-center gap-2.5 border border-slate-800"
              >
                <div className="w-8 h-8 rounded-full bg-secondary-500/20 flex items-center justify-center">
                  <span className="text-sm">💼</span>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-white leading-none">100K+ Hired</p>
                  <p className="text-[9px] text-slate-400 mt-0.5">In top tech companies</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
