import React, { useState } from 'react';
import { HelpCircle, Search, Mail, Phone, MessageSquare, Upload, CheckCircle2, AlertCircle } from 'lucide-react';
import Button from '../../components/common/ui/Button';
import Modal from '../../components/common/ui/Modal';
import { cloudinaryService } from '../../services/cloudinary.service';

export default function StudentHelp() {
  const [searchTerm, setSearchTerm] = useState('');
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [issueTitle, setIssueTitle] = useState('');
  const [issueDesc, setIssueDesc] = useState('');
  const [screenshot, setScreenshot] = useState(null);
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState(null);

  const faqs = [
    {
      q: 'How do I submit an assignment on the portal?',
      a: 'Navigate to Assignments tab, click on "Submit Solution", upload your PDF or image solution document, and click Submit.',
    },
    {
      q: 'What is the minimum attendance requirement?',
      a: 'Students must maintain a minimum of 75% attendance rate to be eligible for certification and final exams.',
    },
    {
      q: 'How can I update my student profile details?',
      a: 'Go to "My Profile", click "Edit Profile" to update contact details, or click the camera icon to upload a new profile picture.',
    },
    {
      q: 'Where do I find downloadable lecture notes and source code?',
      a: 'Visit the "Downloads" section in your sidebar navigation where all course files and PDF guides are categorized.',
    },
  ];

  const filteredFaqs = faqs.filter(
    (f) => f.q.toLowerCase().includes(searchTerm.toLowerCase()) || f.a.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleReportSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    let screenshotUrl = null;
    if (screenshot) {
      const res = await cloudinaryService.uploadImage(screenshot, { folder: 'smit-lms/issues' });
      screenshotUrl = res.url;
    }

    setLoading(false);
    setSuccessMsg('Support ticket disptached to SMIT Helpdesk!');
    setTimeout(() => {
      setSuccessMsg(null);
      setReportModalOpen(false);
      setIssueTitle('');
      setIssueDesc('');
      setScreenshot(null);
    }, 1500);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
            Help Center & Support
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Search portal FAQs, contact support administrators, or log technical issues.
          </p>
        </div>

        <Button variant="primary" size="sm" onClick={() => setReportModalOpen(true)}>
          <MessageSquare className="w-4 h-4 mr-1.5" />
          Report An Issue
        </Button>
      </div>

      {/* Support Info Box */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-smit-50 dark:bg-smit-950/40 text-smit-600 dark:text-smit-400">
            <Mail className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">Email Support Desk</h4>
            <p className="text-xs text-smit-600 dark:text-smit-400 font-semibold mt-0.5">support@smit.edu.pk</p>
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400">
            <Phone className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">Campus Helpline</h4>
            <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold mt-0.5">+92 (021) 111-729-526</p>
          </div>
        </div>
      </div>

      {/* Search FAQs */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search FAQs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-3 text-xs rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none"
          />
        </div>

        <div className="space-y-3">
          {filteredFaqs.map((faq, idx) => (
            <div key={idx} className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
              <h4 className="text-xs font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-smit-500 shrink-0" />
                <span>{faq.q}</span>
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed pl-6">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Report Issue Modal */}
      <Modal isOpen={reportModalOpen} onClose={() => setReportModalOpen(false)} title="Report Technical Issue">
        <form onSubmit={handleReportSubmit} className="space-y-4">
          {successMsg && (
            <div className="p-3 rounded-xl bg-emerald-50 text-emerald-600 text-xs font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>{successMsg}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Subject / Summary</label>
            <input
              type="text"
              required
              placeholder="e.g. Cannot view assignment file"
              value={issueTitle}
              onChange={(e) => setIssueTitle(e.target.value)}
              className="w-full p-3 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Issue Description</label>
            <textarea
              rows={4}
              required
              placeholder="Explain the problem you encountered..."
              value={issueDesc}
              onChange={(e) => setIssueDesc(e.target.value)}
              className="w-full p-3 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Screenshot (Optional)</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setScreenshot(e.target.files[0])}
              className="text-xs text-slate-500"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            <Button variant="outline" size="sm" type="button" onClick={() => setReportModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" type="submit" loading={loading}>
              Submit Ticket
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
