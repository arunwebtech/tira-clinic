import { clinic, weekdayOrder } from "@/data/clinic";

export function HoursList({ className = "" }: { className?: string }) {
  const rows = weekdayOrder.map((day) => {
    const block = clinic.hours.find((entry) =>
      (entry.days as readonly string[]).includes(day),
    );
    return {
      day,
      label: block?.label ?? "Closed",
    };
  });

  return (
    <ul className={`space-y-3 ${className}`}>
      {rows.map((row) => (
        <li
          key={row.day}
          className="flex items-baseline justify-between gap-4 border-b border-blush-deep/20 pb-2 text-sm"
        >
          <span className="font-medium text-espresso">{row.day}</span>
          <span className="text-espresso/65">{row.label}</span>
        </li>
      ))}
    </ul>
  );
}
