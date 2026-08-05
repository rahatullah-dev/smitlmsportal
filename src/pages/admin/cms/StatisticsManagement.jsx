import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  Save,
  Eye,
  RefreshCw,
  TrendingUp,
  Users,
  GraduationCap,
  Building2,
  BookOpen,
  Star,
  Award
} from 'lucide-react';

import Container from '../../../components/common/ui/Container';
import Button from '../../../components/common/ui/Button';
import Card from '../../../components/common/ui/Card';
import Loader from '../../../components/common/ui/Loader';
import { FormInput } from '../../../components/common/forms';
import { cmsService } from '../../../services/admin/cms.service';
import { useAuth } from '../../../hooks/useAuth';

const statisticsConfig = [
  {
    key: 'studentsCount',
    label: 'Students Trained',
    icon: GraduationCap,
    color: 'text-secondary-500',
    bgColor: 'bg-secondary-100 dark:bg-secondary-900/30',
    suffix: '+',
    description: 'Total number of students trained across all programs'
  },
  {
    key: 'trainersCount', 
    label: 'Expert Trainers',
    icon: Users,
    color: 'text-accent-500',
    bgColor: 'bg-accent-100 dark:bg-accent-900/30',
    suffix: '+',
    description: 'Professional instructors and industry experts'
  },
  {
    key: 'campusesCount',
    label: 'Campuses',
    icon: Building2,
    color: 'text-green-500',
    bgColor: 'bg-green-100 dark:bg-green-900/30',
    suffix: '+',
    description: 'Physical training locations across Pakistan'
  },
  {
    key: 'coursesCount',
    label: 'Tech Courses', 
    icon: BookOpen,
    color: 'text-blue-500',
    bgColor: 'bg-blue-100 dark:bg-blue-900/30',
    suffix: '+',
    description: 'Different technology tracks and specializations'
  },
  {
    key: 'graduatesCount',
    label: 'Graduates',
    icon: Award,
    color: 'text-purple-500',
    bgColor: 'bg-purple-100 dark:bg-purple-900/30',
    suffix: '+',
    description: 'Successfully completed program graduates'
  },
  {
    key: 'placementRate',
    label: 'Placement Rate',
    icon: TrendingUp,
    color: 'text-pink-500',
    bgColor: 'bg-pink-100 dark:bg-pink-900/30',
    suffix: '%',
    description: 'Percentage of graduates placed in jobs/freelancing'
  }
];

export default function StatisticsManagement() {
  const { user } = useAuth();
  const [statsData, setStatsData] = useState({
    studentsCount: 100000,
    coursesCount: 30,
    trainersCount: 200,
    graduatesCount: 95000,
    campusesCount: 18,
    placementRate: 95,
    isPublished: true
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);

  useEffect(() => {
    loadStatisticsData();
  }, []);

  const loadStatisticsData = async () => {
    try {
      setLoading(true);
      const result = await cmsService.getStatistics();
      if (result.data) {
        setStatsData(result.data);
      }
    } catch (error) {
      console.error('Error loading statistics data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      const result = await cmsService.updateStatistics(statsData, user.uid);
      if (result.success) {
        console.log('Statistics updated successfully');
      }
    } catch (error) {
      console.error('Error saving statistics:', error);
    } finally {
      setSaving(false);
    }
  };
  const handleStatChange = (key, value) => {
    // Convert to number and validate
    const numValue = parseInt(value) || 0;
    setStatsData(prev => ({ ...prev, [key]: numValue }));
  };

  if (loading) {
    return <Loader fullScreen text="Loading statistics data..." />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <BarChart3 className="w-7 h-7 text-primary-600" />
            Statistics Management
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Manage animated counters for students, courses, and success metrics
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            icon={RefreshCw}
            onClick={loadStatisticsData}
            className="shrink-0"
          >
            Refresh
          </Button>
          <Button
            variant="outline"
            icon={Eye}
            onClick={() => setPreviewMode(!previewMode)}
            className="shrink-0"
          >
            {previewMode ? 'Edit Mode' : 'Preview'}
          </Button>
          <Button
            icon={Save}
            onClick={handleSave}
            loading={saving}
            disabled={saving}
            className="shrink-0"
          >
            Save Changes
          </Button>
        </div>
      </div>

      {previewMode ? (
        /* Preview Mode */
        <Card className="p-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">
              Our Impact in Numbers
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              Real-time statistics showing our educational impact across Pakistan
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {statisticsConfig.map((stat, i) => {
              const Icon = stat.icon;
              const value = statsData[stat.key];
              
              return (
                <motion.div
                  key={stat.key}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="flex flex-col items-center text-center p-4 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group"
                >
                  <div className={`w-12 h-12 rounded-2xl ${stat.bgColor} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform ${stat.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <p className={`text-2xl font-black ${stat.color}`}>
                    {value?.toLocaleString()}{stat.suffix}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">
                    {stat.label}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </Card>
      ) : (
        /* Edit Mode */
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {statisticsConfig.map((stat) => {
            const Icon = stat.icon;
            const value = statsData[stat.key];
            
            return (
              <Card key={stat.key} className="p-6">
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-xl ${stat.bgColor} flex items-center justify-center ${stat.color} shrink-0`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  
                  <div className="flex-1 space-y-3">
                    <div>
                      <h3 className="font-bold text-slate-900 dark:text-slate-100 text-lg">
                        {stat.label}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        {stat.description}
                      </p>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <FormInput
                        type="number"
                        value={value}
                        onChange={(val) => handleStatChange(stat.key, val)}
                        className="flex-1"
                        min="0"
                        step="1"
                      />
                      <span className="text-sm font-medium text-slate-500 w-8">
                        {stat.suffix}
                      </span>
                    </div>
                    
                    <div className="text-right">
                      <span className={`text-xl font-black ${stat.color}`}>
                        {value?.toLocaleString()}{stat.suffix}
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Settings Card */}
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-slate-900 dark:text-slate-100 text-lg mb-1">
              Display Settings
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Control how statistics are displayed on the website
            </p>
          </div>
          
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={statsData.isPublished}
              onChange={(e) => setStatsData(prev => ({ ...prev, isPublished: e.target.checked }))}
              className="w-4 h-4 text-primary-600 border-slate-300 rounded focus:ring-primary-500"
            />
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Show on website
            </span>
          </label>
        </div>
      </Card>

      {/* Tips Card */}
      <Card className="p-6 bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
        <h3 className="font-bold text-blue-900 dark:text-blue-100 text-lg mb-3 flex items-center gap-2">
          <TrendingUp className="w-5 h-5" />
          Statistics Tips
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-blue-800 dark:text-blue-200">
          <div>
            <h4 className="font-semibold mb-1">Update Frequency</h4>
            <p>Update statistics monthly or quarterly to maintain accuracy and credibility.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-1">Round Numbers</h4>
            <p>Use round numbers (100K+ instead of 99,847) for better visual impact.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-1">Data Sources</h4>
            <p>Ensure all statistics are backed by verifiable data from your systems.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-1">Animation</h4>
            <p>Statistics automatically animate from 0 to the target value on page load.</p>
          </div>
        </div>
      </Card>
    </div>
  );
}