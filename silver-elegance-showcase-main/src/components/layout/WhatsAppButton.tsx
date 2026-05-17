import { MessageCircle } from "lucide-react";

export const WhatsAppButton = () => (
  <a
    href="https://wa.me/15555555555?text=Hi%20Sri%20Swastikaa%20Silvers%2C%20I%27d%20like%20to%20ask%20about..."
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat with us on WhatsApp"
    className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#1ebe57] text-white rounded-full p-4 shadow-luxe transition-transform hover:scale-110"
  >
    <MessageCircle className="h-6 w-6" />
  </a>
);
