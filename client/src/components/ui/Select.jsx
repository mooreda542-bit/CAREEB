import React from 'react';
import { ChevronDown } from 'lucide-react';

export function Select({
  label,
  options = [],
  value,
  onChange,
  error,
  helperText,
  required = false,
  disabled = false,
  placeholder = 'اختر...',
  className = '',
  id,
  name,
  ...props
}) {
  const selectId = id || name || `select-${Math.random().toString(36).substring(2, 9)}`;

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label
          htmlFor={selectId}
          className="block text-supporting font-medium text-brand-text-main mb-1.5"
        >
          {label}
          {required && <span className="text-brand-status-error ms-1">*</span>}
        </label>
      )}

      <div className="relative rounded-qareeb-md">
        <select
          id={selectId}
          name={name}
          value={value}
          onChange={onChange}
          disabled={disabled}
          className={`
            w-full appearance-none rounded-qareeb-md border bg-white px-3.5 py-2.5 pe-10 text-body text-brand-text-main
            transition-all duration-150 focus:outline-none focus:ring-2 disabled:bg-gray-50 disabled:cursor-not-allowed
            ${
              error
                ? 'border-brand-status-error focus:border-brand-status-error focus:ring-brand-status-error/20'
                : 'border-brand-border hover:border-gray-300 focus:border-brand-blue focus:ring-brand-blue/15'
            }
          `}
          {...props}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((opt) => {
            const val = typeof opt === 'object' ? opt.value : opt;
            const text = typeof opt === 'object' ? opt.label : opt;
            return (
              <option key={val} value={val}>
                {text}
              </option>
            );
          })}
        </select>

        <div className="absolute inset-y-0 end-0 pe-3 flex items-center pointer-events-none text-brand-text-secondary">
          <ChevronDown className="w-4 h-4" />
        </div>
      </div>

      {error ? (
        <p className="mt-1.5 text-xs text-brand-status-error font-medium">{error}</p>
      ) : helperText ? (
        <p className="mt-1.5 text-xs text-brand-text-secondary">{helperText}</p>
      ) : null}
    </div>
  );
}
