import { useId } from 'react'
import { constituencies, STATE_NAME } from '../data/candidates'

export default function ConstituencySelect({
  value,
  onChange,
  includeAll = false,
  disabled = false,
}) {
  const selectId = useId()

  return (
    <div className="constituency-select">
      <label
        htmlFor={selectId}
        className="form-label fw-semibold mb-1"
      >
        <i className="bi bi-geo-alt-fill" aria-hidden="true"></i>{' '}
        Select your constituency
      </label>

      <select
        id={selectId}
        className="form-select"
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
      >
        {includeAll && (
          <option value="all">
            All {STATE_NAME} (state-wide)
          </option>
        )}

        {constituencies.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name} — {c.district} district
          </option>
        ))}
      </select>
    </div>
  )
}
