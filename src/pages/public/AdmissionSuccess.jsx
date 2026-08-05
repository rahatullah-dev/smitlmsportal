import React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CheckCircle, Home, FileText } from 'lucide-react';
import Button from '../../components/common/ui/Button';
import { ROUTES } from '../../constants/routes';

export default function AdmissionSuccess() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const applicationId = searchParams.get('id');

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 p-8 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 mb-6">
            <CheckCircle className="w-12 h-12" />
          </div>
          
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-slate-100 mb-3">
            Application Submitted!
          </h1>
          
          <p className="text-slate-600 dark:text-slate-400 mb-6">
            Your admission application has been successfully submitted. We will review your application and get back to you soon.
          </p>

          {applicationId && (
            <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4 mb-6">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Application ID</p>
              <p className="text-xl font-bold text-smit-600 dark:text-smit-400">{applicationId}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">Save this ID to check your application status</p>
            </div>
          )}

          <div className="space-y-3">
            <Button
              variant="primary"
              size="lg"
              className="w-full"
              icon={FileText}
              onClick={() => navigate(`${ROUTES.ADMISSION_STATUS.replace(':applicationId', applicationId)}`)}
            >
              Check Application Status
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="w-full"
              icon={Home}
              onClick={() => navigate(ROUTES.HOME)}
            >
              Back to Home
            </Button>
          </div>

          <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <p className="text-sm text-blue-800 dark:text-blue-300">
              <strong>What's Next?</strong><br />
              1. We'll review your application<br />
              2. You'll be notified via email<br />
              3. Check status using your Application ID
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
