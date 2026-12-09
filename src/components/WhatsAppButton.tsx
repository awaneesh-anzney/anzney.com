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
      className="fixed right-4 bottom-4 z-50 inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-xl focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand/40 focus-visible:ring-offset-2 sm:right-6 sm:bottom-6 sm:h-14 sm:w-14"
    >
      <MessageCircle className="size-6 sm:size-7" aria-hidden="true" />
    </a>
  );
}
