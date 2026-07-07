import type {
  BookAppointmentInput,
  BookAppointmentResult,
  CancelAppointmentResult,
  DayAvailability,
  Department,
  Doctor,
  PatientLookupResult,
} from '../types'

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`/api${path}`, {
    credentials: 'include',
    ...options,
    headers: { 'Content-Type': 'application/json', ...options?.headers },
  })
  const data = await res.json().catch(() => null)
  if (!res.ok) {
    throw new Error(data?.error ?? `Request failed (${res.status})`)
  }
  return data as T
}

export const api = {
  getDepartments: () => request<Department[]>('/departments'),

  getDoctors: (params: Record<string, string> = {}) => {
    const query = new URLSearchParams(params).toString()
    return request<Doctor[]>(`/doctors${query ? `?${query}` : ''}`)
  },

  getDoctor: (id: string) => request<Doctor>(`/doctors/${id}`),

  getDoctorAvailability: (id: string) =>
    request<{ availability: DayAvailability[] }>(`/doctors/${id}/availability`),

  getMe: () => request<PatientLookupResult>('/patients/me'),

  bookAppointment: (input: BookAppointmentInput) =>
    request<BookAppointmentResult>('/appointments', {
      method: 'POST',
      body: JSON.stringify(input),
    }),

  cancelAppointment: (id: string) =>
    request<CancelAppointmentResult>(`/appointments/${id}/cancel`, {
      method: 'POST',
    }),
}
