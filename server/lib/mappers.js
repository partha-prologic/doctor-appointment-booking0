export function toAppointment(row) {
  return {
    id: row.id,
    doctorId: row.doctor_id,
    doctorName: row.doctor_name,
    specialization: row.specialization,
    date: row.date,
    time: row.time,
    patientId: row.patient_id,
    reason: row.reason,
    status: row.status,
    createdAt: row.created_at,
    cancelledAt: row.cancelled_at,
  }
}

export function toNotification(row) {
  return {
    id: row.id,
    appointmentId: row.appointment_id,
    type: row.type,
    message: row.message,
    createdAt: row.created_at,
  }
}
