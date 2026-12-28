import { useId } from 'react'
import type { ComponentProps } from 'react'

interface FormFieldProps extends ComponentProps<'input'> {
  label: string
  error?: string
}

function FormField({ label, error, ...inputProps }: FormFieldProps) {
  const id = useId()
  const errorId = `${id}-error`

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-brand-black">
        {label}
      </label>

      <input
        {...inputProps}
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`w-full border px-3 py-3 ${error ? 'border-red-600' : 'border-gray-300'}`}
      />

      {error && (
        <p id={errorId} className="mt-2 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  )
}

export default FormField
