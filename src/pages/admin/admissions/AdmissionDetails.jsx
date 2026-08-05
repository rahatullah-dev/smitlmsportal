import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, XCircle, FileText, Image, User, Mail, Phone, MapPin, Calendar } from 'lucide-react';
import { admissionService } from '../../../services/admin/admission.service';
import { useAuth } from '../../../hooks/useAuth';
import PageHeader from '../../../components/common/ui/PageHeader';
import Button from '../../../components/common/ui/Button';
import Loader from '../../../components/common/ui/Loader';
import Modal from '../../../components/common/ui/Modal';
import { ROUTES } from '../../../constants/routes';
import toast from 'react-hot-toast';

export default function AdmissionDetails() {
  const { applicationId } = useParams();
  const navigate = useNavigate();
  const { userProfile } = useAuth();
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [showApproveModal, setShowApproveModal] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [showNoteModal, setShowNoteModal] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');
  const [note, setNote] = useState('');

  const loadApplication = async () => {
    setLoading(true);
    try {
      const { data, error } = await admissionService.getApplicationById(applicationId);
      if (!error && data) {
        setApplication(data);
      } else {
        toast.error('Application not found');
        navigate(ROUTES.ADMIN_ADMISSIONS);
      }
    } catch (error) {
      toast.error('Failed to load application');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadApplication();
  }, [applicationId]);

  const handleApprove = async () => {
    setActionLoading(true);
    try {
      const result = await admissionService.approveApplication(applicationId, userProfile?.uid, note || null);
      if (result.success) {
        toast.success('Application approved successfully');
        
        // Auto-register student
        const registerResult = await admissionService.registerStudentFromApplication(applicationId, userProfile?.uid);
        if (registerResult.success) {
          toast.success(`Student registered! ID: ${registerResult.data.studentId}`);
        }
        
        setShowApproveModal(false);
        loadApplication();
      } else {
        toast.error(result.error);
      }
    } catch (error) {
      toast.error('Failed to approve application');
    } finally {
      setActionLoading(false);
    }
  };

  const handleReject = async () => {
    if (!rejectionReason.trim()) {
      toast.error('Please provide a rejection reason');
      return;
    }

    setActionLoading(true);
    try {
      const result = await admissionService.rejectApplication(applicationId, userProfile?.uid, rejectionReason, note || null);
      if (result.success) {
        toast.success('Application rejected');
        setShowRejectModal(false);
        loadApplication();
      } else {
        toast.error(result.error);
      }
    } catch (error) {
      toast.error('Failed to reject application');
    } finally {
      setActionLoading(false);
    }
  };

  const handleAddNote = async () => {
    if (!note.trim()) {
      toast.error('Please enter a note');
      return;
    }

    setActionLoading(true);
    try {
      const result = await admissionService.addInternalNote(applicationId, note, userProfile?.uid);
      if (result.success) {
        toast.success('Note added');
        setShowNoteModal(false);
        setNote('');
        loadApplication();
      } else {
        toast.error(result.error);
      }
    } catch (error) {
      toast.error('Failed to add note');
    } finally {
      setActionLoading(false);
    }
  };

  const handleStatusChange = async (status) => {
    setActionLoading(true);
    try {
      const result = await admissionService.updateApplicationStatus(applicationId, status, userProfile?.uid);
      if (result.success) {
        toast.success('Status updated');
        loadApplication();
      } else {
        toast.error(result.error);
      }
    } catch (error) {
      toast.error('Failed to update status');
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) return <Loader fullScreen text="Loading application..." />;
  if (!application) return null;

  const InfoRow = ({ label, value, icon: Icon }) => (
    <div className="flex items-start gap-3 py-3 border-b border-slate-100 dark:border-slate-700 last:border-0">
      {Icon && <Icon className="w-5 h-5 text-slate-400 mt-0.5" />}
      <div className="flex-1">
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
        <p className="text-base font-semibold text-slate-900 dark:text-slate-100 mt-1">{value || 'N/A'}</p>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Application Details"
        subtitle={`Review application ${application.applicationId}`}
        breadcrumbs={['Portal', 'Admin', 'Admissions', application.applicationId]}
      >
        <Button variant="ghost" size="md" icon={ArrowLeft} onClick={() => navigate(ROUTES.ADMIN_ADMISSIONS)}>
          Back
        </Button>
      </PageHeader>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-4">Personal Information</h2>
            <div className="space-y-2">
              <InfoRow label="Full Name" value={application.fullName} icon={User} />
              <InfoRow label="Father Name" value={application.fatherName} icon={User} />
              <InfoRow label="CNIC / B-Form" value={application.cnic} />
              <InfoRow label="Gender" value={application.gender} />
              <InfoRow label="Date of Birth" value={new Date(application.dateOfBirth).toLocaleDateString()} icon={Calendar} />
              <InfoRow label="Email" value={application.email} icon={Mail} />
              <InfoRow label="Phone" value={application.phone} icon={Phone} />
              <InfoRow label="Guardian Phone" value={application.guardianPhone} icon={Phone} />
              <InfoRow label="Address" value={application.address} icon={MapPin} />
              <InfoRow label="City" value={application.city} icon={MapPin} />
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-4">Education & Course</h2>
            <div className="space-y-2">
              <InfoRow label="Education" value={application.education} />
              <InfoRow label="Previous Institute" value={application.previousInstitute} />
              <InfoRow label="Selected Course" value={application.selectedCourse} />
              <InfoRow label="Preferred Batch" value={application.preferredBatch} />
              <InfoRow label="Emergency Contact" value={application.emergencyContact} />
              <InfoRow label="Medical Notes" value={application.medicalNotes} />
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-4 flex items-center gap-2">
              <Image className="w-5 h-5" />
              Documents
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {application.photoURL && (
                <a href={application.photoURL} target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Photo</p>
                  <img src={application.photoURL} alt="Photo" className="w-full h-32 object-cover rounded" />
                </a>
              )}
              {application.cnicURL && (
                <a href={application.cnicURL} target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors text-center">
                  <FileText className="w-8 h-8 mx-auto text-slate-400 mb-2" />
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300">CNIC</p>
                </a>
              )}
              {application.bFormURL && (
                <a href={application.bFormURL} target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors text-center">
                  <FileText className="w-8 h-8 mx-auto text-slate-400 mb-2" />
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300">B-Form</p>
                </a>
              )}
              {application.resultCardURL && (
                <a href={application.resultCardURL} target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors text-center">
                  <FileText className="w-8 h-8 mx-auto text-slate-400 mb-2" />
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Result Card</p>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
            <h3 className="font-bold text-slate-900 dark:text-slate-100 mb-4">Actions</h3>
            <div className="space-y-3">
              {application.status === 'pending' && (
                <>
                  <Button variant="outline" size="md" className="w-full" onClick={() => handleStatusChange('under_review')}>
                    Mark Under Review
                  </Button>
                  <Button variant="primary" size="md" className="w-full" icon={CheckCircle} onClick={() => setShowApproveModal(true)}>
                    Approve
                  </Button>
                  <Button variant="outline" size="md" className="w-full text-red-600 border-red-300 hover:bg-red-50" icon={XCircle} onClick={() => setShowRejectModal(true)}>
                    Reject
                  </Button>
                </>
              )}
              {application.status === 'under_review' && (
                <>
                  <Button variant="primary" size="md" className="w-full" icon={CheckCircle} onClick={() => setShowApproveModal(true)}>
                    Approve
                  </Button>
                  <Button variant="outline" size="md" className="w-full" onClick={() => handleStatusChange('documents_required')}>
                    Request Documents
                  </Button>
                  <Button variant="outline" size="md" className="w-full text-red-600 border-red-300 hover:bg-red-50" icon={XCircle} onClick={() => setShowRejectModal(true)}>
                    Reject
                  </Button>
                </>
              )}
              <Button variant="ghost" size="md" className="w-full" onClick={() => setShowNoteModal(true)}>
                Add Note
              </Button>
            </div>
          </div>

          {application.isRegistered && (
            <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-200 dark:border-emerald-800 p-6">
              <h3 className="font-bold text-emerald-900 dark:text-emerald-100 mb-2">Student Registered</h3>
              <p className="text-sm text-emerald-700 dark:text-emerald-300 mb-3">
                Student ID: <strong>{application.studentId}</strong>
              </p>
              <Button variant="primary" size="sm" className="w-full" onClick={() => navigate(`${ROUTES.ADMIN_STUDENTS}`)}>
                View Student Profile
              </Button>
            </div>
          )}

          {application.internalNotes && application.internalNotes.length > 0 && (
            <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 mb-4">Internal Notes</h3>
              <div className="space-y-3">
                {application.internalNotes.map((note, idx) => (
                  <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                    <p className="text-sm text-slate-700 dark:text-slate-300">{note.note}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                      {new Date(note.addedAt).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Approve Modal */}
      <Modal isOpen={showApproveModal} onClose={() => setShowApproveModal(false)} title="Approve Application">
        <div className="space-y-4">
          <p className="text-slate-600 dark:text-slate-400">
            Are you sure you want to approve this application? The applicant will be automatically registered as a student.
          </p>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Add approval note (optional)"
            className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-smit-500"
            rows="3"
          />
          <div className="flex gap-3">
            <Button variant="primary" size="md" onClick={handleApprove} isLoading={actionLoading} className="flex-1">
              Approve & Register
            </Button>
            <Button variant="ghost" size="md" onClick={() => setShowApproveModal(false)}>
              Cancel
            </Button>
          </div>
        </div>
      </Modal>

      {/* Reject Modal */}
      <Modal isOpen={showRejectModal} onClose={() => setShowRejectModal(false)} title="Reject Application">
        <div className="space-y-4">
          <p className="text-slate-600 dark:text-slate-400">
            Please provide a reason for rejection.
          </p>
          <textarea
            value={rejectionReason}
            onChange={(e) => setRejectionReason(e.target.value)}
            placeholder="Rejection reason (required)"
            className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-smit-500"
            rows="3"
          />
          <div className="flex gap-3">
            <Button variant="primary" size="md" onClick={handleReject} isLoading={actionLoading} className="flex-1 bg-red-600 hover:bg-red-700">
              Reject Application
            </Button>
            <Button variant="ghost" size="md" onClick={() => setShowRejectModal(false)}>
              Cancel
            </Button>
          </div>
        </div>
      </Modal>

      {/* Add Note Modal */}
      <Modal isOpen={showNoteModal} onClose={() => setShowNoteModal(false)} title="Add Internal Note">
        <div className="space-y-4">
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Enter note..."
            className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-smit-500"
            rows="4"
          />
          <div className="flex gap-3">
            <Button variant="primary" size="md" onClick={handleAddNote} isLoading={actionLoading} className="flex-1">
              Add Note
            </Button>
            <Button variant="ghost" size="md" onClick={() => setShowNoteModal(false)}>
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
