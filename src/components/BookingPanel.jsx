import { RotateCcw, X } from "lucide-react";
import CourtCard from "./CourtCard";
import { courts, testCases } from "../data/overlaps";

function getStatus(court, availability) {
  if (availability.booked.includes(court)) return "booked";
  if (availability.blocked.includes(court)) return "blocked";
  return "available";
}

export default function BookingPanel({
  availability,
  selectedBookings,
  onToggleCourt,
  onReset,
  onApplyTestCase,
}) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-panel dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-950 dark:text-white">
            Court Selection
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
            Select any available court. Overlapping courts are blocked by the
            relationship graph in real time.
          </p>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Reset
        </button>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {courts.map((court) => (
          <CourtCard
            key={court}
            court={court}
            status={getStatus(court, availability)}
            onToggle={onToggleCourt}
          />
        ))}
      </div>

      <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex min-h-10 flex-wrap items-center gap-2">
          {selectedBookings.length === 0 ? (
            <span className="text-sm text-slate-500 dark:text-slate-400">
              No courts selected.
            </span>
          ) : (
            selectedBookings.map((court) => (
              <button
                key={court}
                type="button"
                onClick={() => onToggleCourt(court)}
                className="inline-flex items-center gap-1.5 rounded-md bg-blue-100 px-2.5 py-1.5 text-sm font-semibold text-blue-900 transition hover:bg-blue-200 dark:bg-blue-950 dark:text-blue-100 dark:hover:bg-blue-900"
              >
                {court}
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ))
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {testCases.map((testCase) => (
            <button
              key={testCase.id}
              type="button"
              onClick={() => onApplyTestCase(testCase.bookings)}
              className="rounded-md border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {testCase.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
