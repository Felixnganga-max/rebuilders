import { useCallback } from "react";
import useContent from "./useContent";

/** Site-wide settings (contact details, Calendly links, socials, payment info) managed from the dashboard. */
export default function useSettings() {
  const { settings } = useContent();
  const whatsappLink = useCallback(
    (message = "Hello Rebuilders International, I would like to know more.") =>
      `https://wa.me/${String(settings.site.whatsapp || "").replace(/\D/g, "")}?text=${encodeURIComponent(message)}`,
    [settings.site.whatsapp]
  );
  const hasWhatsapp = String(settings.site.whatsapp || "").replace(/\D/g, "").length > 5;
  return { ...settings, whatsappLink, hasWhatsapp };
}
