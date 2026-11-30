import React from 'react';
import { Check } from 'lucide-react';

export function Textarea({
  label,
  value,
  onChange,
  placeholder = '',
  rows = 4,
  error,
  helperText,
  required = false,
  disabled = false,
  className = '',
  id,
  name,
  ...props
}) {
  const textareaId = id || name || `textarea-${Math.random().toString(36).substring(2, 9)}`;

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label
          htmlFor={textareaId}
          className="block text-supporting font-medium text-brand-text-main mb-1.5"
        >
          {label}
          {required && <span className="text-brand-status-error ms-1">*</span>}
        </label>
      )}

      <textarea
        id={textareaId}
        name={name}
        rows={rows}
        value={value}
        onChange={onChange}
        disabled={disabled}
        placeholder={placeholder}
        className={`
          w-full rounded-qareeb-md border bg-white px-3.5 py-2.5 text-body text-brand-text-main placeholder:text-brand-text-muted
          transition-all duration-150 focus:outline-none focus:ring-2 resize-y disabled:bg-gray-50 disabled:cursor-not-allowed
          ${
            error
              ? 'border-brand-status-error focus:border-brand-status-error focus:ring-brand-status-error/20'
              : 'border-brand-border hover:border-gray-300 focus:border-brand-blue focus:ring-brand-blue/15'
          }
        `}
        {...props}
      />

      {error ? (
        <p className="mt-1.5 text-xs text-brand-status-error font-medium">{error}</p>
      ) : helperText ? (
        <p className="mt-1.5 text-xs text-brand-text-secondary">{helperText}</p>
      ) : null}
    </div>
  );
}

export function Checkbox({
  label,
  checked,
  onChange,
  disabled = false,
  error,
  id,
  name,
  className = '',
  ...props
}) {
  const checkboxId = id || name || `checkbox-${Math.random().toString(36).substring(2, 9)}`;

  return (
    <div className={`flex items-start gap-2.5 ${className}`}>
      <div className="relative flex items-center h-5">
        <input
          id={checkboxId}
          name={name}
          type="checkbox"
          checked={checked}
          onChange={onChange}
          disabled={disabled}
          className="peer sr-only"
          {...props}
        />
        <div
          onClick={() => !disabled && onChange && onChange({ target: { checked: !checked } })}
          className={`
            w-5 h-5 rounded-md border flex items-center justify-center cursor-pointer transition-colors
            peer-focus:ring-2 peer-focus:ring-brand-blue/30
            ${disabled ? 'opacity-50 cursor-not-allowed bg-gray-100' : ''}
            ${
              checked
                ? 'bg-brand-blue border-brand-blue text-white'
                : 'bg-white border-brand-border hover:border-gray-400'
            }
          `}
        >
          {checked && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
        </div>
      </div>
      {label && (
        <label
          htmlFor={checkboxId}
          className={`text-supporting select-none cursor-pointer ${
            disabled ? 'text-gray-400 cursor-not-allowed' : 'text-brand-text-main'
          }`}
        >
          {label}
        </label>
      )}
    </div>
  );
}
