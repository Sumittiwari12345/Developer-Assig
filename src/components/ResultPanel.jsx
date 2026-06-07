import { AlertTriangle, CheckCircle2, Lock, Trophy } from "lucide-react";

const resultGroups = [
  {
    key: "booked",
    title: "Booked",
    Icon: Trophy,
    color: "blue",
    emptyText: "No active bookings",
  },
  {
    key: "blocked",
    title: "Blocked",
    Icon: Lock,
    color: "red",
    emptyText: "No blocked courts",
  },
  {
    key: "available",
    title: "Available",
    Icon: CheckCircle2,
    color: "green",
    emptyText: "No courts available",
  },
];

const colorClasses = {
  blue: "bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-100",
  red: "bg-red-100 text-red-900 dark:bg-red-950 dark:text-red-100",
  green: "bg-green-100 text-green-900 dark:bg-green-950 dark:text-green-100",
};

export default function ResultPanel({ availability }) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-panel dark:border-slate-800 dark:bg-slate-900">
      <h2 className="text-xl font-semibold text-slate-950 dark:text-white">
        Live Results
      </h2>

      <div className="mt-5 grid gap-4 lg:grid-cols-3">
        {resultGroups.map(({ key, title, Icon, color, emptyText }) => (
          <article
            key={key}
            className="rounded-lg border border-slate-200 p-4 dark:border-slate-800"
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">
                {title}
              </h3>
              <Icon className="h-5 w-5 text-slate-500" aria-hidden="true" />
            </div>
            <div className="mt-4 flex min-h-12 flex-wrap gap-2">
              {availability[key].length > 0 ? (
                availability[key].map((court) => (
                  <span
                    key={court}
                    className={`rounded-md px-2.5 py-1.5 text-sm font-semibold ${colorClasses[color]}`}
                  >
                    {court}
                  </span>
                ))
              ) : (
                <span className="text-sm text-slate-500 dark:text-slate-400">
                  {emptyText}
                </span>
              )}
            </div>
          </article>
        ))}
      </div>

      {availability.invalid.length > 0 && (
        <div className="mt-4 flex items-start gap-3 rounded-lg border border-amber-300 bg-amber-50 p-4 text-amber-950 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-100">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <p className="text-sm">
            Ignored invalid court names:{" "}
            <span className="font-semibold">{availability.invalid.join(", ")}</span>
          </p>
        </div>
      )}
    </section>
  );
}
