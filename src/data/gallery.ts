/**
 * Client gallery — photos with patients / clinic moments.
 *
 * Replace these dummy images with your real consented client photos:
 * 1. Add files to public/images/gallery/
 * 2. Update the entries below
 */

export type GalleryCategory =
  | "All"
  | "Skin"
  | "Laser"
  | "Hair"
  | "Dental"
  | "Wellness"
  | "Clinic moments";

export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  caption?: string;
};

export const galleryCategories: GalleryCategory[] = [
  "All",
  "Skin",
  "Laser",
  "Hair",
  "Dental",
  "Wellness",
  "Clinic moments",
];

export const galleryItems: GalleryItem[] = [
  {
    id: "skin-01",
    src: "/images/gallery/gallery-skin-01.jpg",
    alt: "Sample skin care client moment at the clinic",
    title: "Skin care session",
    category: "Skin",
    caption: "Sample photo — replace with your client image",
  },
  {
    id: "skin-02",
    src: "/images/gallery/gallery-skin-02.jpg",
    alt: "Sample aftercare skin glow client portrait",
    title: "Aftercare glow",
    category: "Skin",
    caption: "Sample photo — replace with your client image",
  },
  {
    id: "laser-01",
    src: "/images/gallery/gallery-laser-01.jpg",
    alt: "Sample laser care treatment room client moment",
    title: "Laser care visit",
    category: "Laser",
    caption: "Sample photo — replace with your client image",
  },
  {
    id: "laser-02",
    src: "/images/gallery/gallery-laser-02.jpg",
    alt: "Sample laser consultation moment with client",
    title: "Laser consultation",
    category: "Laser",
    caption: "Sample photo — replace with your client image",
  },
  {
    id: "hair-01",
    src: "/images/gallery/gallery-hair-01.jpg",
    alt: "Sample hair care client consultation moment",
    title: "Hair care consult",
    category: "Hair",
    caption: "Sample photo — replace with your client image",
  },
  {
    id: "dental-01",
    src: "/images/gallery/gallery-dental-01.jpg",
    alt: "Sample dental care client visit",
    title: "Dental care visit",
    category: "Dental",
    caption: "Sample photo — replace with your client image",
  },
  {
    id: "wellness-01",
    src: "/images/gallery/gallery-wellness-01.jpg",
    alt: "Sample wellness therapy client moment",
    title: "Wellness session",
    category: "Wellness",
    caption: "Sample photo — replace with your client image",
  },
  {
    id: "clinic-01",
    src: "/images/gallery/gallery-clinic-01.jpg",
    alt: "Sample clinic welcome moment with client",
    title: "Welcome at the clinic",
    category: "Clinic moments",
    caption: "Sample photo — replace with your client image",
  },
];
