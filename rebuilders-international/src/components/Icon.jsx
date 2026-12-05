import {
  Award, BatteryLow, BookOpen, Briefcase, Building2, CloudRain, Compass,
  GraduationCap, Heart, HeartHandshake, Layers, MessagesSquare, Route,
  ShieldCheck, Sparkles, Sprout, Target, TrendingUp, Users, Wind,
  Facebook, Instagram, Youtube, Linkedin, Twitter, HelpCircle,
} from "lucide-react";

// Every icon referenced by name in lib/mockData.js must be registered here.
const map = {
  Award, BatteryLow, BookOpen, Briefcase, Building2, CloudRain, Compass,
  GraduationCap, Heart, HeartHandshake, Layers, MessagesSquare, Route,
  ShieldCheck, Sparkles, Sprout, Target, TrendingUp, Users, Wind,
  facebook: Facebook, instagram: Instagram, youtube: Youtube,
  linkedin: Linkedin, twitter: Twitter,
};

export default function Icon({ name, ...props }) {
  const Cmp = map[name] || HelpCircle;
  return <Cmp aria-hidden="true" {...props} />;
}
