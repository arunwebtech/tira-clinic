export type Treatment = {
  id: string;
  name: string;
};

export type ServiceDepartment = {
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  treatments: Treatment[];
  accent: string;
  image: {
    src: string;
    alt: string;
  };
};

export const services: ServiceDepartment[] = [
  {
    slug: "skin-cosmetology",
    title: "Skin & Cosmetology",
    shortTitle: "Skin",
    summary:
      "Advanced laser treatments, acne care, HydraFacial, peels, and pigmentation solutions.",
    description:
      "Personalized skin and cosmetology care for clearer, brighter, and healthier skin — from acne and scars to anti-aging and pigmentation.",
    accent: "#E8B4B8",
    image: {
      src: "/images/service-skin.jpg",
      alt: "Soft skincare and facial treatment atmosphere",
    },
    treatments: [
      { id: "advanced-laser", name: "Advanced laser treatments" },
      { id: "acne-scar", name: "Acne and acne scar removal" },
      { id: "hydrafacial", name: "HydraFacial" },
      { id: "anti-aging", name: "Anti-aging solutions" },
      { id: "chemical-peels", name: "Chemical peels" },
      { id: "pigmentation", name: "Pigmentation treatments" },
    ],
  },
  {
    slug: "laser-care",
    title: "Laser Care",
    shortTitle: "Laser",
    summary: "Laser hair reduction and laser tattoo removal with focused care.",
    description:
      "Precision laser care for lasting hair reduction and tattoo fading, planned around your skin type and goals.",
    accent: "#D4A574",
    image: {
      src: "/images/service-laser.jpg",
      alt: "Modern laser aesthetic treatment room",
    },
    treatments: [
      { id: "laser-hair", name: "Laser hair reduction / removal" },
      { id: "laser-tattoo", name: "Laser tattoo removal" },
    ],
  },
  {
    slug: "hair-care",
    title: "Hair Care",
    shortTitle: "Hair",
    summary: "Hair fall treatments and restoration for healthier growth.",
    description:
      "Consultations and treatments focused on hair fall control and restoration, tailored to your scalp and hair needs.",
    accent: "#C4A484",
    image: {
      src: "/images/service-hair.jpg",
      alt: "Premium hair care clinic atmosphere",
    },
    treatments: [
      { id: "hair-fall", name: "Hair fall treatments" },
      { id: "hair-restoration", name: "Hair restoration" },
    ],
  },
  {
    slug: "dental-care",
    title: "Dental Care",
    shortTitle: "Dental",
    summary:
      "Whitening, smile makeovers, implants, braces, and painless root canal care.",
    description:
      "Complete dental care for a confident smile — from whitening and aligners to implants and painless root canal treatments.",
    accent: "#B8C5D6",
    image: {
      src: "/images/service-dental.jpg",
      alt: "Bright modern dental care room",
    },
    treatments: [
      { id: "teeth-whitening", name: "Teeth whitening" },
      { id: "smile-makeover", name: "Smile makeovers" },
      { id: "dental-implants", name: "Dental implants" },
      { id: "braces", name: "Braces" },
      { id: "root-canal", name: "Painless root canal treatments" },
    ],
  },
  {
    slug: "specialized-treatments",
    title: "Specialized Treatments",
    shortTitle: "Wellness",
    summary: "Emsella therapy for pelvic health and general wellness solutions.",
    description:
      "Specialized wellness options including Emsella therapy for pelvic health, alongside supportive clinic wellness solutions.",
    accent: "#C9B8D4",
    image: {
      src: "/images/service-wellness.jpg",
      alt: "Calm wellness therapy room",
    },
    treatments: [
      { id: "emsella", name: "Emsella therapy for pelvic health" },
      { id: "wellness", name: "General wellness solutions" },
    ],
  },
];

export const generalConsultation: Treatment = {
  id: "general-consultation",
  name: "General consultation",
};

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function getAllTreatments(): Treatment[] {
  return [
    generalConsultation,
    ...services.flatMap((service) => service.treatments),
  ];
}

export function getTreatmentById(id: string): Treatment | undefined {
  return getAllTreatments().find((treatment) => treatment.id === id);
}
