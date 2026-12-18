import { clinic } from "@/data/clinic";
import type {
  AppointmentRequest,
  AppointmentSubmitResult,
} from "@/types/appointment";

export function buildWhatsAppMessage(request: AppointmentRequest): string {
  const lines = [
    `Hello Tira Clinic, I would like to book an appointment.`,
    ``,
    `Treatment: ${request.treatmentName}`,
    `Preferred date: ${request.preferredDate}`,
    `Preferred time: ${request.preferredTime}`,
    `Name: ${request.patientName}`,
    `Phone: ${request.phone}`,
  ];

  if (request.note?.trim()) {
    lines.push(`Note: ${request.note.trim()}`);
  }

  return lines.join("\n");
}

export function submitAppointment(
  request: AppointmentRequest,
): AppointmentSubmitResult {
  const phone = clinic.phones[0].whatsapp;
  const text = encodeURIComponent(buildWhatsAppMessage(request));
  const url = `https://wa.me/${phone}?text=${text}`;

  return {
    channel: "whatsapp",
    url,
  };
}
