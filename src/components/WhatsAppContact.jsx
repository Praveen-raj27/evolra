export const whatsappUrl = "https://wa.me/916379727040";

export function WhatsAppIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.5 11.6a8.8 8.8 0 0 1-13 7.7L3 20.7l1.4-4.4a8.8 8.8 0 1 1 16.1-4.7Z" />
      <path d="M9 7.7c-.5 0-1.3 1-1.2 1.8.2 2.4 3.6 5.8 6 6 .8.1 1.8-.7 1.8-1.2l-2-1.1-1 1c-1.4-.6-2.5-1.7-3.1-3.1l.9-1.1L9.4 8c-.1-.2-.2-.3-.4-.3Z" />
    </svg>
  );
}

export default function WhatsAppContact() {
  return (
    <a className="whatsapp-contact" href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp (opens in a new tab)">
      <WhatsAppIcon size={25} />
    </a>
  );
}
