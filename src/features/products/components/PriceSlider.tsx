import { useState } from 'react'

interface PriceSliderProps {
  id: string
  label: string
  value: number
  max: number
  onChange: (price: number) => void
}

function PriceSlider({ id, label, value, max, onChange }: PriceSliderProps) {
  // While dragging, the price is only a draft. It goes to the URL on release,
  // so one drag is one URL update instead of dozens.
  const [draft, setDraft] = useState<number | null>(null)
  const shownPrice = draft ?? value

  const commit = () => {
    if (draft !== null) {
      onChange(draft)
      setDraft(null)
    }
  }

  return (
    <div className="space-y-3">
      <label htmlFor={id} className="block text-sm font-semibold text-brand-black">
        {label} <bdi>${shownPrice}</bdi>
      </label>

      <input
        id={id}
        type="range"
        min={0}
        max={max}
        step={1}
        value={shownPrice}
        onChange={(event) => setDraft(Number(event.target.value))}
        onPointerUp={commit}
        onKeyUp={commit}
        onBlur={commit}
        className="w-full accent-brand-cyan"
      />
    </div>
  )
}

export default PriceSlider
