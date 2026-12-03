export type ExperienceEntry = {
  role: string;
  organization: string;
  period: string;
  location: string;
  description: string;
  highlights?: string[];
};

export const experiences: ExperienceEntry[] = [
  {
    role: "Intern",
    organization: "Dinas Komunikasi dan Informatika",
    period: "Jul 2026 – Agu 2026 · 2 bulan",
    location: "Stabat, Langkat, Sumatera Utara · Di lokasi",
    description:
      "Membuat sistem pengarsipan proyek dan alat kantor agar monitoring online lebih mudah.",
    highlights: ["Kerja tim", "Front-End Development"],
  },
  {
    role: "Intensive Participant — Coding Camp 2026 powered by DBS Foundation",
    organization: "Dicoding Indonesia",
    period: "Jan 2026 – Jun 2026 · 6 bulan",
    location: "Medan, Sumatera Utara, Indonesia · Jarak jauh",
    description: "Selama mengikuti program ini:",
    highlights: [
      "Menyelesaikan berbagai kelas teknis dan soft skill di platform Dicoding.",
      'Mengembangkan platform terintegrasi kecerdasan buatan "FuturePath AI" dengan fokus pada teknis, data preparation, dan penyesuaian layout.',
    ],
  },
];

export const experiencePlaceholder =
  "TODO: isi pengalaman di data/experience.ts";
