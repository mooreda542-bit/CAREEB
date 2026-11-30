import React from 'react';
import { useDirection } from '../../context/DirectionContext';

export function DashboardNavItem({
  item,
  isActive = false,
  isCollapsed = false,
  onClick,
}) {
  const { language } = useDirection();
  const Icon = item.icon;
  const label = language === 'ar' ? item.labelAr : item.labelEn;

  return (
    <button
      type="button"
      onClick={onClick}
      title={isCollapsed ? label : undefined}
      className={`
        w-full flex items-center rounded-xl text-xs font-semibold transition-all duration-150 relative group
        ${
          isCollapsed
            ? 'justify-center p-2.5'
            : 'justify-between px-3.5 py-2.5 gap-2.5 text-start'
        }
        ${
          isActive
            ? 'bg-brand-blue text-white shadow-sm'
            : 'text-brand-text-secondary hover:text-brand-navy hover:bg-gray-100/80'
        }
      `}
    >
      <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3 min-w-0'}`}>
        {Icon && (
          <Icon
            className={`w-4 h-4 shrink-0 transition-transform ${
              isActive ? 'text-white' : 'text-brand-text-muted group-hover:text-brand-navy'
            }`}
          />
        )}
        {!isCollapsed && <span className="truncate">{label}</span>}
      </div>

      {!isCollapsed && (
        <div className="flex items-center gap-1.5 shrink-0">
          {item.badge && (
            <span
              className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                isActive
                  ? 'bg-white/20 text-white'
                  : 'bg-brand-blue-light text-brand-blue'
              }`}
            >
              {item.badge}
            </span>
          )}

          {item.isComingSoon && (
            <span
              className={`text-[9px] px-1.5 py-0.5 rounded font-medium ${
                isActive
                  ? 'bg-white/20 text-white'
                  : 'bg-gray-100 text-gray-500'
              }`}
            >
              {language === 'ar' ? 'قريباً' : 'Soon'}
            </span>
          )}
        </div>
      )}
    </button>
  );
}
