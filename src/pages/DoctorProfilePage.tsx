import { useEffect, useState } from 'react'
import { Link, Navigate, useLocation, useNavigate, useParams } from 'react-router-dom'
import { api } from '../api/client'
import { useSession } from '../lib/auth-client'
import { formatDateLong } from '../lib/format'
import type { DayAvailability, Doctor } from '../types'
import { Avatar } from '../components/Avatar'
import { Badge } from '../components/Badge'
import { RatingStars } from '../components/RatingStars'
import { TimeSlotPicker } from '../components/TimeSlotPicker'
import { BookingForm, type BookingFormValues } from '../components/BookingForm'
import { Modal } from '../components/Modal'
import './DoctorProfilePage.css'

export function DoctorProfilePage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const location = useLocation()
  const { data: session } = useSession()

  const [doctor, setDoctor] = useState<Doctor | null>(null)
  const [availability, setAvailability] = useState<DayAvailability[]>([])
  const [notFound, setNotFound] = useState(false)

  const [selected, setSelected] = useState<{ date: string; time: string } | null>(null)
  const [bookingError, setBookingError] = useState('')
  const [confirmedAppointment, setConfirmedAppointment] = useState<{
    date: string
    time: string
  } | null>(null)

  useEffect(() => {
    if (!id) return
    Promise.all([api.getDoctor(id), api.getDoctorAvailability(id)])
      .then(([doctorResult, availabilityResult]) => {
        setDoctor(doctorResult)
        setAvailability(availabilityResult.availability)
      })
      .catch(() => setNotFound(true))
  }, [id])

  if (notFound) {
    return <Navigate to="/not-found" replace />
  }

  if (!doctor) {
    return null
  }

  function handleSelectSlot(date: string, time: string) {
    setBookingError('')
    // Booking requires an account — send guests to sign in and bring them back.
    if (!session) {
      navigate('/login', { state: { from: location.pathname } })
      return
    }
    setSelected({ date, time })
  }

  async function handleSubmit(values: BookingFormValues) {
    if (!selected || !doctor) return

    try {
      await api.bookAppointment({
        doctorId: doctor.id,
        date: selected.date,
        time: selected.time,
        reason: values.reason,
      })
      setConfirmedAppointment({ ...selected })
      setSelected(null)
      const refreshed = await api.getDoctorAvailability(doctor.id)
      setAvailability(refreshed.availability)
    } catch (err) {
      setBookingError(err instanceof Error ? err.message : 'Could not book this slot.')
      setSelected(null)
    }
  }

  return (
    <div className="container doctor-profile-page">
      <Link to="/doctors" className="doctor-profile-back">
        ← Back to doctors
      </Link>

      <div className="doctor-profile-header">
        <Avatar name={doctor.name} size="lg" />
        <div className="doctor-profile-heading">
          <h1>{doctor.name}</h1>
          <div className="doctor-profile-tags">
            <Badge tone="primary">{doctor.specialization}</Badge>
            <span className="doctor-profile-qualifications">{doctor.qualifications}</span>
          </div>
          <div className="doctor-profile-meta">
            <RatingStars rating={doctor.rating} reviewCount={doctor.reviewCount} />
            <span>·</span>
            <span>{doctor.experienceYears} yrs experience</span>
            <span>·</span>
            <span>₹{doctor.consultationFee} fee</span>
          </div>
          <p className="doctor-profile-location">📍 {doctor.location}</p>
        </div>
      </div>

      <section className="doctor-profile-section">
        <h2>About</h2>
        <p className="doctor-profile-bio">{doctor.bio}</p>
      </section>

      <section className="doctor-profile-section">
        <h2>Book an appointment</h2>
        {bookingError && <p className="doctor-profile-error">{bookingError}</p>}
        <TimeSlotPicker availability={availability} selected={selected} onSelect={handleSelectSlot} />
      </section>

      {selected && (
        <Modal title="Confirm your appointment" onClose={() => setSelected(null)}>
          <p className="doctor-profile-modal-summary">
            {doctor.name} · {formatDateLong(selected.date)} at {selected.time}
          </p>
          <BookingForm onSubmit={handleSubmit} patientName={session?.user.name} />
        </Modal>
      )}

      {confirmedAppointment && (
        <Modal
          title="Appointment booked!"
          onClose={() => setConfirmedAppointment(null)}
          footer={
            <>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setConfirmedAppointment(null)}
              >
                Book another
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => navigate('/appointments')}
              >
                View my appointments
              </button>
            </>
          }
        >
          <p>
            Your appointment with <strong>{doctor.name}</strong> on{' '}
            <strong>{formatDateLong(confirmedAppointment.date)}</strong> at{' '}
            <strong>{confirmedAppointment.time}</strong> is confirmed.
          </p>
          <p className="doctor-profile-modal-summary">
            You can view or cancel it anytime under My Appointments.
          </p>
        </Modal>
      )}
    </div>
  )
}
