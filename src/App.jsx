import { useEffect, useMemo, useState } from "react";
import { Moon, Sun } from "lucide-react";
import BookingPanel from "./components/BookingPanel";
import ResultPanel from "./components/ResultPanel";
import StatsPanel from "./components/StatsPanel";
import { getAvailability } from "./utils/availabilityEngine";

export default function App() {
  const [selectedBookings, setSelectedBookings] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
  }, [isDarkMode]);

  const availability = useMemo(
    () => getAvailability(selectedBookings),
    [selectedBookings],
  );

  function handleToggleCourt(court) {
    setSelectedBookings((currentBookings) => {
      if (currentBookings.includes(court)) {
        return currentBookings.filter((booking) => booking !== court);
      }

      const nextAvailability = getAvailability(currentBookings);
      if (nextAvailability.blocked.includes(court)) {
        return currentBookings;
      }

      return [...new Set([...currentBookings, court])];
    });
  }

  function handleApplyTestCase(bookings) {
    setSelectedBookings([...new Set(bookings)]);
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-950 transition-colors dark:bg-slate-950 dark:text-white">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
        <header className="rounded-lg border border-slate-200 bg-white p-5 shadow-panel dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
                Sports Turf Operations
              </p>
              <h1 className="mt-2 text-3xl font-semibold tracking-normal text-slate-950 dark:text-white sm:text-4xl">
                Parent-Child Arena Booking System
              </h1>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600 dark:text-slate-300 sm:text-base">
                A graph-based dashboard for managing overlapping 5v5 and 7v7
                turf configurations without hardcoded availability outcomes.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsDarkMode((value) => !value)}
              aria-label="Toggle dark mode"
              title="Toggle dark mode"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-slate-300 text-slate-700 transition hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {isDarkMode ? (
                <Sun className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Moon className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </header>

        <BookingPanel
          availability={availability}
          selectedBookings={selectedBookings}
          onToggleCourt={handleToggleCourt}
          onReset={() => setSelectedBookings([])}
          onApplyTestCase={handleApplyTestCase}
        />

        <ResultPanel availability={availability} />

        <StatsPanel availability={availability} />
      </div>
    </main>
  );
}
