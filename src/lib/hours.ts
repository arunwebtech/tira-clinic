import { getHoursForDay, weekdayOrder } from "@/data/clinic";

function parseTimeToMinutes(time: string): number {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

function formatSlotLabel(totalMinutes: number): string {
  const hours24 = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  const period = hours24 >= 12 ? "PM" : "AM";
  const hours12 = hours24 % 12 || 12;
  const padded = minutes.toString().padStart(2, "0");
  return `${hours12}:${padded} ${period}`;
}

function toLocalIso(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getTimeSlotsForDay(day: string, intervalMinutes = 30): string[] {
  const block = getHoursForDay(day);
  if (!block) return [];

  const start = parseTimeToMinutes(block.open);
  const end = parseTimeToMinutes(block.close);
  const slots: string[] = [];

  for (let current = start; current < end; current += intervalMinutes) {
    slots.push(formatSlotLabel(current));
  }

  return slots;
}

export function getBookableDays(fromDate = new Date(), count = 21): string[] {
  const days: string[] = [];
  const cursor = new Date(fromDate);
  cursor.setHours(12, 0, 0, 0);

  while (days.length < count) {
    const dayName =
      weekdayOrder[cursor.getDay() === 0 ? 6 : cursor.getDay() - 1];
    if (getHoursForDay(dayName)) {
      days.push(toLocalIso(cursor));
    }
    cursor.setDate(cursor.getDate() + 1);
  }

  return days;
}

export function getWeekdayNameFromIso(isoDate: string): string {
  const date = new Date(`${isoDate}T12:00:00`);
  return weekdayOrder[date.getDay() === 0 ? 6 : date.getDay() - 1];
}

export function formatDisplayDate(isoDate: string): string {
  const date = new Date(`${isoDate}T12:00:00`);
  return date.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
