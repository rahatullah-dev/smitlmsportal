import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, RefreshCw, FileText, Eye } from 'lucide-react';
import { admissionService } from '../../../services/admin/admission.service';
import PageHeader from '../../../components/common/ui/PageHeader';
import Button from '../../../components/common/ui/Button';
import StatisticsCard from '../../../components/admin/dashboard/StatisticsCard';
import Loader from '../../../components/common/ui/Loader';
import EmptyState from '../../../components/common/ui/EmptyState';
import { ROUTES } from '../../../constants/routes';

export default function AdmissionsList() {
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const loadApplications = async (showLoader = true) => {
    if (showLoader) setLoading(true);
    else setRefreshing(true);

    try {
      const filters = {};
      if (statusFilter !== 'all') filters.status = statusFilter;
      
      const { data, error } = await admissionService.getAllApplications(filters);
      if (!error && data) setApplications(data);
    } catch (error) {
      console.error('Failed to load applications:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const loadStats = async () => {
    try {
      const { data, error } = await admissionService.getAdmissionStats();
      if (!error && data) setStats(data);
    } catch (error) {
      console.error('Failed to load stats:', error);
    }
  };

  useEffect(() => {
    loadApplications();
    loadStats();
  }, [statusFilter]);

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      loadApplications(false);
      return;
    }
    setRefreshing(true);
    try {
      const { data, error } = await admissionService.searchApplications(searchTerm);
      if (!error) setApplications(data || []);
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setRefreshing(false);
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      pending: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300',
      under_review: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300',
      documents_required: 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300',
      approved: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300',
      rejected: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300',
      cancelled: 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300',
    };
    return badges[status] || badges.pending;
  };

  if (loading) return <Loader fullScreen text="Loading applications..." />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Admission Applications"
        subtitle="Review and manage student admission applications"
        breadcrumbs={['Portal', 'Admin', 'Admissions']}
      />

      {stats && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          <StatisticsCard title="Total" value={stats.total} icon={FileText} iconBgColor="bg-slate-100 dark:bg-slate-800" iconColor="text-slate-600" />
          <StatisticsCard title="Pending" value={stats.pending} icon={FileText} iconBgColor="bg-yellow-100 dark:bg-yellow-900/40" iconColor="text-yellow-600" />
          <StatisticsCard title="Under Review" value={stats.underReview} icon={FileText} iconBgColor="bg-blue-100 dark:bg-blue-900/40" iconColor="text-blue-600" />
          <StatisticsCard title="Approved" value={stats.approved} icon={FileText} iconBgColor="bg-emerald-100 dark:bg-emerald-900/40" iconColor="text-emerald-600" />
          <StatisticsCard title="Registered" value={stats.registered} icon={FileText} iconBgColor="bg-smit-100 dark:bg-smit-900/40" iconColor="text-smit-600" />
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search by name, email, or application ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-smit-500"
            />
          </div>
          <Button variant="outline" size="md" onClick={handleSearch}>Search</Button>
        </div>

        <div className="flex gap-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-smit-500"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="under_review">Under Review</option>
            <option value="documents_required">Documents Required</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
          <Button variant="ghost" size="md" icon={RefreshCw} onClick={() => loadApplications(false)} isLoading={refreshing}>
            Refresh
          </Button>
        </div>
      </div>

      {applications.length === 0 && !refreshing ? (
        <EmptyState icon={FileText} title="No applications found" description="No admission applications to display" />
      ) : (
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-700">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Application ID</th>
                  <th className="px-4 py-3 text-left text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Applicant</th>
                  <th className="px-4 py-3 text-left text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Course</th>
                  <th className="px-4 py-3 text-left text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Submitted</th>
                  <th className="px-4 py-3 text-left text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 text-right text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {applications.map((app) => (
                  <tr key={app.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                    <td className="px-4 py-3 text-sm font-medium text-slate-900 dark:text-slate-100">{app.applicationId}</td>
                    <td className="px-4 py-3">
                      <div className="text-sm font-medium text-slate-900 dark:text-slate-100">{app.fullName}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">{app.email}</div>
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-700 dark:text-slate-300">{app.selectedCourse}</td>
                    <td className="px-4 py-3 text-sm text-slate-700 dark:text-slate-300">{new Date(app.submittedAt).toLocaleDateString()}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${getStatusBadge(app.status)}`}>
                        {app.status.replace('_', ' ').toUpperCase()}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        icon={Eye}
                        onClick={() => navigate(`${ROUTES.ADMIN_ADMISSION_DETAILS.replace(':applicationId', app.id)}`)}
                      >
                        View
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
