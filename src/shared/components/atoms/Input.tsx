import React from 'react'

interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string
  error?: string
  hint?: string
  leadingIcon?: React.ReactNode
  trailingIcon?: React.ReactNode
  onClear?: () => void
  size?: 'sm' | 'md' | 'lg'
  variant?: 'default' | 'ghost'
}

const sizeClasses = {
  sm:  { wrapper: 'h-9',  input: 'text-sm',  icon: 'w-4 h-4', px: 'pl-9 pr-9' },
  md:  { wrapper: 'h-11', input: 'text-sm',  icon: 'w-5 h-5', px: 'pl-11 pr-11' },
  lg:  { wrapper: 'h-13', input: 'text-base', icon: 'w-5 h-5', px: 'pl-12 pr-12' },
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      hint,
      leadingIcon,
      trailingIcon,
      onClear,
      size = 'md',
      variant = 'default',
      className = '',
      id,
      value,
      ...props
    },
    ref
  ) => {
    const inputId = id ?? `input-${Math.random().toString(36).slice(2, 7)}`
    const sz = sizeClasses[size]

    const baseInput = [
      'w-full bg-transparent text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]',
      'font-medium outline-none transition-colors duration-150',
      sz.input,
      leadingIcon ? 'pl-10' : 'pl-4',
      (trailingIcon || onClear) ? 'pr-10' : 'pr-4',
      'py-0',
    ].join(' ')

    const wrapperBorder =
      variant === 'ghost'
        ? 'border-transparent bg-[var(--bg-surface)] hover:bg-[var(--bg-card)]'
        : error
        ? 'border-[#F87171] bg-[var(--bg-card)]'
        : 'border-[var(--border-muted)] bg-[var(--bg-card)] focus-within:border-[var(--accent-primary)]'

    return (
      <div className={`flex flex-col gap-1.5 ${className}`}>
        {label && (
          <label
            htmlFor={inputId}
            className="text-xs font-semibold text-gray-400 uppercase tracking-wide"
          >
            {label}
          </label>
        )}

        <div
          className={[
            'relative flex items-center w-full rounded-xl border transition-all duration-200',
            sz.wrapper,
            wrapperBorder,
          ].join(' ')}
        >
          {leadingIcon && (
            <span className={`absolute left-3 text-gray-400 pointer-events-none ${sz.icon}`}>
              {leadingIcon}
            </span>
          )}

          <input
            ref={ref}
            id={inputId}
            value={value}
            aria-invalid={!!error}
            aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
            className={baseInput}
            {...props}
          />

          {onClear && value && String(value).length > 0 ? (
            <button
              type="button"
              onClick={onClear}
              aria-label="Clear input"
              className="absolute right-3 text-gray-500 hover:text-gray-300 transition-colors cursor-pointer"
            >
              <svg className={sz.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          ) : trailingIcon ? (
            <span className={`absolute right-3 text-gray-400 pointer-events-none ${sz.icon}`}>
              {trailingIcon}
            </span>
          ) : null}
        </div>

        {error && (
          <p id={`${inputId}-error`} role="alert" className="text-xs text-red-400 flex items-center gap-1">
            <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
            </svg>
            {error}
          </p>
        )}
        {!error && hint && (
          <p id={`${inputId}-hint`} className="text-xs text-gray-500">{hint}</p>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'
