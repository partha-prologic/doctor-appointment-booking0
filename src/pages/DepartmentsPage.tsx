import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api/client'
import type { Department } from '../types'
import { DepartmentCard } from '../components/DepartmentCard'
import { EmptyState } from '../components/EmptyState'
import './DepartmentsPage.css'

export function DepartmentsPage() {
  const [departments, setDepartments] = useState<Department[] | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    api
      .getDepartments()
      .then(setDepartments)
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load departments'))
  }, [])

  return (
    <div className="container departments-page">
      <div className="departments-intro">
        <h1>Browse by department</h1>
        <p>Choose a specialty to see available doctors and book an appointment.</p>
      </div>

      {error && <EmptyState icon="⚠️" title="Couldn't load departments" description={error} />}

      {!error && departments && (
        <div className="departments-grid">
          {departments.map((dept) => (
            <DepartmentCard
              key={dept.name}
              name={dept.name}
              description={dept.description}
              color={dept.color}
              doctorCount={dept.doctorCount}
            />
          ))}
        </div>
      )}

      <div className="departments-all-link">
        <Link to="/doctors" className="btn btn-secondary">
          Or browse all doctors →
        </Link>
      </div>
    </div>
  )
}
