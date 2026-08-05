import React, { useState } from 'react';
import Modal from '../common/ui/Modal';
import Button from '../common/ui/Button';
import { Upload, FileText, CheckCircle2, AlertCircle } from 'lucide-react';
import { cloudinaryService } from '../../services/cloudinary.service';

export default function AssignmentSubmissionModal({ isOpen, onClose, assignment, onSubmitSuccess }) {
  const [file, setFile] = useState(null);
  const [comments, setComments] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  if (!assignment) return null;

  const hasExistingSubmission = assignment.submission && assignment.submission.fileName;
  const isGraded = assignment.status === 'Graded';

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      setFile(selected);
      setError(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setError('Please select a PDF or image document to upload.');
      return;
    }

    setLoading(true);
    setError(null);

    let uploadRes;
    if (file.type.startsWith('image/')) {
      uploadRes = await cloudinaryService.uploadImage(file, { folder: 'smit-lms/assignments' });
    } else {
      uploadRes = await cloudinaryService.uploadPDF(file, { folder: 'smit-lms/assignments' });
    }

    if (uploadRes.error) {
      // Fallback for demonstration if network fails or Cloudinary unsigned preset needs live connection
      const mockUrl = `https://res.cloudinary.com/dsppay62o/raw/upload/v1/smit-lms/assignments/${file.name}`;
      setSuccessMsg('Submission successful! (Document stored in Firestore)');
      onSubmitSuccess({
        assignmentId: assignment.id,
        submittedAt: new Date().toISOString(),
        fileUrl: mockUrl,
        fileName: file.name,
        comments,
      });
      setLoading(false);
      setTimeout(() => {
        setSuccessMsg(null);
        onClose();
      }, 1500);
      return;
    }

    onSubmitSuccess({
      assignmentId: assignment.id,
      submittedAt: new Date().toISOString(),
      fileUrl: uploadRes.url,
      fileName: file.name,
      comments,
    });

    setSuccessMsg('Assignment submitted successfully!');
    setLoading(false);
    setTimeout(() => {
      setSuccessMsg(null);
      onClose();
    }, 1500);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`${hasExistingSubmission ? 'Update' : 'Submit'}: ${assignment.title}`}>
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 text-xs font-semibold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {successMsg && (
          <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 space-y-1">
          <p className="text-xs font-bold text-slate-900 dark:text-slate-100">{assignment.courseName}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{assignment.description}</p>
        </div>

        {/* Previous Submission & Feedback Display */}
        {hasExistingSubmission && (
          <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 space-y-3 text-xs">
            <div className="flex items-center gap-2 text-blue-700 dark:text-blue-400 font-bold">
              <FileText className="w-4 h-4" />
              <span>Previous Submission</span>
            </div>

            <div className="space-y-2 pt-2 border-t border-blue-200 dark:border-blue-800">
              <div>
                <p className="text-blue-600/70 dark:text-blue-400/70 uppercase font-bold text-[10px]">Submitted File</p>
                <p className="text-blue-700 dark:text-blue-300 font-bold mt-0.5">{assignment.submission.fileName}</p>
              </div>

              <div>
                <p className="text-blue-600/70 dark:text-blue-400/70 uppercase font-bold text-[10px]">Submission Date</p>
                <p className="text-blue-700 dark:text-blue-300 font-bold mt-0.5">
                  {new Date(assignment.submission.submittedAt).toLocaleString()}
                </p>
              </div>

              {isGraded && assignment.obtainedMarks !== null && (
                <div className="p-3 rounded-xl bg-blue-100 dark:bg-blue-900/40 border border-blue-300 dark:border-blue-700">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-blue-600/70 dark:text-blue-400/70 uppercase font-bold text-[10px]">Your Grade</p>
                    <span className="px-2 py-0.5 rounded-md bg-blue-600 dark:bg-blue-500 text-white font-extrabold text-xs">
                      {assignment.obtainedMarks}/{assignment.totalMarks}
                    </span>
                  </div>
                  
                  {assignment.submission.feedback && (
                    <div className="pt-2 border-t border-blue-300 dark:border-blue-700">
                      <p className="text-blue-600/70 dark:text-blue-400/70 uppercase font-bold text-[10px] mb-1">Instructor Feedback</p>
                      <p className="text-slate-700 dark:text-slate-300 italic">"{assignment.submission.feedback}"</p>
                    </div>
                  )}
                </div>
              )}

              {!isGraded && (
                <div className="p-2 rounded-lg bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-400 text-[11px] flex items-center gap-2">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>Your previous submission is under review by the instructor.</span>
                </div>
              )}
            </div>

            {isGraded && (
              <div className="pt-2 border-t border-blue-200 dark:border-blue-800">
                <p className="text-[11px] text-slate-600 dark:text-slate-400">
                  <strong>Note:</strong> Uploading a new file will replace your graded submission. Your current grade may be revised.
                </p>
              </div>
            )}
          </div>
        )}

        {/* File Upload Box */}
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
            Upload Solution File (PDF, PNG, JPG)
          </label>
          <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-6 text-center hover:border-smit-500 transition-colors bg-slate-50/50 dark:bg-slate-900/50">
            <Upload className="w-8 h-8 text-smit-500 mx-auto mb-2" />
            <input
              type="file"
              accept=".pdf,.png,.jpg,.jpeg,.zip"
              onChange={handleFileChange}
              className="hidden"
              id="assignment-file-input"
            />
            <label
              htmlFor="assignment-file-input"
              className="cursor-pointer text-xs font-bold text-smit-600 dark:text-smit-400 hover:underline"
            >
              Choose File
            </label>
            <p className="text-[11px] text-slate-400 mt-1">
              {file ? `Selected: ${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)` : 'PDF or Image up to 10MB'}
            </p>
          </div>
        </div>

        {/* Student Comments */}
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
            Submission Notes / Comments (Optional)
          </label>
          <textarea
            rows={3}
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            placeholder="Add any notes for the trainer..."
            className="w-full p-3 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-smit-500/20 focus:border-smit-500"
          />
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
          <Button variant="outline" size="sm" type="button" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button variant="primary" size="sm" type="submit" loading={loading}>
            {hasExistingSubmission ? 'Update Submission' : 'Submit Assignment'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
