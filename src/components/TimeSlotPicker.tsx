import { useState } from 'react'
import type { DayAvailability } from '../types'
import { formatDateLabel } from '../lib/format'
import './TimeSlotPicker.css'

interface TimeSlotPickerProps {
  availability: DayAvailability[]
  selected: { date: string; time: string } | null
  onSelect: (date: string, time: string) => void
}

export function TimeSlotPicker({ availability, selected, onSelect }: TimeSlotPickerProps) {
  const [activeDate, setActiveDate] = useState(availability[0]?.date ?? '')
  const activeDay = availability.find((day) => day.date === activeDate)

  if (availability.length === 0) {
    return <p className="time-slot-empty">This doctor has no upcoming availability.</p>
  }

  return (
    <div className="time-slot-picker">
      <div className="time-slot-days" role="tablist" aria-label="Select a date">
        {availability.map((day) => (
          <button
            key={day.date}
            type="button"
            role="tab"
            aria-selected={day.date === activeDate}
            className={`time-slot-day ${day.date === activeDate ? 'is-active' : ''}`}
            onClick={() => setActiveDate(day.date)}
          >
            {formatDateLabel(day.date)}
          </button>
        ))}
      </div>

      <div className="time-slot-grid">
        {activeDay?.slots.map(({ time, available }) => {
          const isSelected = selected?.date === activeDate && selected?.time === time
          return (
            <button
              key={time}
              type="button"
              disabled={!available}
              className={`time-slot-btn ${isSelected ? 'is-selected' : ''}`}
              onClick={() => onSelect(activeDate, time)}
            >
              {time}
            </button>
          )
        })}
      </div>
    </div>
  )
}
