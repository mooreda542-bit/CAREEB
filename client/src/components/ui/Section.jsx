import React from 'react';

export function Section({
  children,
  spacing = 'normal', // 'none' | 'sm' | 'normal' | 'lg'
  bg = 'transparent', // 'transparent' | 'surface' | 'bg' | 'navy'
  className = '',
  ...props
}) {
  const spacings = {
    none: 'py-0',
    sm: 'py-8 md:py-10',
    normal: 'py-12 md:py-16',
    lg: 'py-16 md:py-24',
  };

  const backgrounds = {
    transparent: 'bg-transparent',
    surface: 'bg-white border-y border-brand-border',
    bg: 'bg-brand-bg',
    navy: 'bg-brand-navy text-white',
  };

  return (
    <section
      className={`
        w-full
        ${spacings[spacing] || spacings.normal}
        ${backgrounds[bg] || backgrounds.transparent}
        ${className}
      `}
      {...props}
    >
      {children}
    </section>
  );
}
