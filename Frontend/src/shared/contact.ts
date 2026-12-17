import type { SettingDto } from "../services/settingService";

/**
 * Single source for the store's contact numbers.
 * PHONE / WHATSAPP are the confirmed numbers and override the API settings, so
 * every place (top bar, footer, WhatsApp order buttons) switches together.
 */
const PHONE: string | null = "01001140427";      // local display form
const WHATSAPP: string | null = "201001140427";  // international digits for wa.me
const LEGACY_FOOTER_PHONE = "01001140427";

const digits = (s: string) => s.replace(/\D/g, "");

/** The WhatsApp order button is shown only once a real number is set above (the API's number is a demo placeholder). */
export const WHATSAPP_CONFIRMED = WHATSAPP !== null;

export function getContact(settings?: SettingDto | null) {
  const phone = PHONE ?? settings?.contactPhone ?? LEGACY_FOOTER_PHONE;
  const footerPhone = PHONE ?? LEGACY_FOOTER_PHONE;
  const fromUrl = settings?.whatsappUrl ? digits(settings.whatsappUrl.split("?")[0]) : "";
  const whatsapp = WHATSAPP ?? (fromUrl || "201234567890");
  return { phone, footerPhone, whatsapp };
}

export const whatsappLink = (number: string, text: string) => `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
