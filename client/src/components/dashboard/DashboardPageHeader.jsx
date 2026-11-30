import React from 'react';
import { DashboardBreadcrumbs } from './DashboardBreadcrumbs';

export function DashboardPageHeader({
  title,
  description,
  breadcrumbs = [],
  action,
  onNavigateHome,
  className = '',
}) {
  return (
    <div className={`space-y-2 mb-6 sm:mb-8 ${className}`}>
      {breadcrumbs.length > 0 && (
        <DashboardBreadcrumbs items={breadcrumbs} onNavigateHome={onNavigateHome} />
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-brand-navy tracking-tight">
            {title}
          </h1>
          {description && (
            <p className="text-xs sm:text-sm text-brand-text-secondary mt-1">
              {description}
            </p>
          )}
        </div>

        {action && <div className="shrink-0">{action}</div>}
      </div>
    </div>
  );
}
