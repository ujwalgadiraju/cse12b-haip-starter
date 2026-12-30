import React from 'react';

export const Badge: React.FC<{ children: React.ReactNode; variant?: 'info' | 'success' | 'warning' }> = ({
  children,
  variant = 'info'
}) => {
  const styles = {
    info: 'bg-sky-950 text-sky-300 border-sky-800',
    success: 'bg-emerald-950 text-emerald-300 border-emerald-800',
    warning: 'bg-amber-950 text-amber-300 border-amber-800',
  };

  return (
    <span className={`inline-block px-2.5 py-0.5 text-xs font-semibold rounded-md border ${styles[variant]}`}>
      {children}
    </span>
  );
};
