import React from 'react';
import { Link } from 'react-router-dom';
import {
  Facebook, Youtube, Linkedin, Instagram, Twitter,
  MapPin, Mail, Phone, ExternalLink, ArrowRight,
} from 'lucide-react';
import { ROUTES } from '../../../constants/routes';
import { APP_CONSTANTS } from '../../../constants/app.constants';

const quickLinks = [
  { label: 'Home', path: ROUTES.HOME },
  { label: 'About Us', path: ROUTES.ABOUT },
  { label: 'Courses', path: ROUTES.COURSES },
  { label: 'Admissions', path: ROUTES.ADMISSIONS },
  { label: 'Events', path: ROUTES.EVENTS },
  { label: 'Gallery', path: ROUTES.GALLERY },
];

const portalLinks = [
  { label: 'Student Portal', path: ROUTES.LOGIN },
  { label: 'Trainer Console', path: ROUTES.LOGIN },
  { label: 'Admin Suite', path: ROUTES.LOGIN },
  { label: 'FAQs', path: ROUTES.FAQS },
  { label: 'Contact Us', path: ROUTES.CONTACT },
];

const courseHighlights = [
  'Web & Mobile App Development',
  'AI & Machine Learning',
  'Graphic Design & UI/UX',
  'Cyber Security',
  'Cloud Computing',
  'Digital Marketing',
];

const socialLinks = [
  { icon: Facebook, label: 'Facebook', href: 'https://facebook.com/SaylaniWelfare', color: 'hover:text-blue-500' },
  { icon: Youtube, label: 'YouTube', href: 'https://youtube.com/@SaylaniWelfare', color: 'hover:text-red-500' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com', color: 'hover:text-blue-400' },
  { icon: Instagram, label: 'Instagram', href: 'https://instagram.com', color: 'hover:text-pink-500' },
  { icon: Twitter, label: 'Twitter / X', href: 'https://twitter.com', color: 'hover:text-sky-400' },
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 text-sm">
      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand Column */}
          <div className="lg:col-span-1 space-y-5">
            <Link to={ROUTES.HOME} className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white font-black text-lg shadow-lg group-hover:shadow-glow-primary transition-all">
                S
              </div>
              <div>
                <p className="font-extrabold text-white text-base tracking-tight leading-tight">SMIT LMS</p>
                <p className="text-[10px] text-secondary-400 font-semibold tracking-widest uppercase">Saylani MIT Program</p>
              </div>
            </Link>
            <p className="text-slate-400 text-xs leading-relaxed">
              Empowering Pakistan's youth with world-class IT education. Free, accessible, and industry-aligned technical training programs under the Saylani Welfare Trust.
            </p>

            {/* Social Icons */}
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest mb-3">Follow Us</p>
              <div className="flex items-center gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className={`w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 ${social.color} hover:bg-slate-700 transition-all duration-200`}
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-bold text-white text-sm uppercase tracking-widest border-b border-slate-800 pb-3">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="flex items-center gap-2 text-slate-400 hover:text-secondary-400 transition-colors group"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-primary-500 group-hover:translate-x-0.5 transition-transform" />
                    {link.label}
                  </Link>
                </li>
              ))}
              {portalLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="flex items-center gap-2 text-slate-400 hover:text-secondary-400 transition-colors group"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-primary-500 group-hover:translate-x-0.5 transition-transform" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses Column */}
          <div className="space-y-4">
            <h4 className="font-bold text-white text-sm uppercase tracking-widest border-b border-slate-800 pb-3">
              Popular Courses
            </h4>
            <ul className="space-y-2.5">
              {courseHighlights.map((course) => (
                <li key={course}>
                  <Link
                    to={ROUTES.COURSES}
                    className="flex items-center gap-2 text-slate-400 hover:text-secondary-400 transition-colors group"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-accent-500 group-hover:translate-x-0.5 transition-transform shrink-0" />
                    <span className="line-clamp-1">{course}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-bold text-white text-sm uppercase tracking-widest border-b border-slate-800 pb-3">
              Contact & Hours
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary-500 mt-0.5 shrink-0" />
                <p className="text-slate-400 text-xs leading-relaxed">
                  Bahadurabad, Karachi, Pakistan.<br />
                  Multiple campuses across Pakistan.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-primary-500 shrink-0" />
                <a href="mailto:support@saylani.org" className="text-slate-400 hover:text-secondary-400 transition-colors text-xs">
                  support@saylani.org
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary-500 shrink-0" />
                <a href="tel:+922111729526" className="text-slate-400 hover:text-secondary-400 transition-colors text-xs">
                  +92 (21) 111-729-526
                </a>
              </div>

              <div className="bg-slate-800/60 rounded-xl p-4 space-y-2">
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Working Hours</p>
                <p className="text-xs text-slate-300">Monday – Friday: <span className="text-white font-semibold">9:00 AM – 6:00 PM</span></p>
                <p className="text-xs text-slate-300">Saturday: <span className="text-white font-semibold">9:00 AM – 2:00 PM</span></p>
                <p className="text-xs text-slate-300">Sunday: <span className="text-accent-400 font-semibold">Closed</span></p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} {APP_CONSTANTS.ORGANIZATION}. All Rights Reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-slate-500">
            <Link to={ROUTES.HOME} className="hover:text-slate-300 transition-colors">Privacy Policy</Link>
            <Link to={ROUTES.HOME} className="hover:text-slate-300 transition-colors">Terms of Service</Link>
            <Link to={ROUTES.CONTACT} className="hover:text-slate-300 transition-colors">Support</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
