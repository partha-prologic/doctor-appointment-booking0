import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { api } from '../api/client'
import type { Department, Doctor } from '../types'
import { DoctorCard } from '../components/DoctorCard'
import { SearchFilters } from '../components/SearchFilters'
import { EmptyState } from '../components/EmptyState'
import './DoctorSearchPage.css'

export function DoctorSearchPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const [activeSpecialization, setActiveSpecialization] = useState<string | null>(
    searchParams.get('specialization'),
  )
  const [doctors, setDoctors] = useState<Doctor[] | null>(null)
  const [departments, setDepartments] = useState<Department[]>([])
  const [error, setError] = useState('')

  useEffect(() => {
    setActiveSpecialization(searchParams.get('specialization'))
  }, [searchParams])

  useEffect(() => {
    Promise.all([api.getDoctors(), api.getDepartments()])
      .then(([doctorsResult, departmentsResult]) => {
        setDoctors(doctorsResult)
        setDepartments(departmentsResult)
      })
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load doctors'))
  }, [])

  function handleSpecializationChange(value: string | null) {
    setActiveSpecialization(value)
    setSearchParams(value ? { specialization: value } : {})
  }

  const filteredDoctors = useMemo(() => {
    if (!doctors) return []
    const normalizedQuery = query.trim().toLowerCase()

    return doctors.filter((doctor) => {
      const matchesSpecialization =
        !activeSpecialization || doctor.specialization === activeSpecialization

      const matchesQuery =
        !normalizedQuery ||
        doctor.name.toLowerCase().includes(normalizedQuery) ||
        doctor.specialization.toLowerCase().includes(normalizedQuery)

      return matchesSpecialization && matchesQuery
    })
  }, [doctors, query, activeSpecialization])

  return (
    <div className="container doctor-search-page">
      <Link to="/" className="doctor-search-back">
        ← All departments
      </Link>

      <div className="doctor-search-intro">
        <h1>Find your doctor</h1>
        <p>Search by name or specialization and book an appointment in minutes.</p>
      </div>

      <SearchFilters
        query={query}
        onQueryChange={setQuery}
        specializations={departments.map((dept) => dept.name)}
        activeSpecialization={activeSpecialization}
        onSpecializationChange={handleSpecializationChange}
      />

      {error && <EmptyState icon="⚠️" title="Couldn't load doctors" description={error} />}

      {!error && doctors && filteredDoctors.length > 0 && (
        <div className="doctor-grid">
          {filteredDoctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>
      )}

      {!error && doctors && filteredDoctors.length === 0 && (
        <EmptyState
          icon="🔍"
          title="No doctors found"
          description="Try a different search term or clear the specialization filter."
        />
      )}
    </div>
  )
}
