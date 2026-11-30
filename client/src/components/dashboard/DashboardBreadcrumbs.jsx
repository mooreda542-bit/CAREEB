import React from 'react';
import { useDirection } from '../../context/DirectionContext';
import { ChevronLeft, ChevronRight, Home } from 'lucide-react';

export function DashboardBreadcrumbs({ items = [], onNavigateHome }) {
  const { isRTL } = useDirection();
  const ChevronIcon = isRTL ? ChevronLeft : ChevronRight;

  return (
    <nav className="flex items-center gap-1.5 text-xs text-brand-text-muted" aria-label="Breadcrumb">
      <button
        onClick={onNavigateHome}
        className="hover:text-brand-navy flex items-center gap-1 transition-colors"
        title="Dashboard Home"
      >
        <Home className="w-3.5 h-3.5" />
      </button>

      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <React.Fragment key={item.label || index}>
            <ChevronIcon className="w-3 h-3 text-gray-400 shrink-0" />
            {isLast ? (
              <span className="font-semibold text-brand-navy truncate max-w-[200px]">
                {item.label}
              </span>
            ) : item.onClick ? (
              <button
                onClick={item.onClick}
                className="hover:text-brand-navy transition-colors truncate max-w-[150px]"
              >
                {item.label}
              </button>
            ) : (
              <span className="truncate max-w-[150px]">{item.label}</span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
