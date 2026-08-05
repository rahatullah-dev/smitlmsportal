import React, { useState } from 'react';
import { AlertTriangle, Shield } from 'lucide-react';
import Modal from '../../../common/ui/Modal';
import Button from '../../../common/ui/Button';
import { userManagementService } from '../../../../services/admin/userManagement.service';
import { useAuth } from '../../../../hooks/useAuth';

export default function AdminDeleteModal({ isOpen, onClose, admin, currentUserRole }) {
  const { userProfile } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const isSuperAdmin = currentUserRole === 'super_admin';
  const isSelf = admin.uid === userProfile?.uid;

  const handleDelete = async () => {
    // Security checks
    if (!isSuperAdmin) {
      setError('Only Super Admin can delete admin accounts');
      return;
    }

    if (isSelf) {
      setError('You cannot delete your own account');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await userManagementService.deleteAdmin(
        admin.uid,
        userProfile?.uid,
        userProfile?.role,
        admin
      );

      if (result.success) {
        onClose(true); // true = should refresh
      } else {
        setError(result.error || 'Failed to delete admin');
      }
    } catch (err) {
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => onClose(false)}
      title="Delete Admin"
      size="sm"
    >
      <div className="space-y-4">
        {/* Warning Icon */}
        <div className="flex justify-center">
          <div className="w-16 h-16 rounded-full bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center">
            <AlertTriangle className="w-8 h-8 text-rose-600 dark:text-rose-400" />
          </div>
        </div>

        {/* Message */}
        <div className="text-center">
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-2">
            Are you sure?
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
            You are about to delete the following admin:
          </p>
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            <div className="flex items-center justify-center gap-2 mb-2">
              {admin.role === 'super_admin' && (
                <Shield className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              )}
              <p className="font-semibold text-slate-900 dark:text-slate-100">
                {admin.fullName}
              </p>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400">{admin.email}</p>
            <p className="text-xs text-slate-500 dark:text-slate-500 font-mono mt-1">
              {admin.adminId}
            </p>
            <div className="mt-2">
              <span
                className={
                  admin.role === 'super_admin'
                    ? 'text-xs px-2 py-1 rounded bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 font-medium'
                    : 'text-xs px-2 py-1 rounded bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 font-medium'
                }
              >
                {admin.role === 'super_admin' ? 'Super Admin' : 'Admin'}
              </span>
            </div>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-4">
            This action will <strong>soft delete</strong> the admin. The admin's data will
            be preserved but marked as deleted. They will not be able to access the system.
          </p>

          {/* Security Warnings */}
          {!isSuperAdmin && (
            <div className="mt-4 p-3 rounded-lg bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
              <p className="text-sm text-amber-600 dark:text-amber-400">
                <strong>Security:</strong> Only Super Admin can delete admin accounts.
              </p>
            </div>
          )}

          {isSelf && (
            <div className="mt-4 p-3 rounded-lg bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-800">
              <p className="text-sm text-rose-600 dark:text-rose-400">
                <strong>Warning:</strong> You cannot delete your own account.
              </p>
            </div>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-800">
            <p className="text-sm text-rose-600 dark:text-rose-400">{error}</p>
          </div>
        )}

        {/* Actions */}
        <div className="flex justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-700">
          <Button
            type="button"
            variant="outline"
            onClick={() => onClose(false)}
            isDisabled={loading}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="danger"
            onClick={handleDelete}
            isLoading={loading}
            isDisabled={!isSuperAdmin || isSelf}
          >
            Delete Admin
          </Button>
        </div>
      </div>
    </Modal>
  );
}
