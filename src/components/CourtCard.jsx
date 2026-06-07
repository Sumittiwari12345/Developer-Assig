import { CheckCircle2, Circle, Lock, MapPin } from "lucide-react";

const statusStyles = {
  booked:
    "border-blue-500 bg-blue-50 text-blue-950 ring-blue-500/20 dark:border-blue-400 dark:bg-blue-950/45 dark:text-blue-100",
  blocked:
    "border-red-500 bg-red-50 text-red-950 ring-red-500/20 dark:border-red-400 dark:bg-red-950/45 dark:text-red-100",
  available:
    "border-green-500 bg-green-50 text-green-950 ring-green-500/20 dark:border-green-400 dark:bg-green-950/45 dark:text-green-100",
};

const statusIcons = {
  booked: CheckCircle2,
  blocked: Lock,
  available: Circle,
};

export default function CourtCard({ court, status, onToggle }) {
  const StatusIcon = statusIcons[status];
  const isBlocked = status === "blocked";
  const isSelected = status === "booked";

  return (
    <button
      type="button"
      onClick={() => onToggle(court)}
      disabled={isBlocked}
      aria-pressed={isSelected}
      title={isBlocked ? "Blocked by an overlapping booking" : "Toggle booking"}
      className={`group flex min-h-32 w-full flex-col justify-between rounded-lg border p-4 text-left shadow-sm ring-4 transition focus:outline-none focus-visible:ring-slate-400 disabled:cursor-not-allowed disabled:opacity-80 ${statusStyles[status]}`}
    >
      <span className="flex items-start justify-between gap-3">
        <span>
          <span className="block text-sm font-medium uppercase tracking-wide opacity-70">
            Court
          </span>
          <span className="mt-1 block text-2xl font-semibold tracking-normal">
            {court}
          </span>
        </span>
        <StatusIcon className="h-6 w-6 shrink-0" aria-hidden="true" />
      </span>

      <span className="mt-5 flex items-center justify-between gap-2 text-sm font-medium">
        <span className="inline-flex items-center gap-1.5">
          <MapPin className="h-4 w-4" aria-hidden="true" />
          {court.startsWith("5v5") ? "Small court" : "Large court"}
        </span>
        <span className="capitalize">{status}</span>
      </span>
    </button>
  );
}
