import { img } from "./images";
// MOCK DATA. Replace with real content (or API calls via hooks) later.
// Icons are Lucide icon names, resolved in components/Icon.jsx.

export const audiences = [
  {
    id: "corporates", image: img.meetingTable,
    title: "Corporates",
    icon: "Building2",
    text: "Leadership development, team culture and performance coaching for organizations.",
  },
  {
    id: "students", image: img.student,
    title: "Students",
    icon: "GraduationCap",
    text: "Mentorship, career direction and life skills for young people finding their path.",
  },
  {
    id: "general", image: img.twoWomenSofa,
    title: "General Public",
    icon: "Users",
    text: "Personal growth, relationships and purpose for individuals and families.",
  },
];

export const services = [
  {
    id: "programs", image: img.penTable,
    title: "Programs",
    path: "/what-we-do#programs",
    icon: "Layers",
    text: "Structured training and mentorship programs, virtual or in person.",
  },
  {
    id: "consultations", image: img.twoWomenLaptop,
    title: "Consultations",
    path: "/what-we-do#consultations",
    icon: "MessagesSquare",
    text: "One-on-one expert sessions to work through a specific challenge.",
  },
  {
    id: "counseling", image: img.therapy,
    title: "Counseling Sessions",
    path: "/what-we-do#counseling",
    icon: "HeartHandshake",
    text: "A safe, confidential space to heal, process and move forward.",
  },
];

export const programs = [
  {
    id: "p1", image: img.trainingRoom,
    title: "Leadership Rebuild",
    tag: "Corporate",
    mode: "Virtual & Physical",
    duration: "8 weeks",
    price: "KES 25,000",
    text: "A practical program for managers and teams on vision, communication and accountability.",
  },
  {
    id: "p2", image: img.student,
    title: "Youth Purpose Mentorship",
    tag: "Students",
    mode: "Physical",
    duration: "6 weeks",
    price: "KES 5,000",
    text: "Helping students discover strengths, set goals and build confidence for life after school.",
  },
  {
    id: "p3", image: img.coach,
    title: "Rebuild Your Life Coaching",
    tag: "General",
    mode: "Virtual",
    duration: "10 weeks",
    price: "KES 15,000",
    text: "Guided coaching to reset habits, mindset and direction in any season of life.",
  },
  {
    id: "p4", image: img.coupleField,
    title: "Marriage and Family Foundations",
    tag: "General",
    mode: "Virtual & Physical",
    duration: "4 weeks",
    price: "KES 8,000",
    text: "Tools for communication, trust and shared vision at home.",
  },
  {
    id: "p5", image: img.penTable,
    title: "Workplace Wellness Workshop",
    tag: "Corporate",
    mode: "Physical",
    duration: "1 day",
    price: "KES 60,000",
    text: "A one day workshop on stress, burnout and healthy team culture.",
  },
  {
    id: "p6", image: img.graduate,
    title: "Career Launchpad",
    tag: "Students",
    mode: "Virtual",
    duration: "4 weeks",
    price: "KES 3,500",
    text: "CV, interviews, personal branding and first-job readiness.",
  },
];

export const consultationTopics = [
  { id: "c1", image: img.macbook, title: "Career Direction", duration: "45 min", price: "KES 3,000", icon: "Compass", text: "Clarify your next move and build a plan around it." },
  { id: "c2", image: img.presenter, title: "Leadership and Team Issues", duration: "60 min", price: "KES 5,000", icon: "Users", text: "Work through conflict, performance or culture challenges." },
  { id: "c3", image: img.armsSpread, title: "Personal Growth Planning", duration: "45 min", price: "KES 3,000", icon: "Sprout", text: "Set goals and habits that stick." },
  { id: "c4", image: img.coupleSit, title: "Relationships and Family", duration: "60 min", price: "KES 4,000", icon: "Heart", text: "Guidance on communication and healthy boundaries." },
  { id: "c5", image: img.stickyNotes, title: "Business Mindset", duration: "45 min", price: "KES 4,000", icon: "Briefcase", text: "Rethink focus, decisions and growth as a founder." },
  { id: "c6", image: img.rockSilhouette, title: "Life Transitions", duration: "60 min", price: "KES 4,000", icon: "Route", text: "Navigate change, loss, relocation or a fresh start." },
];

