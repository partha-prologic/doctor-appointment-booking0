import { Link } from 'react-router-dom'
import { DepartmentIcon } from './DepartmentIcon'
import './DepartmentCard.css'

interface DepartmentCardProps {
  name: string
  description: string
  color: string
  doctorCount: number
}

export function DepartmentCard({ name, description, color, doctorCount }: DepartmentCardProps) {
  return (
    <Link to={`/doctors?specialization=${encodeURIComponent(name)}`} className="department-card">
      <div className="department-card-icon" style={{ backgroundColor: color }}>
        <DepartmentIcon specialization={name} className="department-card-svg" />
      </div>
      <div className="department-card-body">
        <h3 className="department-card-name">{name}</h3>
        <p className="department-card-description">{description}</p>
        <span className="department-card-count">
          {doctorCount} doctor{doctorCount === 1 ? '' : 's'} available
        </span>
      </div>
    </Link>
  )
}
