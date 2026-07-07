import { useCallback, useEffect, useState } from 'react'
import { api } from '../api/client'
import { useSession } from '../lib/auth-client'
import type { PatientLookupResult } from '../types'

/**
 * Loads the signed-in user's patient profile (appointments + notifications).
 * Reloads whenever the session changes, and exposes helpers to cancel an
 * appointment and refresh the data.
 */
export function usePatientData() {
  const { data: session, isPending: sessionPending } = useSession()
  const [patient, setPatient] = useState<PatientLookupResult | null>(null)
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle')
  const [error, setError] = useState('')

  const refresh = useCallback(async () => {
    if (!session) {
      setPatient(null)
      return
    }
    setStatus('loading')
    try {
      const result = await api.getMe()
      setPatient(result)
      setStatus('idle')
      setError('')
    } catch (err) {
      setPatient(null)
      setError(err instanceof Error ? err.message : 'Could not load your appointments')
      setStatus('error')
    }
  }, [session])

  useEffect(() => {
    if (!sessionPending) refresh()
  }, [sessionPending, refresh])

  const cancel = useCallback(
    async (appointmentId: string) => {
      await api.cancelAppointment(appointmentId)
      await refresh()
    },
    [refresh],
  )

  return { patient, status: sessionPending ? 'loading' : status, error, cancel, refresh }
}
