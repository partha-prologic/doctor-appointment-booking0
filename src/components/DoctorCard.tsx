import { Link } from 'react-router-dom'
import type { Doctor } from '../types'
import { formatDateLabel } from '../lib/format'
import { Avatar } from './Avatar'
import { Badge } from './Badge'
import { RatingStars } from './RatingStars'
import './DoctorCard.css'

interface DoctorCardProps {
  doctor: Doctor
}

export function DoctorCard({ doctor }: DoctorCardProps) {
  return (
    <article className="doctor-card">
      <div className="doctor-card-header">
        <Avatar name={doctor.name} size="lg" />
        <div className="doctor-card-heading">
          <h3 className="doctor-card-name">{doctor.name}</h3>
          <Badge tone="primary">{doctor.specialization}</Badge>
        </div>
      </div>

      <dl className="doctor-card-meta">
        <div>
          <dt className="visually-hidden">Rating</dt>
          <dd>
            <RatingStars rating={doctor.rating} reviewCount={doctor.reviewCount} />
          </dd>
        </div>
        <div>
          <dt className="visually-hidden">Experience</dt>
          <dd>{doctor.experienceYears} yrs experience</dd>
        </div>
        <div>
          <dt className="visually-hidden">Location</dt>
          <dd className="doctor-card-location">{doctor.location}</dd>
        </div>
      </dl>

      <div className="doctor-card-footer">
        <div className="doctor-card-fee">
          <span className="doctor-card-fee-value">₹{doctor.consultationFee}</span>
          <span className="doctor-card-fee-label">consultation fee</span>
        </div>
        {doctor.nextAvailableDate ? (
          <span className="doctor-card-next">
            Next available: <strong>{formatDateLabel(doctor.nextAvailableDate)}</strong>
          </span>
        ) : (
          <span className="doctor-card-next doctor-card-next-none">
            No upcoming slots
          </span>
        )}
      </div>

      <Link to={`/doctors/${doctor.id}`} className="btn btn-primary btn-block">
        View Profile
      </Link>
    </article>
  )
}
