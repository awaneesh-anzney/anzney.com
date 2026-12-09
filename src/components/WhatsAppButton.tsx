import { MessageCircle } from "lucide-react";
import { SITE_INFO } from "@/data/site-data";

interface WhatsAppButtonProps {
  href?: string;
  label?: string;
}

export function WhatsAppButton({
  href = SITE_INFO.whatsappUrl,
  label = "Chat with Anzney Technovation on WhatsApp",
}: WhatsAppButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-border bg-background px-4 py-3 font-heading text-sm font-semibold text-heading shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/50 hover:shadow-xl focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand/40"
    >
      <span className="flex size-8 items-center justify-center rounded-full bg-brand text-white">
        <MessageCircle className="size-4" aria-hidden="true" />
      </span>
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
