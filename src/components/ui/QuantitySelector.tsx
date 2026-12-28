interface QuantitySelectorProps {
  quantity: number
  max: number
  decreaseLabel: string
  increaseLabel: string
  onChange: (quantity: number) => void
}

const buttonClass = 'size-10 border border-gray-300 disabled:opacity-30'

function QuantitySelector({
  quantity,
  max,
  decreaseLabel,
  increaseLabel,
  onChange,
}: QuantitySelectorProps) {
  return (
    <div className="flex items-center gap-4">
      <button
        type="button"
        disabled={quantity <= 1}
        onClick={() => onChange(quantity - 1)}
        aria-label={decreaseLabel}
        className={buttonClass}
      >
        -
      </button>

      <span className="min-w-6 text-center">{quantity}</span>

      <button
        type="button"
        disabled={quantity >= max}
        onClick={() => onChange(quantity + 1)}
        aria-label={increaseLabel}
        className={buttonClass}
      >
        +
      </button>
    </div>
  )
}

export default QuantitySelector
