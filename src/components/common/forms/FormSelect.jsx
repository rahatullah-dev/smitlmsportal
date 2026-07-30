import React, { forwardRef } from 'react';
import { cn } from '../../../utils/cn';

const FormSelect = forwardRef(function FormSelect(
  {
    label,
    options = [],
    error,
    helperText,
    id,
    required = false,
    className = '',
    name,
    register,
    errors,
    ...props
  },
  ref
) {
  const selectId = id || name || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);
  const errorMsg = error || (errors && errors[name] ? errors[name].message : undefined);
  const registration = register ? register(name) : {};

  return (
    <div className="w-full flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={selectId}
          className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
        >
          {label} {required && <span className="text-rose-500">*</span>}
        </label>
      )}
      
      <select
        ref={ref}
        id={selectId}
        className={cn(
          'w-full px-3.5 py-2 text-sm rounded-lg border transition-all duration-200 focus:outline-none focus:ring-2 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100',
          errorMsg
            ? 'border-rose-500 focus:ring-rose-500/20 focus:border-rose-500'
            : 'border-slate-300 dark:border-slate-700 focus:ring-smit-500/20 focus:border-smit-500',
          className
        )}
        {...registration}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      {errorMsg && <p className="text-xs font-medium text-rose-500 mt-0.5">{errorMsg}</p>}
      {!errorMsg && helperText && (
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{helperText}</p>
      )}
    </div>
  );
});

export default FormSelect;
