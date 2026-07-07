import { Router } from 'express'
import { randomUUID } from 'node:crypto'
import { pool } from '../db.js'
import { toAppointment, toNotification } from '../lib/mappers.js'
import { requireAuth, ensurePatient } from '../lib/require-auth.js'

const router = Router()

router.post('/', requireAuth, async (req, res) => {
  const { doctorId, date, time, reason } = req.body ?? {}

  if (!doctorId || !date || !time) {
    return res.status(400).json({ error: 'doctorId, date and time are required' })
  }

  const client = await pool.connect()
  try {
    await client.query('BEGIN')

    const doctorResult = await client.query('SELECT * FROM doctors WHERE id = $1', [doctorId])
    if (doctorResult.rows.length === 0) {
      await client.query('ROLLBACK')
      return res.status(404).json({ error: 'Doctor not found' })
    }
    const doctor = doctorResult.rows[0]

    const patient = await ensurePatient(client, req.user)

    let appointmentRow
    try {
      const id = randomUUID()
      const insertResult = await client.query(
        `INSERT INTO appointments (id, doctor_id, patient_id, date, time, reason)
         VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
        [id, doctorId, patient.id, date, time, (reason ?? '').trim()],
      )
      appointmentRow = insertResult.rows[0]
    } catch (err) {
      if (err.code === '23505') {
        await client.query('ROLLBACK')
        return res
          .status(409)
          .json({ error: 'This slot has just been booked. Please choose another time.' })
      }
      throw err
    }

    const notificationId = randomUUID()
    const message = `Your appointment with ${doctor.name} on ${date} at ${time} is confirmed.`
    const notificationResult = await client.query(
      `INSERT INTO notifications (id, patient_id, appointment_id, type, message)
       VALUES ($1, $2, $3, 'booking_confirmed', $4) RETURNING *`,
      [notificationId, patient.id, appointmentRow.id, message],
    )

    await client.query('COMMIT')

    res.status(201).json({
      appointment: toAppointment({
        ...appointmentRow,
        doctor_name: doctor.name,
        specialization: doctor.specialization,
      }),
      patient: { id: patient.id, name: patient.name },
      notification: toNotification(notificationResult.rows[0]),
    })
  } catch (err) {
    await client.query('ROLLBACK')
    throw err
  } finally {
    client.release()
  }
})

router.post('/:id/cancel', requireAuth, async (req, res) => {
  const client = await pool.connect()
  try {
    await client.query('BEGIN')

    const result = await client.query(
      `SELECT a.*, doc.name AS doctor_name, doc.specialization
       FROM appointments a JOIN doctors doc ON doc.id = a.doctor_id
       WHERE a.id = $1`,
      [req.params.id],
    )
    if (result.rows.length === 0) {
      await client.query('ROLLBACK')
      return res.status(404).json({ error: 'Appointment not found' })
    }
    const appointment = result.rows[0]

    if (appointment.patient_id !== req.user.id) {
      await client.query('ROLLBACK')
      return res.status(403).json({ error: 'This appointment does not belong to you.' })
    }

    if (appointment.status === 'cancelled') {
      await client.query('ROLLBACK')
      return res.json({ appointment: toAppointment(appointment), notification: null })
    }

    const updateResult = await client.query(
      `UPDATE appointments SET status = 'cancelled', cancelled_at = now() WHERE id = $1 RETURNING *`,
      [appointment.id],
    )

    const notificationId = randomUUID()
    const message = `Your appointment with ${appointment.doctor_name} on ${appointment.date} at ${appointment.time} has been cancelled.`
    const notificationResult = await client.query(
      `INSERT INTO notifications (id, patient_id, appointment_id, type, message)
       VALUES ($1, $2, $3, 'appointment_cancelled', $4) RETURNING *`,
      [notificationId, appointment.patient_id, appointment.id, message],
    )

    await client.query('COMMIT')

    res.json({
      appointment: toAppointment({
        ...updateResult.rows[0],
        doctor_name: appointment.doctor_name,
        specialization: appointment.specialization,
      }),
      notification: toNotification(notificationResult.rows[0]),
    })
  } catch (err) {
    await client.query('ROLLBACK')
    throw err
  } finally {
    client.release()
  }
})

export default router
