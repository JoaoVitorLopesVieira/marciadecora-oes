import { getWhatsAppUrl } from "../data/decorContent";

export function FloatingWhatsApp() {
  const url = getWhatsAppUrl(
    "Olá! Gostaria de falar com a Márcia Decorações sobre decoração de festas e kits."
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar pelo WhatsApp com a Márcia Decorações"
      className="fixed right-5 bottom-5 z-40 flex h-[52px] w-[52px] items-center justify-center rounded-full border border-[#C5A46D]/50 bg-[#49382F] text-[#FFFFFF] shadow-[0_8px_24px_rgba(45,34,28,0.28)] transition-all duration-200 hover:scale-105 hover:bg-[#3A2C24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D]"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6 text-[#C5A46D]"
        aria-hidden="true"
      >
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    </a>
  );
}
