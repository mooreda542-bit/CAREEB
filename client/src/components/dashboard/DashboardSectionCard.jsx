import React from 'react';

export function DashboardSectionCard({
  title,
  subtitle,
  action,
  children,
  className = '',
  contentClassName = '',
  footer,
}) {
  return (
    <div
      className={`
        bg-white rounded-2xl border border-brand-border shadow-sm overflow-hidden
        ${className}
      `}
    >
      {(title || subtitle || action) && (
        <div className="px-5 py-4 border-b border-brand-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            {title && (
              <h3 className="text-sm sm:text-base font-bold text-brand-navy">
                {title}
              </h3>
            )}
            {subtitle && (
              <p className="text-xs text-brand-text-secondary mt-0.5">
                {subtitle}
              </p>
            )}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}

      <div className={`p-5 ${contentClassName}`}>
        {children}
      </div>

      {footer && (
        <div className="px-5 py-3 border-t border-brand-border bg-gray-50/70 text-xs text-brand-text-secondary">
          {footer}
        </div>
      )}
    </div>
  );
}
