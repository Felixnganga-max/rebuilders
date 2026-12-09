// Starting values for site-wide settings. Everything here is blank on purpose:
// fill it in from the dashboard (Site settings). Brand name and tagline are fixed.

export const site = {
  name: "Rebuilders International",
  tagline: "Rebuilding lives, leaders and organizations",
  email: "",
  phone: "",
  whatsapp: "", // digits only, with country code, e.g. 2547XXXXXXXX
  location: "",
  hours: [],
};

export const calendly = { programs: "", consultations: "", counseling: "", general: "" };

// One entry per social icon. Leave href empty and the icon is hidden on the site.
export const socials = [
  { id: "facebook", label: "Facebook", href: "" },
  { id: "instagram", label: "Instagram", href: "" },
  { id: "youtube", label: "YouTube", href: "" },
  { id: "linkedin", label: "LinkedIn", href: "" },
  { id: "twitter", label: "X / Twitter", href: "" },
];

export const payment = { intro: "", methods: [], proofNote: "" };

export const counselingDetails = { duration: "", price: "", modes: "", note: "" };
