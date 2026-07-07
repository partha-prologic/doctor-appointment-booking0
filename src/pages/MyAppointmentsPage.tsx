import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { usePatientData } from '../hooks/usePatientData'
import { signOut } from '../lib/auth-client'
import { formatDateLong, parseSlotDateTime } from '../lib/format'
import { AppointmentCard } from '../components/AppointmentCard'
import { EmptyState } from '../components/EmptyState'
import { Modal } from '../components/Modal'
import type { Appointment } from '../types'
import './MyAppointmentsPage.css'

export function MyAppointmentsPage() {
  const { patient, status, error, cancel } = usePatientData()
  const navigate = useNavigate()
  const [pendingCancel, setPendingCancel] = useState<Appointment | null>(null)

  const { upcoming, cancelled } = useMemo(() => {
    if (!patient) return { upcoming: [] as Appointment[], cancelled: [] as Appointment[] }
    const upcoming = patient.appointments
      .filter((a) => a.status === 'upcoming')
      .sort(
        (a, b) =>
          parseSlotDateTime(a.date, a.time).getTime() -
          parseSlotDateTime(b.date, b.time).getTime(),
      )
    const cancelledList = patient.appointments
      .filter((a) => a.status === 'cancelled')
      .sort(
        (a, b) =>
          parseSlotDateTime(b.date, b.time).getTime() -
          parseSlotDateTime(a.date, a.time).getTime(),
      )
    return { upcoming, cancelled: cancelledList }
  }, [patient])

  async function handleConfirmCancel() {
    if (!pendingCancel) return
    await cancel(pendingCancel.id)
    setPendingCancel(null)
  }

  async function handleSignOut() {
    await signOut()
    navigate('/')
  }

  if (!patient) {
    return (
      <div className="container appointments-page">
        <h1>My Appointments</h1>
        <p className="appointments-lookup-intro">
          {status === 'loading' ? 'Loading your appointments…' : error || 'No appointments to show.'}
        </p>
      </div>
    )
  }

  return (
    <div className="container appointments-page">
      <div className="appointments-page-header">
        <div>
          <h1>My Appointments</h1>
          <p className="appointments-patient-line">
            {patient.name} · {patient.email}
          </p>
        </div>
        <button type="button" className="btn btn-secondary btn-sm" onClick={handleSignOut}>
          Sign out
        </button>
      </div>

      {upcoming.length > 0 ? (
        <div className="appointments-list">
          {upcoming.map((appointment) => (
            <AppointmentCard
              key={appointment.id}
              appointment={appointment}
              onCancel={setPendingCancel}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          icon="📅"
          title="No upcoming appointments"
          description="You haven't booked any appointments yet."
          action={
            <Link to="/" className="btn btn-primary">
              Find a doctor
            </Link>
          }
        />
      )}

      {cancelled.length > 0 && (
        <section className="appointments-section">
          <h2>Cancelled</h2>
          <div className="appointments-list">
            {cancelled.map((appointment) => (
              <AppointmentCard key={appointment.id} appointment={appointment} />
            ))}
          </div>
        </section>
      )}

      {patient.notifications.length > 0 && (
        <section className="appointments-section">
          <h2>Notifications</h2>
          <ul className="notifications-list">
            {patient.notifications.map((notification) => (
              <li key={notification.id} className="notification-item">
                <p className="notification-message">{notification.message}</p>
                <p className="notification-time">
                  {new Date(notification.createdAt).toLocaleString(undefined, {
                    dateStyle: 'medium',
                    timeStyle: 'short',
                  })}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {pendingCancel && (
        <Modal
          title="Cancel appointment?"
          onClose={() => setPendingCancel(null)}
          footer={
            <>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setPendingCancel(null)}
              >
                Keep appointment
              </button>
              <button type="button" className="btn btn-danger" onClick={handleConfirmCancel}>
                Yes, cancel it
              </button>
            </>
          }
        >
          <p>
            Are you sure you want to cancel your appointment with{' '}
            <strong>{pendingCancel.doctorName}</strong> on{' '}
            <strong>{formatDateLong(pendingCancel.date)}</strong> at{' '}
            <strong>{pendingCancel.time}</strong>?
          </p>
        </Modal>
      )}
    </div>
  )
}
