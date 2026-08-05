import React, { useState, useEffect } from 'react';
import { Award, Download, Eye, CheckCircle2 } from 'lucide-react';
import CertificateCard from '../../components/student/common/CertificateCard';
import SkeletonLoader from '../../components/student/common/SkeletonLoader';
import EmptyState from '../../components/common/ui/EmptyState';
import Modal from '../../components/common/ui/Modal';
import Button from '../../components/common/ui/Button';
import { studentService } from '../../services/student.service';
import { useAuth } from '../../hooks/useAuth';

export default function StudentCertificates() {
  const { userProfile } = useAuth();
  const [certs, setCerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [previewCert, setPreviewCert] = useState(null);

  useEffect(() => {
    async function loadCerts() {
      setLoading(true);
      const res = await studentService.getCertificates(userProfile?.uid);
      setCerts(res.data || []);
      setLoading(false);
    }
    loadCerts();
  }, [userProfile?.uid]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
          My Verified Certificates
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          View earned certificates of completion, digital badges, and verification IDs.
        </p>
      </div>

      {loading ? (
        <SkeletonLoader count={2} />
      ) : certs.length === 0 ? (
        <EmptyState
          icon={Award}
          title="No certificates earned yet"
          description="Complete course requirements and modules to unlock your official SMIT certificate."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certs.map((c) => (
            <CertificateCard
              key={c.id}
              cert={c}
              onPreview={(cert) => setPreviewCert(cert)}
            />
          ))}
        </div>
      )}

      {/* Certificate Preview Modal */}
      {previewCert && (
        <Modal isOpen={!!previewCert} onClose={() => setPreviewCert(null)} title="Certificate Preview">
          <div className="space-y-6 text-center">
            <div className="p-8 rounded-3xl border-4 border-dashed border-amber-300 bg-amber-50/50 dark:bg-slate-900 space-y-4 shadow-inner">
              <Award className="w-16 h-16 text-amber-500 mx-auto" />
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
                SAYLANI MASS IT TRAINING PROGRAM
              </h2>
              <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Certificate of Excellence</p>
              <p className="text-sm text-slate-700 dark:text-slate-300">This is to certify that</p>
              <h3 className="text-2xl font-black text-smit-600 dark:text-smit-400 underline decoration-amber-400">
                {userProfile?.fullName || 'Muhammad Ali'}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                has successfully completed the course <br />
                <strong className="text-slate-900 dark:text-slate-100">{previewCert.courseName}</strong>
              </p>
              <div className="pt-4 border-t border-amber-200 dark:border-slate-800 flex justify-between text-[10px] font-mono text-slate-400">
                <span>Issue Date: {previewCert.issueDate}</span>
                <span>ID: {previewCert.verificationId}</span>
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <Button variant="outline" size="sm" onClick={() => setPreviewCert(null)}>
                Close
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => alert(`Downloading Certificate ${previewCert.verificationId}`)}
              >
                <Download className="w-4 h-4 mr-1" />
                Download High-Res PDF
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