export const counselingTopics = [
  { id: "s1", title: "Stress and Burnout", icon: "BatteryLow", text: "Recover your energy and find sustainable rhythms." },
  { id: "s2", title: "Grief and Loss", icon: "CloudRain", text: "Gentle support through bereavement and change." },
  { id: "s3", title: "Relationship Counseling", icon: "HeartHandshake", text: "For couples, families and close relationships." },
  { id: "s4", title: "Anxiety and Overwhelm", icon: "Wind", text: "Practical tools to feel grounded again." },
  { id: "s5", title: "Self-worth and Confidence", icon: "Sparkles", text: "Rebuild how you see yourself." },
];

export const counselingDetails = {
  duration: "50 min",
  price: "KES 3,500",
  modes: "Virtual or in person",
  note: "All counseling sessions are private and confidential.",
};

export const books = [
  { id: "b1", image: img.books1, title: "Rebuild: Start From the Foundation", price: "KES 1,500", tag: "Bestseller", blurb: "A practical guide to rebuilding your life from the inside out." },
  { id: "b2", image: img.books2, title: "The Quiet Leader", price: "KES 1,800", tag: "New", blurb: "Leading with presence, humility and clarity." },
  { id: "b3", image: img.books3, title: "Whole Again", price: "KES 1,200", tag: "", blurb: "Stories and steps for healing after loss." },
  { id: "b4", image: img.books4, title: "Raising Purpose", price: "KES 1,400", tag: "", blurb: "Mentoring young people toward meaningful lives." },
];

export const posts = [
  { id: "post-1", image: img.womanWriting, title: "Five habits of people who rebuild well", category: "Growth", date: "2026-11-20", readTime: "5 min read", excerpt: "Rebuilding is rarely dramatic. It is usually five small habits repeated daily.", body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat." },
  { id: "post-2", image: img.personChair, title: "Why mentorship beats motivation", category: "Mentorship", date: "2026-11-05", readTime: "4 min read", excerpt: "Motivation fades by Thursday. A mentor is still there on Friday.", body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur." },
  { id: "post-3", image: img.rockMan, title: "Burnout is not a badge of honour", category: "Wellness", date: "2026-10-18", readTime: "6 min read", excerpt: "How leaders can recognise burnout early, in themselves and their teams.", body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum." },
];

export const stats = [
  { id: "years", value: "10+", label: "Years of Experience", icon: "Award" },
  { id: "clients", value: "2,500+", label: "Lives Impacted", icon: "Users" },
  { id: "programs", image: img.penTable, value: "30+", label: "Programs Delivered", icon: "Layers" },
  { id: "books", value: "4", label: "Books Published", icon: "BookOpen" },
];

export const testimonials = [
  { id: "t1", name: "Amani W.", role: "HR Director", quote: "Doris rebuilt our leadership team's trust in each other. The change was visible within weeks." },
  { id: "t2", name: "Brian K.", role: "University Student", quote: "The mentorship gave me direction I did not have. I now know where I am going." },
  { id: "t3", name: "Grace M.", role: "Entrepreneur", quote: "Her counseling sessions helped me through the hardest year of my life. I am whole again." },
];

export const values = [
  { id: "v1", title: "Purpose", icon: "Target", text: "Every session begins with why." },
  { id: "v2", title: "Integrity", icon: "ShieldCheck", text: "Honest, confidential and consistent." },
  { id: "v3", title: "Growth", icon: "TrendingUp", text: "Progress you can measure and feel." },
  { id: "v4", title: "Compassion", icon: "Heart", text: "Strength and kindness together." },
];

// Mock ad banners (dashboard uploads add to this list in memory only).
export const initialBanners = [
  {
    id: "ad-1",
    title: "Early bird: Leadership Rebuild",
    image: "",
    href: "/what-we-do#programs",
    active: true,
  },
];

export const BANNER_RULES = {
  // Recommended upload size, enforced in the dashboard uploader.
  width: 1800,
  height: 300,
  ratio: 6, // 6:1
  maxMB: 2,
  types: ["image/png", "image/jpeg", "image/webp"],
};
