import React from "react";

export const Loading: React.FC = () => {
  return (
    <div className="flex items-center justify-center py-10">
      <div className="card px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-slate-200 border-t-primary-600" />
          <p className="text-sm font-medium text-slate-700 dark:text-slate-200">Loading…</p>
        </div>
      </div>
    </div>
  );
};
