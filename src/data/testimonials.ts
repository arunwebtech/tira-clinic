export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  place: string;
  focus: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "anjali",
    quote:
      "The clinic feels calm from the moment you walk in. My skin consultation was clear, unhurried, and thoughtfully explained.",
    name: "Anjali S.",
    place: "Panchkula",
    focus: "Skin care",
  },
  {
    id: "mehak",
    quote:
      "I came for laser hair reduction and appreciated how carefully they planned each session around my skin type and comfort.",
    name: "Mehak K.",
    place: "Sector 4",
    focus: "Laser care",
  },
  {
    id: "rohan",
    quote:
      "Dental care here feels modern and gentle. The team made my smile makeover process easy to understand at every step.",
    name: "Rohan M.",
    place: "Chandigarh",
    focus: "Dental care",
  },
  {
    id: "simran",
    quote:
      "Hair fall had worried me for months. The consultation at Tira Clinic was reassuring, practical, and truly personal.",
    name: "Simran D.",
    place: "Panchkula",
    focus: "Hair care",
  },
  {
    id: "neha",
    quote:
      "A quiet, well-kept clinic with attentive care. Booking was simple and the visit felt premium without being overwhelming.",
    name: "Neha P.",
    place: "Zirakpur",
    focus: "Consultation",
  },
];
