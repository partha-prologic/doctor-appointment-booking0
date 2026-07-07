CREATE TABLE IF NOT EXISTS departments (
  name TEXT PRIMARY KEY,
  description TEXT NOT NULL,
  color TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0
);

-- schedule_seed/schedule_days drive a deterministic per-doctor availability
-- schedule computed on request (server/lib/availability.js), instead of
-- persisting every individual slot as a row.
CREATE TABLE IF NOT EXISTS doctors (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  specialization TEXT NOT NULL REFERENCES departments(name) ON DELETE RESTRICT,
  qualifications TEXT NOT NULL,
  experience_years INTEGER NOT NULL DEFAULT 0,
  rating NUMERIC(2, 1) NOT NULL DEFAULT 0,
  review_count INTEGER NOT NULL DEFAULT 0,
  location TEXT NOT NULL,
  bio TEXT NOT NULL DEFAULT '',
  consultation_fee NUMERIC(6, 2) NOT NULL DEFAULT 0,
  schedule_seed INTEGER NOT NULL DEFAULT 0,
  schedule_days INTEGER NOT NULL DEFAULT 7
);

CREATE INDEX IF NOT EXISTS doctors_specialization_idx ON doctors(specialization);

-- ---------------------------------------------------------------------------
-- Better Auth core tables. Column names are camelCase (quoted) to match the
-- identifiers Better Auth expects; see server/auth.js. Do not rename columns
-- here without updating the Better Auth config.
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS "user" (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  "emailVerified" BOOLEAN NOT NULL DEFAULT false,
  image TEXT,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS "session" (
  id TEXT PRIMARY KEY,
  "expiresAt" TIMESTAMPTZ NOT NULL,
  token TEXT NOT NULL UNIQUE,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
  "ipAddress" TEXT,
  "userAgent" TEXT,
  "userId" TEXT NOT NULL REFERENCES "user"(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS session_user_id_idx ON "session"("userId");

CREATE TABLE IF NOT EXISTS "account" (
  id TEXT PRIMARY KEY,
  "accountId" TEXT NOT NULL,
  "providerId" TEXT NOT NULL,
  "userId" TEXT NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
  "accessToken" TEXT,
  "refreshToken" TEXT,
  "idToken" TEXT,
  "accessTokenExpiresAt" TIMESTAMPTZ,
  "refreshTokenExpiresAt" TIMESTAMPTZ,
  scope TEXT,
  password TEXT,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS account_user_id_idx ON "account"("userId");

CREATE TABLE IF NOT EXISTS "verification" (
  id TEXT PRIMARY KEY,
  identifier TEXT NOT NULL,
  value TEXT NOT NULL,
  "expiresAt" TIMESTAMPTZ NOT NULL,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS verification_identifier_idx ON "verification"(identifier);

-- ---------------------------------------------------------------------------
-- Application tables. A patient is a 1:1 profile for an authenticated user:
-- patients.id IS the Better Auth user id. Appointments and notifications are
-- scoped to a patient (and therefore to the logged-in user).
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS patients (
  id TEXT PRIMARY KEY REFERENCES "user"(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS appointments (
  id TEXT PRIMARY KEY,
  doctor_id TEXT NOT NULL REFERENCES doctors(id) ON DELETE CASCADE,
  patient_id TEXT NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
  date TEXT NOT NULL,
  time TEXT NOT NULL,
  reason TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'upcoming' CHECK (status IN ('upcoming', 'cancelled')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  cancelled_at TIMESTAMPTZ
);

-- Partial index (not a plain UNIQUE): cancelled appointments are kept as rows
-- for patient history, so a plain UNIQUE(doctor_id, date, time) would
-- permanently block rebooking a slot after a cancellation. Scoping to
-- WHERE status = 'upcoming' means only one upcoming appointment can hold a
-- slot, while any number of cancelled rows for that same slot coexist freely.
CREATE UNIQUE INDEX IF NOT EXISTS appointments_doctor_slot_upcoming_idx
  ON appointments(doctor_id, date, time)
  WHERE status = 'upcoming';

CREATE INDEX IF NOT EXISTS appointments_patient_id_idx ON appointments(patient_id);

CREATE TABLE IF NOT EXISTS notifications (
  id TEXT PRIMARY KEY,
  patient_id TEXT NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
  appointment_id TEXT NOT NULL REFERENCES appointments(id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS notifications_patient_id_idx ON notifications(patient_id);
