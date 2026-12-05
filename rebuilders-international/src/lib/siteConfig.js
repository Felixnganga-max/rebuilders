// Central place for every value Doris will need to change later.

export const site = {
  name: "Rebuilders International",
  tagline: "Rebuilding lives, leaders and organizations",
  email: "hello@rebuilders.example",
  phone: "+254 701 841 158",
  whatsapp: "254701841158", // digits only, used in wa.me links
  location: "Nairobi, Kenya",
  hours: [
    { days: "Mon - Fri", time: "8:00 AM - 5:00 PM" },
    { days: "Saturday", time: "9:00 AM - 1:00 PM" },
    { days: "Sunday", time: "Closed" },
  ],
};

// PLACEHOLDER Calendly links. Replace with Doris's real event URLs.
export const calendly = {
  programs: "https://calendly.com/your-account/program-enrolment",
  consultations: "https://calendly.com/your-account/consultation",
  counseling: "https://calendly.com/your-account/counseling-session",
  general: "https://calendly.com/your-account",
};

// PLACEHOLDER social links.
export const socials = [
  { id: "facebook", label: "Facebook", href: "https://facebook.com/rebuilders" },
  { id: "instagram", label: "Instagram", href: "https://instagram.com/rebuilders" },
  { id: "youtube", label: "YouTube", href: "https://youtube.com/@rebuilders" },
  { id: "linkedin", label: "LinkedIn", href: "https://linkedin.com/company/rebuilders" },
  { id: "twitter", label: "X / Twitter", href: "https://x.com/rebuilders" },
];

// Static payment details. No payment integration: clients pay directly
// then share proof of payment on WhatsApp or email. PLACEHOLDER values.
export const payment = {
  intro:
    "We do not process payments on this website. Please pay using one of the options below, then send your proof of payment so we can confirm your booking or order.",
  methods: [
    { label: "M-Pesa Paybill", lines: ["Business No: 000000", "Account: Your full name"] },
    { label: "M-Pesa Till", lines: ["Till No: 000000"] },
    {
      label: "Bank Transfer",
      lines: ["Bank: Example Bank", "Account Name: Rebuilders International", "Account No: 0000000000"],
    },
  ],
  proofNote: "Send proof of payment to our WhatsApp number or email.",
};

export const whatsappLink = (message = "Hello Rebuilders International, I would like to know more.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
