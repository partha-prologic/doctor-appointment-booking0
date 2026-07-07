import { useState, type FormEvent } from 'react'
import './BookingForm.css'

export interface BookingFormValues {
  reason: string
}

interface BookingFormProps {
  onSubmit: (values: BookingFormValues) => void
  submitLabel?: string
  disabled?: boolean
  patientName?: string
}

export function BookingForm({
  onSubmit,
  submitLabel = 'Confirm Booking',
  disabled,
  patientName,
}: BookingFormProps) {
  const [reason, setReason] = useState('')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    onSubmit({ reason })
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit} noValidate>
      {patientName && (
        <p className="booking-form-found">
          Booking as <strong>{patientName}</strong>
        </p>
      )}

      <div className="booking-form-field">
        <label htmlFor="reason">Reason for visit (optional)</label>
        <textarea
          id="reason"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="Briefly describe your symptoms or reason for the visit"
          rows={3}
        />
      </div>

      <button type="submit" className="btn btn-primary btn-block" disabled={disabled}>
        {submitLabel}
      </button>
    </form>
  )
}
