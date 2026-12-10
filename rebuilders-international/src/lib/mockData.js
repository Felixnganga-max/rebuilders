import { img } from "./images";
import { assets } from "../assets/assets";
// MOCK DATA. Replace with real content (or API calls via hooks) later.
// Icons are Lucide icon names, resolved in components/Icon.jsx.

export const audiences = [
  {
    id: "teenagers", image: assets.reb3,
    title: "Teenagers",
    icon: "Users",
    text: "Confidence, identity and healthy choices for teens navigating school, friendships and growing up.",
  },
  {
    id: "students", image: assets.reb9,
    title: "Students",
    icon: "GraduationCap",
    text: "Mentorship, career direction and life skills for young people finding their path.",
  },
  {
    id: "preteens", image: assets.reb20,
    title: "Parents & Preteens",
    icon: "Heart",
    text: "Gentle guidance on emotions, self-esteem and values as children move toward their teenage years.",
  },
];

export const services = [
  {
    id: "programs", image: assets.reb16,
    title: "Programs",
    path: "/what-we-do#programs",
    icon: "Layers",
    text: "Structured training and mentorship programs, virtual or in person.",
  },
  {
    id: "consultations", image: assets.reb6,
    title: "Consultations",
    path: "/what-we-do#consultations",
    icon: "MessagesSquare",
    text: "One-on-one expert sessions to work through a specific challenge.",
  },
  {
    id: "counseling", image: assets.reb8,
    title: "Counseling Sessions",
    path: "/what-we-do#counseling",
    icon: "HeartHandshake",
    text: "A safe, confidential space to heal, process and move forward.",
  },
];

export const stats = [
  { id: "years", value: "10+", label: "Years of Experience", icon: "Award" },
  { id: "clients", value: "15,000+", label: "Lives Impacted", icon: "Users" },
  { id: "programs", image: img.penTable, value: "30+", label: "Programs Delivered", icon: "Layers" },
  { id: "books", value: "4", label: "Books Published", icon: "BookOpen" },
];

export const values = [
  { id: "v1", title: "Purpose", icon: "Target", text: "Every session begins with why." },
  { id: "v2", title: "Integrity", icon: "ShieldCheck", text: "Honest, confidential and consistent." },
  { id: "v3", title: "Growth", icon: "TrendingUp", text: "Progress you can measure and feel." },
  { id: "v4", title: "Compassion", icon: "Heart", text: "Strength and kindness together." },
];

export const BANNER_RULES = {
  // Recommended upload size, enforced in the dashboard uploader.
  width: 1800,
  height: 300,
  ratio: 6, // 6:1
  maxMB: 2,
  types: ["image/png", "image/jpeg", "image/webp"],
};