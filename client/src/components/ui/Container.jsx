import React from 'react';

export function Container({
  children,
  size = 'default', // 'narrow' | 'default' | 'wide' | 'full'
  className = '',
  ...props
}) {
  const maxSizes = {
    narrow: 'max-w-4xl',
    default: 'max-w-7xl',
    wide: 'max-w-[1400px]',
    full: 'max-w-full',
  };

  return (
    <div
      className={`
        mx-auto w-full px-4 sm:px-6 lg:px-8
        ${maxSizes[size] || maxSizes.default}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
}
