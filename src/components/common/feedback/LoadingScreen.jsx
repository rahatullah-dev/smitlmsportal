import React from 'react';
import Spinner from '../ui/Spinner';
import { APP_CONSTANTS } from '../../../constants/app.constants';

export default function LoadingScreen({ message = 'Initializing application...' }) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-900 text-white">
      <div className="flex flex-col items-center gap-6 max-w-sm text-center px-4">
        {/* SMIT Brand Symbol Placeholder */}
        <div className="w-16 h-16 rounded-2xl bg-smit-500 flex items-center justify-center text-white font-black text-2xl shadow-lg shadow-smit-500/30 animate-bounce">
          SMIT
        </div>
        <div>
          <h2 className="text-xl font-bold tracking-tight">{APP_CONSTANTS.SHORT_NAME}</h2>
          <p className="text-xs text-slate-400 mt-1">{APP_CONSTANTS.ORGANIZATION}</p>
        </div>
        <Spinner size="lg" className="text-smit-500" />
        <p className="text-xs font-medium text-slate-400 animate-pulse">{message}</p>
      </div>
    </div>
  );
}
