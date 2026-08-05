import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, CheckCircle2, Users, Award, Building2 } from 'lucide-react';
import { scrollReveal } from '../../animations/motionVariants';

export default function CTASection({ title, subtitle, primaryText, primaryPath, secondaryText, secondaryPath, onApplyClick }) {
  return (
    <section className="relative overflow-hidden rounded-3xl">
      {/* Enhanced Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-900 via-primary-800 to-secondary-700" />

      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-white/5 blur-3xl animate-pulse-slow" />
        <div className="absolute -bottom-20 -left-20 w-96 h-96 rounded-full bg-accent-500/10 blur-3xl animate-float" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          variants={scrollReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="space-y-8 text-center"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-xs font-semibold text-white shadow-lg">
            <Sparkles className="w-3.5 h-3.5 text-accent-400" />
            Completely Free Admission - No Hidden Costs
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight max-w-3xl mx-auto">
            {title || "Ready to Transform Your Career?"}
          </h2>

          {subtitle && (
            <p className="text-base sm:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
              {subtitle}
            </p>
          )}

          {!subtitle && (
            <p className="text-base sm:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
              Join 100,000+ students who launched their tech careers with SMIT. Start your journey today!
            </p>
          )}

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            {onApplyClick ? (
              <button
                onClick={onApplyClick}
                className="inline-flex items-center gap-2.5 px-8 py-4 bg-accent-500 hover:bg-accent-600 text-slate-900 font-bold rounded-2xl shadow-2xl hover:shadow-glow-accent transition-all duration-300 hover:-translate-y-1 hover:scale-105 text-sm"
              >
                {primaryText || "Apply for Free Admission"}
                <ArrowRight className="w-4.5 h-4.5" />
              </button>
            ) : primaryText && primaryPath && (
              <Link
                to={primaryPath}
                className="inline-flex items-center gap-2.5 px-8 py-4 bg-accent-500 hover:bg-accent-600 text-slate-900 font-bold rounded-2xl shadow-2xl hover:shadow-glow-accent transition-all duration-300 hover:-translate-y-1 hover:scale-105 text-sm"
              >
                {primaryText}
                <ArrowRight className="w-4.5 h-4.5" />
              </Link>
            )}
            {secondaryText && secondaryPath && (
              <Link
                to={secondaryPath}
                className="inline-flex items-center gap-2.5 px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-2xl border-2 border-white/30 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 text-sm"
              >
                {secondaryText}
              </Link>
            )}
          </div>

          {/* Trust Indicators Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-12 mt-8 border-t border-white/20">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex flex-col items-center gap-2 text-white"
            >
              <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20">
                <CheckCircle2 className="w-6 h-6 text-accent-400" />
              </div>
              <div className="text-3xl font-black text-white">100%</div>
              <div className="text-sm text-white/70 font-medium">Free Education</div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex flex-col items-center gap-2 text-white"
            >
              <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20">
                <Users className="w-6 h-6 text-accent-400" />
              </div>
              <div className="text-3xl font-black text-white">100K+</div>
              <div className="text-sm text-white/70 font-medium">Trained Students</div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex flex-col items-center gap-2 text-white"
            >
              <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20">
                <Building2 className="w-6 h-6 text-accent-400" />
              </div>
              <div className="text-3xl font-black text-white">80+</div>
              <div className="text-sm text-white/70 font-medium">Hiring Partners</div>
            </motion.div>
          </div>

          {/* Additional Trust Elements */}
          <div className="flex flex-wrap justify-center gap-3 pt-6">
            {['No Tuition Fees', 'Industry Mentors', 'Job Placement', '18+ Campuses', 'Lifetime Access'].map((feature) => (
              <span key={feature} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-white/90 text-xs font-semibold border border-white/20">
                <CheckCircle2 className="w-3.5 h-3.5 text-accent-400" />
                {feature}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
