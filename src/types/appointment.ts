export type AppointmentRequest = {
  treatmentId: string;
  treatmentName: string;
  preferredDate: string;
  preferredTime: string;
  patientName: string;
  phone: string;
  note?: string;
  createdAt: string;
};

export type AppointmentSubmitResult = {
  channel: "whatsapp" | "api";
  url?: string;
};
