export const clinic = {
  name: "Tira Clinic",
  fullName: "Tira Clinic by Dr. Ritu Sangwan",
  tagline: "Multi-specialty skin, hair, dental & aesthetic care in Panchkula",
  doctor: "Dr. Ritu Sangwan",
  city: "Panchkula",
  address: {
    line1: "H.No. 1439, Sector 4",
    line2: "Panchkula, Haryana 134112",
    full: "H.No. 1439, Sector 4, Panchkula, Haryana 134112",
  },
  phones: [
    {
      label: "Helpline",
      display: "+91 90686-34000",
      e164: "+919068634000",
      whatsapp: "919068634000",
    },
    {
      label: "Alternate",
      display: "+91 90403-34000",
      e164: "+919040334000",
      whatsapp: "919040334000",
    },
  ],
  hours: [
    {
      days: ["Monday", "Tuesday", "Wednesday", "Friday", "Sunday"],
      open: "09:00",
      close: "19:00",
      label: "9:00 AM – 7:00 PM",
    },
    {
      days: ["Thursday"],
      open: "09:31",
      close: "19:00",
      label: "9:31 AM – 7:00 PM",
    },
    {
      days: ["Saturday"],
      open: "09:00",
      close: "19:01",
      label: "9:00 AM – 7:01 PM",
    },
  ],
  instagram: {
    label: "Tira Clinic Panchkula",
    url: "https://www.instagram.com/drritusangwan/",
  },
  mapsUrl:
    "https://www.google.com/maps/place/Tira+Clinic+by+Dr.+Ritu+Sangwan+%7C+Laser+%7C+Hair+%7C+Dental+%7C+Skin/@30.6883561,76.8612311,19z/data=!3m1!4b1!4m6!3m5!1s0x390f93305a3404c7:0x3ae35f2074619ab9!8m2!3d30.6883561!4d76.8618762!16s%2Fg%2F11zbsxqm4k",
  images: {
    hero: {
      src: "/images/clinic-hero.jpg",
      alt: "Calm aesthetic treatment room at Tira Clinic",
    },
  },
} as const;

export type ClinicHoursBlock = (typeof clinic.hours)[number];

export const weekdayOrder = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;

export function getHoursForDay(day: string) {
  return clinic.hours.find((block) =>
    (block.days as readonly string[]).includes(day),
  );
}
