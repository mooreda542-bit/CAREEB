import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

export function DashboardStatCard({
  label,
  value,
  icon: Icon,
  trend,
  trendDirection = 'up', // 'up' | 'down' | 'neutral'
  helperText,
  iconBgColor = 'bg-brand-blue-light text-brand-blue',
  className = '',
}) {
  return (
    <div
      className={`
        bg-white rounded-2xl border border-brand-border p-5 shadow-sm hover:shadow transition-all duration-150 flex flex-col justify-between
        ${className}
      `}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <span className="text-xs font-semibold text-brand-text-secondary line-clamp-1">
          {label}
        </span>
        {Icon && (
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${iconBgColor}`}>
            <Icon className="w-4 h-4" />
          </div>
        )}
      </div>

      <div className="space-y-1">
        <div className="flex items-baseline justify-between gap-2">
          <p className="text-2xl font-bold text-brand-navy tracking-tight">{value}</p>
          <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-gray-100 text-gray-500 uppercase">
            DEMO
          </span>
        </div>

        {(trend || helperText) && (
          <div className="flex items-center gap-1.5 text-xs pt-1">
            {trend && (
              <span
                className={`flex items-center gap-0.5 font-bold ${
                  trendDirection === 'up'
                    ? 'text-emerald-600'
                    : trendDirection === 'down'
                    ? 'text-rose-600'
                    : 'text-gray-500'
                }`}
              >
                {trendDirection === 'up' && <TrendingUp className="w-3.5 h-3.5" />}
                {trendDirection === 'down' && <TrendingDown className="w-3.5 h-3.5" />}
                <span>{trend}</span>
              </span>
            )}
            {helperText && (
              <span className="text-[11px] text-brand-text-muted">{helperText}</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
