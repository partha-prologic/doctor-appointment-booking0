import type { Appointment } from '../types'
import { formatDateLong } from '../lib/format'
import { Avatar } from './Avatar'
import { Badge } from './Badge'
import './AppointmentCard.css'

interface AppointmentCardProps {
  appointment: Appointment
  onCancel?: (appointment: Appointment) => void
}

export function AppointmentCard({ appointment, onCancel }: AppointmentCardProps) {
  const isCancelled = appointment.status === 'cancelled'

  return (
    <article className={`appointment-card ${isCancelled ? 'is-cancelled' : ''}`}>
      <Avatar name={appointment.doctorName} />

      <div className="appointment-card-body">
        <div className="appointment-card-top">
          <h3 className="appointment-card-name">{appointment.doctorName}</h3>
          <Badge tone={isCancelled ? 'danger' : 'success'}>
            {isCancelled ? 'Cancelled' : 'Upcoming'}
          </Badge>
        </div>
        <p className="appointment-card-specialization">{appointment.specialization}</p>
        <p className="appointment-card-datetime">
          {formatDateLong(appointment.date)} · {appointment.time}
        </p>
        {appointment.reason && (
          <p className="appointment-card-reason">Reason: {appointment.reason}</p>
        )}
      </div>

      {!isCancelled && onCancel && (
        <button
          type="button"
          className="btn btn-danger btn-sm appointment-card-cancel"
          onClick={() => onCancel(appointment)}
        >
          Cancel
        </button>
      )}
    </article>
  )
}
