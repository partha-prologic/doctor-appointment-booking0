import type { ChangeEvent } from 'react'
import './SearchFilters.css'

interface SearchFiltersProps {
  query: string
  onQueryChange: (value: string) => void
  specializations: readonly string[]
  activeSpecialization: string | null
  onSpecializationChange: (value: string | null) => void
}

export function SearchFilters({
  query,
  onQueryChange,
  specializations,
  activeSpecialization,
  onSpecializationChange,
}: SearchFiltersProps) {
  function handleInput(e: ChangeEvent<HTMLInputElement>) {
    onQueryChange(e.target.value)
  }

  return (
    <div className="search-filters">
      <div className="search-input-wrap">
        <svg
          className="search-input-icon"
          viewBox="0 0 20 20"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="9" cy="9" r="6.5" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M17 17L13.5 13.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
        <input
          type="search"
          className="search-input"
          placeholder="Search by doctor name or specialization…"
          value={query}
          onChange={handleInput}
          aria-label="Search doctors"
        />
      </div>

      <div className="specialization-pills" role="group" aria-label="Filter by specialization">
        <button
          type="button"
          className={`specialization-pill ${activeSpecialization === null ? 'is-active' : ''}`}
          onClick={() => onSpecializationChange(null)}
        >
          All
        </button>
        {specializations.map((spec) => (
          <button
            key={spec}
            type="button"
            className={`specialization-pill ${activeSpecialization === spec ? 'is-active' : ''}`}
            onClick={() => onSpecializationChange(spec)}
          >
            {spec}
          </button>
        ))}
      </div>
    </div>
  )
}
