const ALL_SLOT_TIMES = [
  '09:00 AM',
  '09:30 AM',
  '10:00 AM',
  '10:30 AM',
  '11:00 AM',
  '11:30 AM',
  '02:00 PM',
  '02:30 PM',
  '03:00 PM',
  '03:30 PM',
  '04:00 PM',
  '04:30 PM',
]

function toISODate(d) {
  return d.toISOString().slice(0, 10)
}

/**
 * Builds a deterministic-per-doctor availability schedule for the next
 * `days` days, skipping one day of the week and thinning the slot pool.
 * Ported verbatim from the frontend's original client-side mock logic.
 */
export function buildAvailability(seed, days = 7) {
  const availability = []
  const today = new Date()

  for (let i = 0; i < days; i++) {
    const date = new Date(today)
    date.setDate(today.getDate() + i)
    const dayOfWeek = date.getDay()

    if (dayOfWeek === seed % 7) continue

    const slots = ALL_SLOT_TIMES.filter((_, idx) => (idx + seed + i) % 3 !== 0)
    if (slots.length > 0) {
      availability.push({ date: toISODate(date), slots })
    }
  }

  return availability
}

/**
 * Converts a plain { date, slots: string[] }[] schedule into
 * { date, slots: { time, available }[] }[], marking any slot present in
 * `bookedSlotSet` (Set of "date|time" keys) as unavailable rather than
 * dropping it, so the UI can still show it greyed out.
 */
export function withBookingStatus(availability, bookedSlotSet) {
  return availability.map((day) => ({
    date: day.date,
    slots: day.slots.map((time) => ({
      time,
      available: !bookedSlotSet.has(`${day.date}|${time}`),
    })),
  }))
}
