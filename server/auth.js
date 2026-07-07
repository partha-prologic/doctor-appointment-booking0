import { betterAuth } from 'better-auth'
import 'dotenv/config'
import { pool } from './db.js'

const trustedOrigins = (process.env.BETTER_AUTH_TRUSTED_ORIGINS ?? 'http://localhost:5173,http://localhost:3001')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean)

export const auth = betterAuth({
  database: pool,
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: process.env.BETTER_AUTH_URL || 'http://localhost:3001',
  basePath: '/api/auth',
  trustedOrigins,
  emailAndPassword: {
    enabled: true,
    // Small demo app: no email server wired up, so let people use the account
    // as soon as they register instead of gating on email verification.
    autoSignIn: true,
  },
})
