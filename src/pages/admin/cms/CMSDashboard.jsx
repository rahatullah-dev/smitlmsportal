import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Layout,
  FileText,
  BarChart3,
  GraduationCap,
  Users,
  Star,
  Images,
  Calendar,
  Bell,
  HelpCircle,
  Download,
  MapPin,
  Share2,
  Search,
  Settings,
  Eye,
  Edit3,
  ArrowRight,
  Globe,
  Sparkles
} from 'lucide-react';

import Container from '../../../components/common/ui/Container';
import Button from '../../../components/common/ui/Button';
import Card from '../../../components/common/ui/Card';
import StatCard from '../../../components/admin/dashboard/StatisticsCard';
import { ROUTES } from '../../../constants/routes';
import { cmsService } from '../../../services/admin/cms.service';
import { scrollReveal } from '../../../animations/motionVariants';

const cmsModules = [
  {
    id: 'hero',
    title: 'Hero Section',
    description: 'Manage main banner, headlines, CTAs, and background images',
    icon: Layout,
    route: ROUTES.ADMIN_CMS_HERO,
    color: 'from-blue-500 to-blue-600',
    stats: { label: 'Active', value: 'Published' }
  },
  {
    id: 'about',
    title: 'About Section',
    description: 'Update institute info, mission, vision, and objectives',
    icon: FileText,
    route: ROUTES.ADMIN_CMS_ABOUT,
    color: 'from-green-500 to-green-600',
    stats: { label: 'Status', value: 'Live' }
  },
  {
    id: 'statistics',
    title: 'Statistics Counter',
    description: 'Manage animated counters for students, courses, and success metrics',
    icon: BarChart3,
    route: ROUTES.ADMIN_CMS_STATISTICS,
    color: 'from-purple-500 to-purple-600',
    stats: { label: 'Counters', value: '6' }
  },
  {
    id: 'courses',
    title: 'Featured Courses',
    description: 'Showcase course catalog, pricing, and enrollment information',
    icon: GraduationCap,
    route: ROUTES.ADMIN_CMS_COURSES,
    color: 'from-orange-500 to-orange-600',
    stats: { label: 'Published', value: '12' }
  },
  {
    id: 'trainers',
    title: 'Featured Trainers',
    description: 'Highlight expert instructors, bios, and specializations',
    icon: Users,
    route: ROUTES.ADMIN_CMS_TRAINERS,
    color: 'from-cyan-500 to-cyan-600',
    stats: { label: 'Featured', value: '8' }
  },
  {
    id: 'testimonials',
    title: 'Success Stories',
    description: 'Student testimonials, reviews, and achievement stories',
    icon: Star,
    route: ROUTES.ADMIN_CMS_TESTIMONIALS,
    color: 'from-yellow-500 to-yellow-600',
    stats: { label: 'Stories', value: '24' }
  },
  {
    id: 'gallery',
    title: 'Media Gallery',
    description: 'Photo albums, videos, campus images, and event galleries',
    icon: Images,
    route: ROUTES.ADMIN_CMS_GALLERY,
    color: 'from-pink-500 to-pink-600',
    stats: { label: 'Albums', value: '6' }
  },
  {
    id: 'events',
    title: 'Events Calendar',
    description: 'Upcoming events, hackathons, workshops, and announcements',
    icon: Calendar,
    route: ROUTES.ADMIN_CMS_EVENTS,
    color: 'from-indigo-500 to-indigo-600',
    stats: { label: 'Upcoming', value: '5' }
  },
  {
    id: 'notices',
    title: 'Notice Board',
    description: 'Important notices, alerts, admissions updates, and announcements',
    icon: Bell,
    route: ROUTES.ADMIN_CMS_NOTICES,
    color: 'from-red-500 to-red-600',
    stats: { label: 'Active', value: '3' }
  },
  {
    id: 'faqs',
    title: 'FAQ Management',
    description: 'Frequently asked questions organized by categories',
    icon: HelpCircle,
    route: ROUTES.ADMIN_CMS_FAQS,
    color: 'from-emerald-500 to-emerald-600',
    stats: { label: 'Questions', value: '28' }
  },
  {
    id: 'downloads',
    title: 'Downloads Center',
    description: 'Prospectus, forms, certificates, and important documents',
    icon: Download,
    route: ROUTES.ADMIN_CMS_DOWNLOADS,
    color: 'from-violet-500 to-violet-600',
    stats: { label: 'Files', value: '15' }
  },
  {
    id: 'contact',
    title: 'Contact Information',
    description: 'Campus addresses, phone numbers, email, and office hours',
    icon: MapPin,
    route: ROUTES.ADMIN_CMS_CONTACT,
    color: 'from-teal-500 to-teal-600',
    stats: { label: 'Locations', value: '18+' }
  },
  {
    id: 'social',
    title: 'Social Media',
    description: 'Social media links and integration settings',
    icon: Share2,
    route: ROUTES.ADMIN_CMS_SOCIAL,
    color: 'from-blue-600 to-purple-600',
    stats: { label: 'Platforms', value: '6' }
  },
  {
    id: 'seo',
    title: 'SEO Settings',
    description: 'Meta tags, keywords, Open Graph, and search optimization',
    icon: Search,
    route: ROUTES.ADMIN_CMS_SEO,
    color: 'from-slate-600 to-slate-700',
    stats: { label: 'Score', value: '92/100' }
  }
];

