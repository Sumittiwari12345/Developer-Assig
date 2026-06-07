import { courts, overlaps } from "../data/overlaps";

const courtOrder = new Map(courts.map((court, index) => [court, index]));

function sortCourts(values) {
  return [...values].sort(
    (first, second) => courtOrder.get(first) - courtOrder.get(second),
  );
}

export function getAvailability(bookings = []) {
  if (!Array.isArray(bookings)) {
    throw new TypeError("getAvailability expects an array of court names.");
  }

  const bookingSet = new Set();
  const invalid = [];

  for (const court of bookings) {
    if (courtOrder.has(court)) {
      bookingSet.add(court);
    } else {
      invalid.push(court);
    }
  }

  const blockedSet = new Set();

  for (const bookedCourt of bookingSet) {
    const relatedCourts = overlaps[bookedCourt] ?? [];

    for (const relatedCourt of relatedCourts) {
      if (!bookingSet.has(relatedCourt)) {
        blockedSet.add(relatedCourt);
      }
    }
  }

  const available = courts.filter(
    (court) => !bookingSet.has(court) && !blockedSet.has(court),
  );

  return {
    booked: sortCourts(bookingSet),
    blocked: sortCourts(blockedSet),
    available,
    invalid,
  };
}
