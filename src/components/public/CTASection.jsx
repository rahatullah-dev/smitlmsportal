import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { scrollReveal } from '../../animations/motionVariants';

export default function CTASection({ title, subtitle, primaryText, primaryPath, secondaryText, secondaryPath }) {
  return (
    <section className="relative overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-700 via-primary-600 to-secondary-500" />

      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-accent-500/10 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
            backgroundSize: '28px 28px',
          }}
        />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <motion.div
          variants={scrollReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="space-y-6"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 text-xs font-semibold text-white/80">
            <Sparkles className="w-3.5 h-3.5 text-accent-400 animate-spin" />
            Completely Free Admission
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
            {title}
          </h2>

          {subtitle && (
            <p className="text-base sm:text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">
              {subtitle}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            {primaryText && primaryPath && (
              <Link
                to={primaryPath}
                className="inline-flex items-center gap-2.5 px-8 py-4 bg-accent-500 hover:bg-accent-600 text-slate-900 font-bold rounded-2xl shadow-lg hover:shadow-glow-accent transition-all duration-300 hover:-translate-y-0.5 text-sm"
              >
                {primaryText}
                <ArrowRight className="w-4.5 h-4.5" />
              </Link>
            )}
            {secondaryText && secondaryPath && (
              <Link
                to={secondaryPath}
                className="inline-flex items-center gap-2.5 px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-2xl border border-white/20 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 text-sm"
              >
                {secondaryText}
              </Link>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
