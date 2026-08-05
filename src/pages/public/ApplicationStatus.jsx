import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Clock, CheckCircle, XCircle, AlertCircle, FileText, Search } from 'lucide-react';
import { admissionService } from '../../services/admin/admission.service';
import Loader from '../../components/common/ui/Loader';
import Button from '../../components/common/ui/Button';

export default function ApplicationStatus() {
  const { applicationId: paramId } = useParams();
  const [applicationId, setApplicationId] = useState(paramId || '');
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchStatus = async (id) => {
    if (!id) return;
    setLoading(true);
    setError(null);
    try {
      const result = await admissionService.getApplicationByApplicationId(id);
      if (result.data) {
        setApplication(result.data);
      } else {
        setError('Application not found');
      }
    } catch (err) {
      setError('Failed to load application');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (paramId) {
      fetchStatus(paramId);
    }
  }, [paramId]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchStatus(applicationId);
  };

  const getStatusIcon = (status) => {
    const icons = {
      pending: Clock,
      under_review: Clock,
      documents_required: AlertCircle,
      approved: CheckCircle,
      rejected: XCircle,
      cancelled: XCircle,
    };
    return icons[status] || Clock;
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: 'text-yellow-600 dark:text-yellow-400 bg-yellow-100 dark:bg-yellow-900/30',
      under_review: 'text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/30',
      documents_required: 'text-orange-600 dark:text-orange-400 bg-orange-100 dark:bg-orange-900/30',
      approved: 'text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/30',
      rejected: 'text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/30',
      cancelled: 'text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-700',
    };
    return colors[status] || colors.pending;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-smit-500 text-white mb-4">
            <FileText className="w-8 h-8" />
          </div>
          <h1 className="text-4xl font-extrabold text-slate-900 dark:text-slate-100 mb-2">
            Application Status
          </h1>
          <p className="text-slate-600 dark:text-slate-400">Track your admission application</p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 p-8">
          <form onSubmit={handleSearch} className="mb-8">
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Enter Application ID
            </label>
            <div className="flex gap-3">
              <input
                type="text"
                value={applicationId}
                onChange={(e) => setApplicationId(e.target.value)}
                placeholder="APP-2024-0001"
                className="flex-1 px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-smit-500"
              />
              <Button type="submit" variant="primary" icon={Search} isLoading={loading}>
                Check Status
              </Button>
            </div>
          </form>

          {loading && <Loader text="Loading application..." />}

          {error && !loading && (
            <div className="text-center py-12">
              <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
              <p className="text-lg font-semibold text-slate-900 dark:text-slate-100">{error}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                Please check your Application ID and try again
              </p>
            </div>
          )}

          {application && !loading && (
            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Application ID</p>
                  <p className="text-xl font-bold text-slate-900 dark:text-slate-100">{application.applicationId}</p>
                </div>
                <div className={`px-4 py-2 rounded-full ${getStatusColor(application.status)} font-semibold text-sm flex items-center gap-2`}>
                  {React.createElement(getStatusIcon(application.status), { className: 'w-4 h-4' })}
                  {application.status.replace('_', ' ').toUpperCase()}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Full Name</p>
                  <p className="font-semibold text-slate-900 dark:text-slate-100">{application.fullName}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Email</p>
                  <p className="font-semibold text-slate-900 dark:text-slate-100">{application.email}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Course</p>
                  <p className="font-semibold text-slate-900 dark:text-slate-100">{application.selectedCourse}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Submitted</p>
                  <p className="font-semibold text-slate-900 dark:text-slate-100">
                    {new Date(application.submittedAt).toLocaleDateString()}
                  </p>
                </div>
              </div>

              {application.status === 'approved' && application.isRegistered && (
                <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg border border-emerald-200 dark:border-emerald-800">
                  <p className="text-emerald-800 dark:text-emerald-200 font-semibold mb-2">
                    🎉 Congratulations! You have been registered as a student.
                  </p>
                  <p className="text-sm text-emerald-700 dark:text-emerald-300">
                    Student ID: <strong>{application.studentId}</strong>
                  </p>
                  <p className="text-sm text-emerald-700 dark:text-emerald-300 mt-1">
                    You will receive login credentials via email soon.
                  </p>
                </div>
              )}

              {application.status === 'rejected' && application.rejectionReason && (
                <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
                  <p className="text-red-800 dark:text-red-200 font-semibold mb-2">Application Rejected</p>
                  <p className="text-sm text-red-700 dark:text-red-300">{application.rejectionReason}</p>
                </div>
              )}

              {application.status === 'documents_required' && (
                <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg border border-orange-200 dark:border-orange-800">
                  <p className="text-orange-800 dark:text-orange-200 font-semibold">
                    Additional documents required. Please contact admin.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
