import React from 'react';

export function Badge({
  children,
  variant = 'neutral',
  size = 'md',
  dot = false,
  className = '',
  ...props
}) {
  const variants = {
    neutral: 'bg-gray-100 text-brand-text-secondary border-gray-200',
    primary: 'bg-brand-blue-light text-brand-blue border-blue-200',
    navy: 'bg-slate-100 text-brand-navy border-slate-200',
    success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    warning: 'bg-amber-50 text-amber-700 border-amber-200',
    error: 'bg-rose-50 text-rose-700 border-rose-200',
    accent: 'bg-brand-green-light text-brand-green border-emerald-200',
  };

  const dotColors = {
    neutral: 'bg-gray-400',
    primary: 'bg-brand-blue',
    navy: 'bg-brand-navy',
    success: 'bg-emerald-500',
    warning: 'bg-amber-500',
    error: 'bg-rose-500',
    accent: 'bg-brand-green',
  };

  const sizes = {
    sm: 'text-caption px-2 py-0.5 gap-1 font-medium',
    md: 'text-supporting px-2.5 py-1 gap-1.5 font-medium',
    lg: 'text-body px-3.5 py-1.5 gap-2 font-medium',
  };

  return (
    <span
      className={`
        inline-flex items-center rounded-full border
        ${variants[variant] || variants.neutral}
        ${sizes[size] || sizes.md}
        ${className}
      `}
      {...props}
    >
      {dot && (
        <span
          className={`w-1.5 h-1.5 rounded-full shrink-0 ${dotColors[variant] || dotColors.neutral}`}
        />
      )}
      <span>{children}</span>
    </span>
  );
}
