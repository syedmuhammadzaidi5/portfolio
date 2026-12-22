/**
 * Edit this file to change the public owner identity.
 * Keep placeholder values until the owner provides real details.
 * Do not invent licenses, jobs, degrees, or social links.
 */

export const siteProfile = {
  displayName: "Owner Name",
  headline: "German Language Tutor and Veterinary Medicine Professional",
  shortBio:
    "Placeholder biography. Replace this text with the owner's real introduction.",
  about:
    "This is placeholder biography content for the website owner. Real education, experience, and qualifications will be added here after they are provided. Nothing on this page should be treated as a verified credential.",
  profileImage: "",
  location: "Placeholder city",
  email: "",
  phone: "",
  socialLinks: {
    linkedin: "",
    instagram: "",
    facebook: "",
    youtube: "",
  },
  identities: [
    {
      id: "german",
      title: "German Language Tutor",
      href: "/german",
      summary:
        "Placeholder summary for German tutoring, including A1 to B2 courses.",
    },
    {
      id: "veterinary",
      title: "Veterinary Medicine",
      href: "/veterinary",
      summary:
        "Placeholder summary for veterinary education and animal-care awareness.",
    },
  ],
} as const;

export const contactContent = {
  title: "Contact",
  intro:
    "Placeholder contact page. Add the owner's real email and phone number in content/site.ts.",
  responseNote: "Messages and contact details will be updated when provided.",
} as const;
