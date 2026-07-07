import { getAvatarColor, getInitials } from '../lib/format'
import './Avatar.css'

interface AvatarProps {
  name: string
  size?: 'sm' | 'md' | 'lg'
}

export function Avatar({ name, size = 'md' }: AvatarProps) {
  return (
    <div
      className={`avatar avatar-${size}`}
      style={{ backgroundColor: getAvatarColor(name) }}
      aria-hidden="true"
    >
      {getInitials(name)}
    </div>
  )
}
