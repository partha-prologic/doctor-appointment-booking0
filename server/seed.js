import { pool } from './db.js'

const departments = [
  {
    name: 'Cardiologist',
    description: 'Heart health, blood pressure, and cardiovascular care.',
    color: '#ef4444',
    sortOrder: 0,
  },
  {
    name: 'Dermatologist',
    description: 'Skin, hair, and nail conditions and treatments.',
    color: '#f97316',
    sortOrder: 1,
  },
  {
    name: 'Pediatrician',
    description: 'Health care for infants, children, and teens.',
    color: '#eab308',
    sortOrder: 2,
  },
  {
    name: 'Orthopedic',
    description: 'Bones, joints, muscles, and sports injuries.',
    color: '#64748b',
    sortOrder: 3,
  },
  {
    name: 'Neurologist',
    description: 'Brain, spine, and nervous system disorders.',
    color: '#8b5cf6',
    sortOrder: 4,
  },
  {
    name: 'Dentist',
    description: 'Teeth, gums, and overall oral health.',
    color: '#06b6d4',
    sortOrder: 5,
  },
  {
    name: 'General Physician',
    description: 'Everyday illnesses, checkups, and preventive care.',
    color: '#2563eb',
    sortOrder: 6,
  },
  {
    name: 'Gynecologist',
    description: "Women's health, pregnancy, and reproductive care.",
    color: '#ec4899',
    sortOrder: 7,
  },
  {
    name: 'ENT Specialist',
    description: 'Ear, nose, and throat conditions.',
    color: '#14b8a6',
    sortOrder: 8,
  },
  {
    name: 'Psychiatrist',
    description: 'Mental health, stress, and emotional well-being.',
    color: '#6366f1',
    sortOrder: 9,
  },
]

