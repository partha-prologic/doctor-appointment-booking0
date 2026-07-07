import express from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import 'dotenv/config'
import { toNodeHandler } from 'better-auth/node'
import { auth } from './auth.js'
import departmentsRouter from './routes/departments.js'
import doctorsRouter from './routes/doctors.js'
import patientsRouter from './routes/patients.js'
import appointmentsRouter from './routes/appointments.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const distPath = path.join(__dirname, '..', 'dist')

const app = express()

// Better Auth mounts its own routes under /api/auth. It must be registered
// before express.json() so it can read the raw request body itself.
app.all('/api/auth/*splat', toNodeHandler(auth))

app.use(express.json())

app.use('/api/departments', departmentsRouter)
app.use('/api/doctors', doctorsRouter)
app.use('/api/patients', patientsRouter)
app.use('/api/appointments', appointmentsRouter)

app.use(express.static(distPath))
app.get(/^(?!\/api\/).*/, (req, res) => {
  res.sendFile(path.join(distPath, 'index.html'))
})

app.use((err, req, res, _next) => {
  console.error(err)
  res.status(500).json({ error: 'Internal server error' })
})

const port = process.env.PORT || 3001
app.listen(port, () => {
  console.log(`Server listening on port ${port}`)
})
