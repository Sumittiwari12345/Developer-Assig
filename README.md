# Parent-Child Arena Booking System

A React + Tailwind CSS dashboard for calculating court availability when small and large sports turf configurations physically overlap.

## Problem Explanation

The turf can be configured as three small courts or two large courts:

- Small courts: `5v5_1`, `5v5_2`, `5v5_3`
- Large courts: `7v7_A`, `7v7_B`

Because these courts share physical space, booking one court can block one or more other courts. The application calculates booked, blocked, and available courts for any booking combination.

## Overlap Graph Design

The overlap relationships are modeled as an adjacency list in `src/data/overlaps.js`.

```js
const overlaps = {
  "5v5_1": ["7v7_A"],
  "5v5_2": ["7v7_A", "7v7_B"],
  "5v5_3": ["7v7_B"],
  "7v7_A": ["5v5_1", "5v5_2"],
  "7v7_B": ["5v5_2", "5v5_3"],
};
```

Each key is a court, and each value is the list of courts that become unavailable when that court is booked.

## Algorithm

`getAvailability(bookings)` is implemented in `src/utils/availabilityEngine.js`.

1. Validate that `bookings` is an array.
2. Convert valid bookings into a `Set` to remove duplicates.
3. Track invalid court names separately.
4. For every booked court, read its overlapping courts from the graph.
5. Add overlapping courts to `blocked` unless they are already booked.
6. Return:
   - `booked`
   - `blocked`
   - `available`
   - `invalid`

This approach handles empty bookings, duplicate selections, invalid court names, and multiple overlapping bookings without hardcoded sample outputs.

## Time Complexity

Let:

- `V` be the number of courts.
- `B` be the number of booked courts.
- `E_b` be the number of overlap edges connected to the booked courts.

The engine runs in `O(B + E_b + V)` time and uses `O(V)` additional space.

## Test Cases

| Case | Bookings | Expected Blocked |
| --- | --- | --- |
| Case 1 | `["5v5_1"]` | `["7v7_A"]` |
| Case 2 | `["7v7_A"]` | `["5v5_1", "5v5_2"]` |
| Case 3 | `["5v5_1", "5v5_2"]` | `["7v7_A", "7v7_B"]` |
| Case 4 | `["7v7_A", "7v7_B"]` | `["5v5_1", "5v5_2", "5v5_3"]` |

The dashboard includes buttons for all four cases.

## Features

- Select and deselect courts.
- Real-time availability calculation.
- Reset button.
- Dark mode toggle.
- Responsive dashboard layout.
- Statistics for total, booked, blocked, and available courts.
- Invalid court handling in the availability engine.

## Setup Instructions

Install dependencies:

bash
npm install


Start the development server:

bash
npm run dev


Build for production:

bash
npm run build


Preview the production build:

bash
npm run preview


