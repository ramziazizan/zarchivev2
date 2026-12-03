export type Project = {
  number: string;
  name: string;
  type: string;
  stack: string;
  description: string;
  technology: string[];
  screenshots: {
    src: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
  }[];
  sourceUrl?: string;
  demoUrl?: string;
};

export const projects: Project[] = [
  {
    number: "01",
    name: "Si-Donal",
    type: "Online Donation Platform",
    stack: "Laravel / MySQL / UI Design",
    description:
      "A contribution platform built to make giving frictionless and trustworthy.",
    technology: ["Laravel", "MySQL", "UI"],
    screenshots: [],
  },
  {
    number: "02",
    name: "Future Path AI",
    type: "AI Capstone Project",
    stack: "AI / Product Thinking / Interface",
    description:
      "Exploring how intelligent systems can guide real human decisions.",
    technology: ["AI", "Product", "Interface"],
    screenshots: [
      {
        src: "/projects/future-path-ai/01-loginview.png",
        alt: "Halaman pendaftaran akun FuturePath AI",
        caption: "Halaman pendaftaran akun FuturePath AI.",
        width: 1882,
        height: 906,
      },
      {
        src: "/projects/future-path-ai/02-overview.png",
        alt: "Dashboard profil karier dan insight FuturePath AI",
        caption: "Dashboard profil karier dan insight rekomendasi.",
        width: 1881,
        height: 906,
      },
      {
        src: "/projects/future-path-ai/03-feature.png",
        alt: "Analisis profil skill dan prediksi jalur karier",
        caption: "Analisis profil skill dan prediksi jalur karier.",
        width: 1874,
        height: 910,
      },
    ],
  },
  {
    number: "03",
    name: "KPM Kominfo",
    type: "Digital Project Contribution",
    stack: "Research / Development / Delivery",
    description:
      "Research-driven delivery contributing to a public digital initiative.",
    technology: ["Research", "Dev", "Delivery"],
    screenshots: [],
  },
  {
    number: "04",
    name: "SmartAgroDev",
    type: "IoT / Smart Irrigation System",
    stack: "ESP32 / Soil Moisture Sensor / Weather API",
    description:
      "A smart irrigation system that uses soil moisture and weather data to guide pump recommendations.",
    technology: ["IoT", "ESP32", "Smart Irrigation"],
    screenshots: [
      {
        src: "/projects/smartagrodev/01-overview.png",
        alt: "SmartAgro dashboard with soil moisture, weather, and pump status",
        caption: "Dashboard telemetri, kondisi cuaca, dan rekomendasi pompa.",
        width: 1878,
        height: 871,
      },
      {
        src: "/projects/smartagrodev/02-backtest.png",
        alt: "Smart irrigation pump logic backtest across moisture and weather scenarios",
        caption: "Backtest logika pompa untuk 84 kombinasi kelembapan dan cuaca.",
        width: 1878,
        height: 907,
      },
      {
        src: "/projects/smartagrodev/03-graphview.png",
        alt: "SmartAgro sensor history graph for soil moisture readings",
        caption:
          "Grafik riwayat kelembapan tanah dan ringkasan pembacaan sensor.",
        width: 1603,
        height: 915,
      },
    ],
  },
  {
    number: "05",
    name: "Vistaloka",
    type: "Digital Project",
    stack: "Project details to be added",
    description: "A project overview and selected feature screens.",
    technology: ["Project", "Interface"],
    screenshots: [
      {
        src: "/projects/vistaloka/01-overview.png",
        alt: "Overview screen for the Vistaloka project",
        caption: "Project overview.",
        width: 1887,
        height: 902,
      },
      {
        src: "/projects/vistaloka/02-feature.png",
        alt: "Feature screen for the Vistaloka project",
        caption: "Selected project feature.",
        width: 1881,
        height: 905,
      },
    ],
  },
];

export const projectsPlaceholder = "Belum ada data proyek.";