const doctors = [
  {
    id: 'doc-1',
    name: 'Dr. Ananya Sharma',
    specialization: 'Cardiologist',
    qualifications: 'MBBS, MD (Cardiology)',
    experienceYears: 12,
    rating: 4.8,
    reviewCount: 214,
    location: 'Green Valley Medical Center, Sector 12',
    bio: 'Dr. Sharma specializes in interventional cardiology and preventive heart care, with over a decade of experience treating complex cardiac conditions.',
    consultationFee: 800,
    scheduleSeed: 1,
    scheduleDays: 7,
  },
  {
    id: 'doc-2',
    name: 'Dr. Rohan Mehta',
    specialization: 'Dermatologist',
    qualifications: 'MBBS, MD (Dermatology)',
    experienceYears: 8,
    rating: 4.6,
    reviewCount: 156,
    location: 'Skinlite Clinic, MG Road',
    bio: 'Dr. Mehta focuses on clinical and cosmetic dermatology, including acne treatment, skin allergies, and laser procedures.',
    consultationFee: 600,
    scheduleSeed: 2,
    scheduleDays: 7,
  },
  {
    id: 'doc-3',
    name: 'Dr. Priya Nair',
    specialization: 'Pediatrician',
    qualifications: 'MBBS, MD (Pediatrics)',
    experienceYears: 15,
    rating: 4.9,
    reviewCount: 302,
    location: 'Little Stars Children Hospital',
    bio: 'Dr. Nair has spent 15 years caring for infants, children, and adolescents, with a special interest in childhood nutrition and immunization.',
    consultationFee: 500,
    scheduleSeed: 3,
    scheduleDays: 7,
  },
  {
    id: 'doc-4',
    name: 'Dr. Vikram Singh',
    specialization: 'Orthopedic',
    qualifications: 'MBBS, MS (Orthopedics)',
    experienceYears: 18,
    rating: 4.7,
    reviewCount: 189,
    location: 'Bone & Joint Institute, Ring Road',
    bio: 'Dr. Singh is an orthopedic surgeon specializing in sports injuries, joint replacement, and spine care.',
    consultationFee: 900,
    scheduleSeed: 4,
    scheduleDays: 7,
  },
  {
    id: 'doc-5',
    name: 'Dr. Kavita Iyer',
    specialization: 'Neurologist',
    qualifications: 'MBBS, DM (Neurology)',
    experienceYears: 10,
    rating: 4.5,
    reviewCount: 98,
    location: 'NeuroCare Hospital, Lake View Road',
    bio: 'Dr. Iyer treats a wide range of neurological disorders including migraines, epilepsy, and stroke rehabilitation.',
    consultationFee: 1000,
    scheduleSeed: 5,
    scheduleDays: 7,
  },
  {
    id: 'doc-6',
    name: 'Dr. Arjun Kapoor',
    specialization: 'Dentist',
    qualifications: 'BDS, MDS (Orthodontics)',
    experienceYears: 6,
    rating: 4.4,
    reviewCount: 121,
    location: 'Smile Studio Dental Clinic',
    bio: 'Dr. Kapoor provides comprehensive dental care with a focus on orthodontics, cosmetic dentistry, and painless procedures.',
    consultationFee: 400,
    scheduleSeed: 6,
    scheduleDays: 7,
  },
  {
    id: 'doc-7',
    name: 'Dr. Meera Joshi',
    specialization: 'General Physician',
    qualifications: 'MBBS, MD (Internal Medicine)',
    experienceYears: 20,
    rating: 4.9,
    reviewCount: 410,
    location: 'City Care Clinic, Main Street',
    bio: 'Dr. Joshi is a trusted general physician with two decades of experience in diagnosing and managing everyday health concerns.',
    consultationFee: 400,
    scheduleSeed: 0,
    scheduleDays: 7,
  },
  {
    id: 'doc-8',
    name: 'Dr. Neha Desai',
    specialization: 'Gynecologist',
    qualifications: 'MBBS, MS (Obstetrics & Gynecology)',
    experienceYears: 14,
    rating: 4.8,
    reviewCount: 267,
    location: "Women's Wellness Center, Park Avenue",
    bio: 'Dr. Desai specializes in women’s health, prenatal care, and minimally invasive gynecological procedures.',
    consultationFee: 700,
    scheduleSeed: 1,
    scheduleDays: 6,
  },
  {
    id: 'doc-9',
    name: 'Dr. Sanjay Rao',
    specialization: 'ENT Specialist',
    qualifications: 'MBBS, MS (ENT)',
    experienceYears: 11,
    rating: 4.6,
    reviewCount: 143,
    location: 'Hear Well ENT Clinic',
    bio: 'Dr. Rao treats ear, nose, and throat conditions, including sinus disorders, hearing loss, and voice care.',
    consultationFee: 550,
    scheduleSeed: 3,
    scheduleDays: 6,
  },
  {
    id: 'doc-10',
    name: 'Dr. Isha Kulkarni',
    specialization: 'Psychiatrist',
    qualifications: 'MBBS, MD (Psychiatry)',
    experienceYears: 9,
    rating: 4.7,
    reviewCount: 176,
    location: 'MindSpace Wellness Center',
    bio: 'Dr. Kulkarni provides compassionate mental health care for anxiety, depression, and stress-related conditions.',
    consultationFee: 750,
    scheduleSeed: 5,
    scheduleDays: 6,
  },
]

async function seed() {
  for (const d of departments) {
    await pool.query(
      `INSERT INTO departments (name, description, color, sort_order)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (name) DO UPDATE SET
         description = EXCLUDED.description,
         color = EXCLUDED.color,
         sort_order = EXCLUDED.sort_order`,
      [d.name, d.description, d.color, d.sortOrder],
    )
  }
  console.log(`Seeded ${departments.length} departments`)

  for (const doc of doctors) {
    await pool.query(
      `INSERT INTO doctors (
         id, name, specialization, qualifications, experience_years, rating,
         review_count, location, bio, consultation_fee, schedule_seed, schedule_days
       ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
       ON CONFLICT (id) DO UPDATE SET
         name = EXCLUDED.name,
         specialization = EXCLUDED.specialization,
         qualifications = EXCLUDED.qualifications,
         experience_years = EXCLUDED.experience_years,
         rating = EXCLUDED.rating,
         review_count = EXCLUDED.review_count,
         location = EXCLUDED.location,
         bio = EXCLUDED.bio,
         consultation_fee = EXCLUDED.consultation_fee,
         schedule_seed = EXCLUDED.schedule_seed,
         schedule_days = EXCLUDED.schedule_days`,
      [
        doc.id,
        doc.name,
        doc.specialization,
        doc.qualifications,
        doc.experienceYears,
        doc.rating,
        doc.reviewCount,
        doc.location,
        doc.bio,
        doc.consultationFee,
        doc.scheduleSeed,
        doc.scheduleDays,
      ],
    )
  }
  console.log(`Seeded ${doctors.length} doctors`)

  await pool.end()
}

seed().catch((err) => {
  console.error('Seed failed:', err)
  process.exit(1)
})
