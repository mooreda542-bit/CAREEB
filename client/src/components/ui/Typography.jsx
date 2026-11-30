import React from 'react';

export function HeroTitle({ children, className = '', as: Component = 'h1', ...props }) {
  return (
    <Component
      className={`text-hero-mobile md:text-hero font-bold tracking-tight text-brand-navy leading-tight ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}

export function PageTitle({ children, className = '', as: Component = 'h1', ...props }) {
  return (
    <Component
      className={`text-page-mobile md:text-page font-bold tracking-tight text-brand-navy leading-snug ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}

export function SectionTitle({ children, className = '', as: Component = 'h2', ...props }) {
  return (
    <Component
      className={`text-xl md:text-section font-semibold text-brand-navy tracking-tight ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}

export function CardTitle({ children, className = '', as: Component = 'h3', ...props }) {
  return (
    <Component
      className={`text-card font-semibold text-brand-text-main leading-snug ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}

export function BodyText({ children, className = '', as: Component = 'p', size = 'normal', ...props }) {
  const sizes = {
    sm: 'text-supporting',
    normal: 'text-body',
    lg: 'text-lg',
  };

  return (
    <Component
      className={`${sizes[size] || sizes.normal} text-brand-text-secondary leading-relaxed ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}

export function SubtleText({ children, className = '', as: Component = 'span', ...props }) {
  return (
    <Component
      className={`text-caption text-brand-text-muted ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
