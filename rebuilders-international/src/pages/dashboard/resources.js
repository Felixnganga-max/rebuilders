import { BookOpen, Layers, MessageSquareQuote, MessagesSquare, HeartHandshake, FileText } from "lucide-react";

/**
 * Describes every list the dashboard can manage. The ResourceManager builds
 * the table, the add/edit form and the delete flow from these definitions.
 * To make a new list editable, add an entry here and a route in App.jsx.
 */
const text = (name, label, extra = {}) => ({ name, label, type: "text", ...extra });
const area = (name, label, extra = {}) => ({ name, label, type: "textarea", ...extra });
const select = (name, label, options) => ({ name, label, type: "select", options });
const image = (name = "image", label = "Image") => ({ name, label, type: "image" });

export const resources = {
  programs: {
    key: "programs",
    path: "programs",
    title: "Programs",
    singular: "Program",
    icon: Layers,
    description: "Training and mentorship programs shown on the Home and What We Do pages. Each has a Book button that opens Calendly.",
    subtitle: (x) => [x.tag, x.mode, x.duration, x.price].filter(Boolean).join("  ·  "),
    defaults: { tag: "General", mode: "Virtual & Physical", duration: "", price: "" },
    fields: [
      text("title", "Program name", { required: true }),
      select("tag", "Audience", ["Corporate", "Students", "General"]),
      select("mode", "Delivery", ["Virtual", "Physical", "Virtual & Physical"]),
      text("duration", "Duration", { placeholder: "e.g. 8 weeks" }),
      text("price", "Price", { placeholder: "e.g. KES 15,000" }),
      area("text", "Description", { rows: 4, required: true }),
      image(),
    ],
  },
  consultations: {
    key: "consultations",
    path: "consultations",
    title: "Consultations",
    singular: "Consultation topic",
    icon: MessagesSquare,
    description: "One-on-one consultation topics people can book.",
    subtitle: (x) => [x.duration, x.price].filter(Boolean).join("  ·  "),
    defaults: { icon: "Compass", duration: "45 min", price: "" },
    fields: [
      text("title", "Topic", { required: true }),
      text("duration", "Session length", { placeholder: "e.g. 45 min" }),
      text("price", "Price", { placeholder: "e.g. KES 3,000" }),
      area("text", "Description", { rows: 3, required: true }),
      image(),
    ],
  },
  counseling: {
    key: "counseling",
    path: "counseling",
    title: "Counseling topics",
    singular: "Counseling topic",
    icon: HeartHandshake,
    description: "The areas of counseling listed on the What We Do page. Session length and price are under Site Settings.",
    subtitle: (x) => x.text,
    defaults: { icon: "Sparkles" },
    fields: [text("title", "Topic", { required: true }), area("text", "Short description", { rows: 3, required: true })],
  },
  books: {
    key: "books",
    path: "books",
    title: "Books",
    singular: "Book",
    icon: BookOpen,
    description: "Books for sale. Visitors tap Order, which opens WhatsApp, and pay with the details in Site Settings.",
    subtitle: (x) => [x.price, x.tag].filter(Boolean).join("  ·  "),
    defaults: { tag: "", price: "" },
    fields: [
      text("title", "Title", { required: true }),
      text("price", "Price", { placeholder: "e.g. KES 1,500" }),
      text("tag", "Badge", { placeholder: "e.g. Bestseller, New (optional)" }),
      area("blurb", "Short description", { rows: 3, required: true }),
      image("image", "Cover image"),
    ],
  },
  posts: {
    key: "posts",
    path: "posts",
    title: "Blog posts",
    singular: "Post",
    icon: FileText,
    description: "Articles shown on the Blog page and the Home page.",
    subtitle: (x) => [x.category, x.date].filter(Boolean).join("  ·  "),
    defaults: { category: "General" },
    withDate: true,
    fields: [
      text("title", "Title", { required: true }),
      text("category", "Category", { placeholder: "e.g. Growth, Mentorship" }),
      text("excerpt", "Short summary", { required: true }),
      area("body", "Article", { rows: 10, required: true }),
      image("image", "Cover image"),
    ],
  },
  testimonials: {
    key: "testimonials",
    path: "testimonials",
    title: "Testimonials",
    singular: "Testimonial",
    icon: MessageSquareQuote,
    description: "Client quotes in the rotating testimonial section on the Home page.",
    subtitle: (x) => x.role,
    titleField: "name",
    defaults: {},
    fields: [
      text("name", "Name", { required: true }),
      text("role", "Role or company"),
      area("quote", "Quote", { rows: 4, required: true }),
    ],
  },
};

export const resourceList = Object.values(resources);
