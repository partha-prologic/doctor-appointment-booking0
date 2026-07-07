import { fromNodeHeaders } from 'better-auth/node'
import { auth } from '../auth.js'

/**
 * Express middleware that requires a valid Better Auth session. On success it
 * attaches `req.user` and `req.session`; otherwise it responds with 401.
 */
export async function requireAuth(req, res, next) {
  try {
    const session = await auth.api.getSession({ headers: fromNodeHeaders(req.headers) })
    if (!session) {
      return res.status(401).json({ error: 'You must be signed in to do that.' })
    }
    req.user = session.user
    req.session = session.session
    next()
  } catch (err) {
    next(err)
  }
}

/**
 * Ensures a patient profile row exists for the given authenticated user and
 * returns it. patients.id mirrors the Better Auth user id (1:1).
 */
export async function ensurePatient(client, user) {
  const { rows } = await client.query(
    `INSERT INTO patients (id, name)
     VALUES ($1, $2)
     ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name
     RETURNING *`,
    [user.id, user.name],
  )
  return rows[0]
}
