import React from 'react';
import { Button } from '../ui/Button';

export function DashboardEmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
  className = '',
}) {
  return (
    <div
      className={`
        text-center py-12 px-6 rounded-2xl border border-dashed border-brand-border bg-brand-bg/40 flex flex-col items-center justify-center space-y-3
        ${className}
      `}
    >
      {Icon && (
        <div className="w-12 h-12 rounded-2xl bg-white border border-brand-border flex items-center justify-center text-brand-text-muted shadow-sm mb-1">
          <Icon className="w-6 h-6" />
        </div>
      )}
      {title && (
        <h4 className="font-bold text-sm sm:text-base text-brand-navy">
          {title}
        </h4>
      )}
      {description && (
        <p className="text-xs text-brand-text-secondary max-w-sm leading-relaxed">
          {description}
        </p>
      )}
      {actionLabel && onAction && (
        <div className="pt-2">
          <Button variant="primary" size="sm" onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
}
