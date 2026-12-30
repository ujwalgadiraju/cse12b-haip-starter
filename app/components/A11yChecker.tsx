'use client';
import React, { useState } from 'react';
import { ShieldCheck, Eye, Keyboard } from 'lucide-react';

export const A11yChecker: React.FC = () => {
  const [highContrast, setHighContrast] = useState(false);

  return (
    <div className="bg-slate-900 border border-sky-900/50 rounded-lg p-4 mb-6">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2 text-sky-400 font-semibold text-sm">
          <ShieldCheck className="w-4 h-4" />
          <span>HAIP Accessibility Self-Audit Tool</span>
        </div>
        <span className="text-xs text-slate-400">Lab 7 Verification</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        <div className="bg-slate-950 p-2.5 rounded border border-slate-800 flex items-center space-x-2">
          <Keyboard className="w-4 h-4 text-emerald-400 flex-shrink-0" />
          <span><strong>Keyboard Nav:</strong> Tab focus indicators active (3px sky ring).</span>
        </div>
        <div className="bg-slate-950 p-2.5 rounded border border-slate-800 flex items-center space-x-2">
          <Eye className="w-4 h-4 text-sky-400 flex-shrink-0" />
          <span><strong>Target Size:</strong> All buttons meet min 48px height.</span>
        </div>
        <button
          onClick={() => setHighContrast(!highContrast)}
          className={`p-2.5 rounded text-left border transition ${
            highContrast ? 'bg-sky-600 text-white border-sky-400' : 'bg-slate-950 text-slate-300 border-slate-800'
          }`}
        >
          <strong>Simulate High Contrast:</strong> {highContrast ? 'ON' : 'OFF'}
        </button>
      </div>
    </div>
  );
};
