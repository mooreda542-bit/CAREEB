import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

export function Input({
  label,
  type = 'text',
  placeholder = '',
  value,
  onChange,
  error,
  helperText,
  required = false,
  disabled = false,
  startIcon: StartIcon,
  endIcon: EndIcon,
  className = '',
  id,
  name,
  autoComplete,
  ...props
}) {
  const [showPassword, setShowPassword] = useState(false);
  const inputId = id || name || `input-${Math.random().toString(36).substring(2, 9)}`;
  const isPassword = type === 'password';
  const effectiveType = isPassword ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="block text-supporting font-medium text-brand-text-main mb-1.5"
        >
          {label}
          {required && <span className="text-brand-status-error ms-1">*</span>}
        </label>
      )}

      <div className="relative rounded-qareeb-md">
        {StartIcon && (
          <div className="absolute inset-y-0 start-0 ps-3.5 flex items-center pointer-events-none text-brand-text-secondary">
            <StartIcon className="w-4 h-4" />
          </div>
        )}

        <input
          id={inputId}
          name={name}
          type={effectiveType}
          value={value}
          onChange={onChange}
          disabled={disabled}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className={`
            w-full rounded-qareeb-md border bg-white px-3.5 py-2.5 text-body text-brand-text-main placeholder:text-brand-text-muted
            transition-all duration-150 focus:outline-none focus:ring-2 disabled:bg-gray-50 disabled:cursor-not-allowed
            ${StartIcon ? 'ps-10' : ''}
            ${EndIcon || isPassword ? 'pe-10' : ''}
            ${
              error
                ? 'border-brand-status-error focus:border-brand-status-error focus:ring-brand-status-error/20'
                : 'border-brand-border hover:border-gray-300 focus:border-brand-blue focus:ring-brand-blue/15'
            }
          `}
          {...props}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            tabIndex={-1}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className="absolute inset-y-0 end-0 pe-3.5 flex items-center text-brand-text-secondary hover:text-brand-text-main focus:outline-none"
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        )}

        {!isPassword && EndIcon && (
          <div className="absolute inset-y-0 end-0 pe-3.5 flex items-center pointer-events-none text-brand-text-secondary">
            <EndIcon className="w-4 h-4" />
          </div>
        )}
      </div>

      {error ? (
        <p className="mt-1.5 text-xs text-brand-status-error font-medium">{error}</p>
      ) : helperText ? (
        <p className="mt-1.5 text-xs text-brand-text-secondary">{helperText}</p>
      ) : null}
    </div>
  );
}
