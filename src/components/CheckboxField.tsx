import type { ComponentProps } from 'react'

export function CheckboxField({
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
    <div className="field checkbox-field">
      <div className="checkbox-field__row">
        <input
          id={id}
          type="checkbox"
          {...props}
          className={[
            'choice-input',
            error ? 'choice-input--error' : '',
            className ?? '',
          ]
            .filter(Boolean)
            .join(' ')}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
        />
        <label htmlFor={id}>{label}</label>
      </div>
      {error && (
        <p id={errorId} role="alert" className="field-error">
          {error}
        </p>
      )}
    </div>
  )
}

export default CheckboxField
