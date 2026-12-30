import type { ComponentProps } from 'react'

export function RadioGroup({
  legend,
  options,
  error,
  className,
  ...props
}: {
  legend: string
  options: readonly { value: string; label: string }[]
  error?: string
} & ComponentProps<'input'>) {
  const errorId = `${props.name ?? 'radio'}-error`

  return (
    <fieldset
      className="field radio-group"
      aria-describedby={error ? errorId : undefined}
    >
      <legend>{legend}</legend>
      <div className="radio-group__options">
        {options.map((option) => (
          <label key={option.value} className="radio-option">
            <input
              type="radio"
              {...props}
              value={option.value}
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
            <span>{option.label}</span>
          </label>
        ))}
      </div>
      {error && (
        <p id={errorId} role="alert" className="field-error">
          {error}
        </p>
      )}
    </fieldset>
  )
}

export default RadioGroup
