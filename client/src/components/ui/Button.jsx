import React from 'react';
import { Loader2 } from 'lucide-react';

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  type = 'button',
  fullWidth = false,
  startIcon: StartIcon,
  endIcon: EndIcon,
  className = '',
  onClick,
  ...props
}) {
  const baseStyles =
    'inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed disabled:active:scale-100 disabled:pointer-events-none select-none rounded-qareeb-md';

  const variants = {
    primary:
      'bg-brand-blue hover:bg-brand-blue-hover text-white shadow-qareeb-sm hover:shadow focus:ring-brand-blue',
    navy:
      'bg-brand-navy hover:bg-brand-navy-light text-white shadow-qareeb-sm hover:shadow focus:ring-brand-navy',
    accent:
      'bg-brand-green hover:bg-brand-green-hover text-white shadow-qareeb-sm hover:shadow focus:ring-brand-green',
    secondary:
      'bg-brand-blue-light hover:bg-blue-100 text-brand-blue focus:ring-brand-blue',
    outline:
      'border border-brand-border bg-white hover:bg-gray-50 text-brand-text-main hover:border-gray-300 focus:ring-brand-blue',
    ghost:
      'bg-transparent hover:bg-gray-100 text-brand-text-secondary hover:text-brand-text-main focus:ring-gray-300',
    danger:
      'bg-brand-status-error hover:bg-red-600 text-white shadow-qareeb-sm focus:ring-brand-status-error',
  };

  const sizes = {
    sm: 'text-xs px-3 py-1.5 gap-1.5',
    md: 'text-btn px-4 py-2.5 gap-2',
    lg: 'text-base px-6 py-3.5 gap-2.5',
  };

  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      onClick={onClick}
      className={`
        ${baseStyles}
        ${variants[variant] || variants.primary}
        ${sizes[size] || sizes.md}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        <>
          {StartIcon && <StartIcon className="w-4 h-4 shrink-0" />}
          <span>{children}</span>
          {EndIcon && <EndIcon className="w-4 h-4 shrink-0" />}
        </>
      )}
    </button>
  );
}
