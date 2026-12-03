export type SocialLink = {
  label: string;
  href: string;
};

export const contactData: {
  email: string | null;
  socials: SocialLink[];
  cvPdf: string | null;
} = {
  email: "ramziazzn12@gmail.com",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/ramziazizan" },
    { label: "GitHub", href: "https://github.com/ramziazizan" },
  ],
  cvPdf: null,
};

export const contactPlaceholder = "TODO: isi di data/contact.ts";
