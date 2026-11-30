import React from 'react';

export function DashboardStatusBadge({
  status = 'neutral',
  label,
  size = 'md',
  className = '',
  dot = true,
}) {
  const statusStyles = {
    neutral: 'bg-gray-100 text-gray-700 border-gray-200',
    pending: 'bg-amber-50 text-amber-800 border-amber-200',
    active: 'bg-brand-blue-light text-brand-blue border-blue-200',
    success: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    error: 'bg-rose-50 text-rose-800 border-rose-200',
    accent: 'bg-brand-green-light text-brand-green border-emerald-200',
    navy: 'bg-slate-100 text-brand-navy border-slate-200',
  };

  const dotColors = {
    neutral: 'bg-gray-400',
    pending: 'bg-amber-500',
    active: 'bg-brand-blue',
    success: 'bg-emerald-500',
    error: 'bg-rose-500',
    accent: 'bg-brand-green',
    navy: 'bg-brand-navy',
  };

  const sizes = {
    sm: 'text-[11px] px-2 py-0.5 gap-1 font-medium',
    md: 'text-xs px-2.5 py-1 gap-1.5 font-medium',
  };

  return (
    <span
      className={`
        inline-flex items-center rounded-full border
        ${statusStyles[status] || statusStyles.neutral}
        ${sizes[size] || sizes.md}
        ${className}
      `}
    >
      {dot && (
        <span
          className={`w-1.5 h-1.5 rounded-full shrink-0 ${dotColors[status] || dotColors.neutral}`}
        />
      )}
      <span>{label}</span>
    </span>
  );
}
