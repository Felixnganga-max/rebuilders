import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import useSettings from "../hooks/useSettings";

export default function WhatsAppFloat() {
  const { whatsappLink, hasWhatsapp } = useSettings();
  if (!hasWhatsapp) return null;
  return (
    <motion.a
      href={whatsappLink()}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: "spring", delay: 1.2, stiffness: 300, damping: 12 }}
      whileHover={{ scale: 1.12 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-24 right-4 z-50 grid h-14 w-14 place-items-center bg-[#25D366] text-white shadow-lg sm:bottom-6 sm:right-6"
    >
      <MessageCircle size={26} />
    </motion.a>
  );
}
