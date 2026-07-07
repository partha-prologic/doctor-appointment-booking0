import type { ReactElement } from 'react'

const ICON_PATHS: Record<string, ReactElement> = {
  Cardiologist: (
    <>
      <path d="M20.8 8.3a5.3 5.3 0 0 0-9.8-3 5.3 5.3 0 0 0-9.8 3c0 5.6 9.8 10.4 9.8 10.4s9.8-4.8 9.8-10.4Z" />
      <path d="M3 11h3.2l1.4-2.6 1.8 4.6 1.4-2.6H21" />
    </>
  ),
  Dermatologist: <path d="M12 2.5s6.5 7.8 6.5 12.3a6.5 6.5 0 1 1-13 0C5.5 10.3 12 2.5 12 2.5Z" />,
  Pediatrician: (
    <>
      <path d="M9.5 2h5" />
      <path d="M10.2 2v3.6L8 8.4V19a2.4 2.4 0 0 0 2.4 2.4h3.2A2.4 2.4 0 0 0 16 19V8.4l-2.2-2.8V2" />
      <path d="M8 12.6h8" />
    </>
  ),
  Orthopedic: (
    <>
      <circle cx="6" cy="6.2" r="2.4" />
      <circle cx="18" cy="17.8" r="2.4" />
      <path d="M7.7 7.9 16.3 16.1" strokeWidth="3.2" />
    </>
  ),
  Neurologist: (
    <>
      <path d="M9.5 3a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3h.7V3H9.5Z" />
      <path d="M14.5 3a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3h-.7V3h.7Z" />
    </>
  ),
  Dentist: (
    <path d="M12 2.2c-2.6 0-4.7 1.7-4.7 4.4 0 1.2.3 2.1.7 3.1.5 1.8.9 3.8 1.1 6.6.1 1.7.5 2.7 1.2 2.7.9 0 1.1-2.3 1.3-3.8.1-1 .5-1.7 1.4-1.7s1.3.7 1.4 1.7c.2 1.5.4 3.8 1.3 3.8.7 0 1.1-1 1.2-2.7.2-2.8.6-4.8 1.1-6.6.4-1 .7-1.9.7-3.1 0-2.7-2.1-4.4-4.7-4.4Z" />
  ),
  'General Physician': (
    <>
      <path d="M5.5 3.5v6a3.7 3.7 0 0 0 7.4 0v-6" />
      <path d="M9.2 9.5v2.7a5.3 5.3 0 0 0 10.6 0v-2" />
      <circle cx="19.5" cy="8.4" r="1.5" />
      <circle cx="9.2" cy="19.5" r="2.1" />
    </>
  ),
  Gynecologist: (
    <>
      <circle cx="12" cy="8.7" r="5" />
      <path d="M12 13.7v6.6" />
      <path d="M9 17.6h6" />
    </>
  ),
  'ENT Specialist': (
    <>
      <path d="M8.3 13.2A5.3 5.3 0 0 1 12.8 5a5.7 5.7 0 0 1 5.7 5.7c0 3.1-2.1 4.2-2.1 6.8a2.6 2.6 0 0 1-5.2 0" />
      <path d="M9.4 13.2a2.1 2.1 0 0 0 2.1 2.1" />
    </>
  ),
  Psychiatrist: (
    <>
      <path d="M8.7 3.3a6.2 6.2 0 0 0-6.2 6.2c0 2.6 1.4 4.1 2.1 5.2v3.1h8.2v-3.1c.7-1.1 2.1-2.6 2.1-5.2a6.2 6.2 0 0 0-6.2-6.2Z" />
      <path d="M8.7 21.7h3.1" />
      <path d="M9.2 8.4a2.1 2.1 0 1 1 2.1 2.1" />
    </>
  ),
}

interface DepartmentIconProps {
  specialization: string
  className?: string
}

export function DepartmentIcon({ specialization, className }: DepartmentIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {ICON_PATHS[specialization] ?? <circle cx="12" cy="12" r="7" />}
    </svg>
  )
}
