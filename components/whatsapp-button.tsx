"use client";

import { MessageCircle } from "lucide-react";

/**
 * WhatsApp floating button component
 * Fixed position in bottom right corner, visible on all pages
 * Opens WhatsApp chat with the specified phone number
 */
export function WhatsAppButton() {
  // WhatsApp URL format: wa.me/[country code][phone number] (without + or spaces)
  const whatsappNumber = "40725092933";
  const whatsappUrl = `https://wa.me/${whatsappNumber}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 md:w-16 md:h-16 bg-[#25D366] hover:bg-[#20BA5A] text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 active:scale-95 group"
      aria-label="Contactați-ne pe WhatsApp"
    >
      {/* WhatsApp Icon */}
      <MessageCircle className="w-6 h-6 md:w-7 md:h-7" />
      
      {/* Pulse animation ring for attention */}
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-75 group-hover:opacity-0 transition-opacity" />
    </a>
  );
}

