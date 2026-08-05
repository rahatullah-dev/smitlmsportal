import React from 'react';
import { Award, Download, Eye, CheckCircle2 } from 'lucide-react';
import StatusBadge from './StatusBadge';

export default function CertificateCard({ cert, onPreview }) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 flex items-center justify-center">
            <Award className="w-5 h-5" />
          </div>
          <StatusBadge status={cert.status} />
        </div>

        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mt-3">
          {cert.title}
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          {cert.courseName}
        </p>

        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-400 space-y-1">
          <p>Issued: <span className="font-semibold text-slate-700 dark:text-slate-300">{cert.issueDate}</span></p>
          <p className="font-mono text-[10px]">ID: {cert.verificationId}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 pt-2">
        <button
          onClick={() => onPreview(cert)}
          className="flex-1 py-2 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Preview</span>
        </button>
        <button
          onClick={() => alert(`Downloading Certificate (${cert.verificationId})...`)}
          className="py-2 px-3 rounded-xl bg-smit-500 hover:bg-smit-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Download</span>
        </button>
      </div>
    </div>
  );
}
