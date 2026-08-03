import { WhatsappIcon } from "@/components/icons/BrandIcons";
import { profile } from "@/lib/data";

/**
 * Floating action button, fixed to the bottom-right of every page. Links
 * straight to a WhatsApp chat with a pre-filled greeting — wa.me needs the
 * number in international format with no leading 0 or "+".
 */
export function WhatsAppButton() {
  const digits = profile.whatsapp.replace(/[^\d]/g, "");
  const message = encodeURIComponent(`Hi ${profile.name}, I found your portfolio and would like to connect.`);

  return (
    <a
      href={`https://wa.me/${digits}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="animate-pulse-glow fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full text-background shadow-xl shadow-black/30 transition-transform hover:scale-110"
      style={{ background: "linear-gradient(135deg, #25D366, var(--mint))" }}
    >
      <WhatsappIcon className="h-7 w-7" />
    </a>
  );
}