export default function CMSDashboard() {
  const [cmsStats, setCmsStats] = useState({
    totalSections: 14,
    publishedSections: 12,
    lastUpdated: 'Today, 2:30 PM',
    totalVisits: '2.4M'
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCMSData();
  }, []);

  const loadCMSData = async () => {
    try {
      // Load basic stats - you can enhance this with real data
      setTimeout(() => {
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Error loading CMS data:', error);
      setLoading(false);
    }
  };
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Globe className="w-7 h-7 text-primary-600" />
            Website Content Management
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Manage all public website content without coding
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            icon={Eye}
            onClick={() => window.open('/', '_blank')}
            className="shrink-0"
          >
            Preview Website
          </Button>
          <Button
            icon={Sparkles}
            className="shrink-0"
          >
            Publish Changes
          </Button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Sections"
          value={cmsStats.totalSections}
          icon={Layout}
          color="blue"
          loading={loading}
        />
        <StatCard
          title="Published"
          value={cmsStats.publishedSections}
          icon={Eye}
          color="green"
          loading={loading}
        />
        <StatCard
          title="Last Updated"
          value={cmsStats.lastUpdated}
          icon={Edit3}
          color="orange"
          loading={loading}
        />
        <StatCard
          title="Total Visits"
          value={cmsStats.totalVisits}
          icon={BarChart3}
          color="purple"
          loading={loading}
        />
      </div>

      {/* CMS Modules Grid */}
      <motion.div
        variants={scrollReveal}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {cmsModules.map((module, index) => {
          const Icon = module.icon;
          return (
            <motion.div
              key={module.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link to={module.route}>
                <Card className="p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group border-slate-200 dark:border-slate-700">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${module.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors" />
                    </div>
                    
                    <div>
                      <h3 className="font-bold text-slate-900 dark:text-slate-100 text-lg mb-2">
                        {module.title}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {module.description}
                      </p>
                    </div>
                    
                    <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-700">
                      <div>
                        <p className="text-xs text-slate-500 dark:text-slate-500">
                          {module.stats.label}
                        </p>
                        <p className="font-semibold text-slate-900 dark:text-slate-100 text-sm">
                          {module.stats.value}
                        </p>
                      </div>
                      <Edit3 className="w-4 h-4 text-slate-400 group-hover:text-primary-500 transition-colors" />
                    </div>
                  </div>
                </Card>
              </Link>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Quick Actions */}
      <Card className="p-6">
        <h3 className="font-bold text-slate-900 dark:text-slate-100 text-lg mb-4">
          Quick Actions
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Button variant="outline" icon={Eye} className="justify-start">
            Preview All Changes
          </Button>
          <Button variant="outline" icon={Settings} className="justify-start">
            Global Settings
          </Button>
          <Button variant="outline" icon={Download} className="justify-start">
            Export Content
          </Button>
          <Button variant="outline" icon={Sparkles} className="justify-start">
            Publish Website
          </Button>
        </div>
      </Card>
    </div>
  );
}