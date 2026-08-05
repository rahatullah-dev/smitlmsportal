import React from 'react';
import { Download, FileText, HardDrive, Calendar } from 'lucide-react';

export default function DownloadCard({ item }) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 flex items-center justify-center font-extrabold text-xs">
          {item.fileType}
        </div>
        <div>
          <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            {item.title}
          </h4>
          <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 mt-1">
            <span>{item.category}</span>
            <span>•</span>
            <span>{item.fileSize}</span>
            <span>•</span>
            <span>{item.uploadedDate}</span>
          </div>
        </div>
      </div>

      <button
        onClick={() => alert(`Starting download for ${item.title}`)}
        className="p-2.5 rounded-xl bg-smit-50 dark:bg-smit-950/40 hover:bg-smit-500 text-smit-600 dark:text-smit-400 hover:text-white transition-colors"
        aria-label={`Download ${item.title}`}
      >
        <Download className="w-4 h-4" />
      </button>
    </div>
  );
}
