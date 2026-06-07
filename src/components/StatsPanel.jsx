import { BarChart3, CheckCircle2, Lock, Trophy } from "lucide-react";
import { courts } from "../data/overlaps";

const stats = [
  {
    label: "Total Courts",
    key: "total",
    Icon: BarChart3,
    className: "bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white",
  },
  {
    label: "Booked Courts",
    key: "booked",
    Icon: Trophy,
    className: "bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-100",
  },
  {
    label: "Blocked Courts",
    key: "blocked",
    Icon: Lock,
    className: "bg-red-100 text-red-900 dark:bg-red-950 dark:text-red-100",
  },
  {
    label: "Available Courts",
    key: "available",
    Icon: CheckCircle2,
    className:
      "bg-green-100 text-green-900 dark:bg-green-950 dark:text-green-100",
  },
];

export default function StatsPanel({ availability }) {
  const values = {
    total: courts.length,
    booked: availability.booked.length,
    blocked: availability.blocked.length,
    available: availability.available.length,
  };

  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map(({ label, key, Icon, className }) => (
        <article
          key={key}
          className="rounded-lg border border-slate-200 bg-white p-5 shadow-panel dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                {label}
              </p>
              <p className="mt-2 text-4xl font-semibold text-slate-950 dark:text-white">
                {values[key]}
              </p>
            </div>
            <span className={`rounded-lg p-2.5 ${className}`}>
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
          </div>
        </article>
      ))}
    </section>
  );
}
