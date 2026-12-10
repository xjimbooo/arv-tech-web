export const CONTACT_EMAIL = "hqsupport@arvfreight.com";
export const WHATSAPP_URL = "https://wa.me/60172661633";
export function createInquiryEmail(company: string, body: string) {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("ARV Tech partnership inquiry — " + company)}&body=${encodeURIComponent(body)}`;
}
