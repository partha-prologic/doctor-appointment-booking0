import { Router } from 'express'
import { pool } from '../db.js'
import { toAppointment, toNotification } from '../lib/mappers.js'
import { requireAuth, ensurePatient } from '../lib/require-auth.js'

const router = Router()

// Returns the signed-in user's patient profile along with their appointments
// and notifications.
router.get('/me', requireAuth, async (req, res) => {
  const patient = await ensurePatient(pool, req.user)

  const { rows: appointmentRows } = await pool.query(
    `SELECT a.*, doc.name AS doctor_name, doc.specialization
     FROM appointments a
     JOIN doctors doc ON doc.id = a.doctor_id
     WHERE a.patient_id = $1
     ORDER BY a.created_at DESC`,
    [patient.id],
  )

  const { rows: notificationRows } = await pool.query(
    'SELECT * FROM notifications WHERE patient_id = $1 ORDER BY created_at DESC',
    [patient.id],
  )

  res.json({
    id: patient.id,
    name: patient.name,
    email: req.user.email,
    appointments: appointmentRows.map(toAppointment),
    notifications: notificationRows.map(toNotification),
  })
})

export default router
