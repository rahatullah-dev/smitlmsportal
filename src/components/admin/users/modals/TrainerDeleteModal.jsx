import React, { useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import Modal from '../../../common/ui/Modal';
import Button from '../../../common/ui/Button';
import { userManagementService } from '../../../../services/admin/userManagement.service';
import { useAuth } from '../../../../hooks/useAuth';

export default function TrainerDeleteModal({ isOpen, onClose, trainer }) {
  const { userProfile } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleDelete = async () => {
    setLoading(true);
    setError('');

    try {
      const result = await userManagementService.deleteTrainer(trainer.uid, userProfile?.uid);

      if (result.success) {
        onClose(true); // true = should refresh
      } else {
        setError(result.error || 'Failed to delete trainer');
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
      title="Delete Trainer"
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
            You are about to delete the following trainer:
          </p>
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            <p className="font-semibold text-slate-900 dark:text-slate-100">
              {trainer.fullName}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400">{trainer.email}</p>
            <p className="text-xs text-slate-500 dark:text-slate-500 font-mono mt-1">
              {trainer.trainerId}
            </p>
            {trainer.department && (
              <p className="text-xs text-slate-500 dark:text-slate-500 mt-1">
                Department: {trainer.department}
              </p>
            )}
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-4">
            This action will <strong>soft delete</strong> the trainer. The trainer's data will
            be preserved but marked as deleted. They will not be able to access the system.
          </p>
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
          >
            Delete Trainer
          </Button>
        </div>
      </div>
    </Modal>
  );
}
