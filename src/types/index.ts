export interface TimeSlot {
  /** e.g. "09:00 AM" */
  time: string
  available: boolean
}

export interface DayAvailability {
  /** ISO date string, e.g. "2026-07-06" */
  date: string
  slots: TimeSlot[]
}

export interface Doctor {
  id: string
  name: string
  specialization: string
  qualifications: string
  experienceYears: number
  rating: number
  reviewCount: number
  location: string
  bio: string
  consultationFee: number
  /** Only present on the doctor list endpoint, not the single-doctor endpoint. */
  nextAvailableDate?: string | null
}

export interface Department {
  name: string
  description: string
  color: string
  doctorCount: number
}

export type AppointmentStatus = 'upcoming' | 'cancelled'

export interface Appointment {
  id: string
  doctorId: string
  doctorName: string
  specialization: string
  patientId: string
  date: string
  time: string
  reason: string
  status: AppointmentStatus
  createdAt: string
  cancelledAt?: string | null
}

export type NotificationType = 'booking_confirmed' | 'appointment_cancelled'

export interface Notification {
  id: string
  appointmentId: string
  type: NotificationType
  message: string
  createdAt: string
}

export interface Patient {
  id: string
  name: string
}

export interface PatientLookupResult {
  id: string
  name: string
  email: string
  appointments: Appointment[]
  notifications: Notification[]
}

export interface BookAppointmentInput {
  doctorId: string
  date: string
  time: string
  reason?: string
}

export interface BookAppointmentResult {
  appointment: Appointment
  patient: Patient
  notification: Notification
}

export interface CancelAppointmentResult {
  appointment: Appointment
  notification: Notification | null
}
