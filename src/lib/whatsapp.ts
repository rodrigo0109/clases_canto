// Shared helper for building WhatsApp deep links.
// Centralizes the "wa.me" URL format so the number only has to
// come from one place (ideally Sanity's `contactInfo.whatsappNumber`).

const DEFAULT_WHATSAPP_NUMBER = "5491154568278";

export function buildWaLink(message: string, number?: string | null): string {
  const digits = (number || DEFAULT_WHATSAPP_NUMBER).replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
