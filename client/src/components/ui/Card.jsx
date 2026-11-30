import React from 'react';

export function Card({
  children,
  className = '',
  hover = false,
  padding = 'normal', // 'none' | 'sm' | 'normal' | 'lg'
  onClick,
  ...props
}) {
  const paddings = {
    none: 'p-0',
    sm: 'p-3.5',
    normal: 'p-5 sm:p-6',
    lg: 'p-6 sm:p-8',
  };

  return (
    <div
      onClick={onClick}
      className={`
        bg-white rounded-qareeb-lg border border-brand-border
        shadow-qareeb-card
        ${hover ? 'transition-all duration-200 hover:shadow-qareeb-hover hover:border-gray-300 hover:-translate-y-0.5 cursor-pointer' : ''}
        ${paddings[padding] || paddings.normal}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className = '', ...props }) {
  return (
    <div className={`pb-4 border-b border-brand-border mb-4 ${className}`} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({ children, className = '', ...props }) {
  return (
    <div className={`pt-4 border-t border-brand-border mt-4 flex items-center justify-between ${className}`} {...props}>
      {children}
    </div>
  );
}
