import { Router } from 'express'
import { pool } from '../db.js'
import { buildAvailability, withBookingStatus } from '../lib/availability.js'

const router = Router()

function toDoctorSummary(row) {
  return {
    id: row.id,
    name: row.name,
    specialization: row.specialization,
    qualifications: row.qualifications,
    experienceYears: row.experience_years,
    rating: Number(row.rating),
    reviewCount: row.review_count,
    location: row.location,
    bio: row.bio,
    consultationFee: Number(row.consultation_fee),
  }
}

router.get('/', async (req, res) => {
  const { specialization, q } = req.query
  const conditions = []
  const params = []

  if (specialization) {
    params.push(specialization)
    conditions.push(`specialization = $${params.length}`)
  }
  if (q) {
    params.push(`%${q}%`)
    conditions.push(`(name ILIKE $${params.length} OR specialization ILIKE $${params.length})`)
  }

  const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : ''
  const { rows } = await pool.query(`SELECT * FROM doctors ${where} ORDER BY name`, params)

  if (rows.length === 0) return res.json([])

  const doctorIds = rows.map((r) => r.id)
  const { rows: bookedRows } = await pool.query(
    `SELECT doctor_id, date, time FROM appointments WHERE doctor_id = ANY($1) AND status = 'upcoming'`,
    [doctorIds],
  )

  const bookedByDoctor = new Map()
  for (const b of bookedRows) {
    if (!bookedByDoctor.has(b.doctor_id)) bookedByDoctor.set(b.doctor_id, new Set())
    bookedByDoctor.get(b.doctor_id).add(`${b.date}|${b.time}`)
  }

  const doctors = rows.map((row) => {
    const availability = buildAvailability(row.schedule_seed, row.schedule_days)
    const booked = bookedByDoctor.get(row.id) ?? new Set()
    const nextAvailableDate =
      availability.find((day) => day.slots.some((time) => !booked.has(`${day.date}|${time}`)))
        ?.date ?? null

    return { ...toDoctorSummary(row), nextAvailableDate }
  })

  res.json(doctors)
})

router.get('/:id', async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM doctors WHERE id = $1', [req.params.id])
  if (rows.length === 0) return res.status(404).json({ error: 'Doctor not found' })
  res.json(toDoctorSummary(rows[0]))
})

router.get('/:id/availability', async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM doctors WHERE id = $1', [req.params.id])
  if (rows.length === 0) return res.status(404).json({ error: 'Doctor not found' })

  const doctor = rows[0]
  const { rows: bookedRows } = await pool.query(
    `SELECT date, time FROM appointments WHERE doctor_id = $1 AND status = 'upcoming'`,
    [doctor.id],
  )
  const bookedSlotSet = new Set(bookedRows.map((b) => `${b.date}|${b.time}`))
  const availability = buildAvailability(doctor.schedule_seed, doctor.schedule_days)

  res.json({ availability: withBookingStatus(availability, bookedSlotSet) })
})

export default router
