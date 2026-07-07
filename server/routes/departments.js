import { Router } from 'express'
import { pool } from '../db.js'

const router = Router()

function toDepartment(row) {
  return {
    name: row.name,
    description: row.description,
    color: row.color,
    doctorCount: Number(row.doctor_count),
  }
}

router.get('/', async (req, res) => {
  const { rows } = await pool.query(
    `SELECT d.name, d.description, d.color, COUNT(doc.id) AS doctor_count
     FROM departments d
     LEFT JOIN doctors doc ON doc.specialization = d.name
     GROUP BY d.name, d.description, d.color, d.sort_order
     ORDER BY d.sort_order`,
  )
  res.json(rows.map(toDepartment))
})

export default router
