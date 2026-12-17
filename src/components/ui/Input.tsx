import { forwardRef, useId, type InputHTMLAttributes } from 'react';
import { cn } from '@/lib/utils/cn';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  hint?: string;
}

/**
 * Accessible form input with visible label, 44px touch height, and automatic spellcheck handling.
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, error, hint, id, className, required, type = 'text', spellCheck, ...rest },
  ref,
) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  const resolvedSpellCheck =
    spellCheck ?? (type === 'email' || type === 'url' || type === 'tel' ? false : undefined);

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={inputId} className="text-sm font-medium text-charcoal">
        {label}
        {required && (
          <span className="ml-1 text-slate" aria-hidden="true">
            *
          </span>
        )}
      </label>
      <input
        ref={ref}
        id={inputId}
        type={type}
        required={required}
        spellCheck={resolvedSpellCheck}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        className={cn(
          'min-h-[44px] w-full rounded-[var(--radius-xs)] border bg-elevated px-3.5 py-2.5 text-sm text-charcoal placeholder:text-muted transition-[border-color,box-shadow] hover:border-sky focus:border-sky',
          error
            ? 'border-[var(--color-status-error)] focus-visible:outline-[var(--color-status-error)]'
            : 'border-hairline-strong',
          className,
        )}
        {...rest}
      />
      {hint && !error && (
        <p id={hintId} className="text-xs text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} role="alert" className="text-xs font-medium text-[var(--color-status-error)]">
          {error}
        </p>
      )}
    </div>
  );
});
