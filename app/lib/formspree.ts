export const FORMSPREE_ORIGIN = "https://formspree.io";

export function getInquiryFormEndpoint() {
  const formId = process.env.FORMSPREE_FORM_ID?.trim();
  return formId && /^[a-z0-9]{6,32}$/i.test(formId) ? `${FORMSPREE_ORIGIN}/f/${formId}` : null;
}
