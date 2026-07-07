import { createAuthClient } from 'better-auth/react'

// No baseURL: the client talks to the current origin, and Vite proxies
// /api/auth to the Express server in dev (see vite.config.ts).
export const authClient = createAuthClient()

export const { signIn, signUp, signOut, useSession } = authClient
