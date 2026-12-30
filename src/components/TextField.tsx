import type { ComponentProps } from 'react'

export function TextField({
  id,
  label,
  error,
  className,
  ...props
}: {
  id: string
  label: string
  error?: string
} & ComponentProps<'input'>) {
  const errorId = `${id}-error`

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        {...props}
        className={[
          'field-input',
          error ? 'field-input--error' : '',
          className ?? '',
        ]
          .filter(Boolean)
          .join(' ')}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
      />
      {error && (
        <p id={errorId} role="alert" className="field-error">
          {error}
        </p>
      )}
    </div>
  )
}

export default TextField
