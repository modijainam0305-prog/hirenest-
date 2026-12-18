/** EmailJS public IDs — safe to ship in the client (not the private key). */
// Next.js only inlines env vars prefixed with NEXT_PUBLIC_ into browser code,
// and only when accessed with the full literal name (no destructuring).
export const EMAILJS_SERVICE_ID =
  process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_70biar9";
export const EMAILJS_TEMPLATE_ID =
  process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "template_91x2kbo";
export const EMAILJS_PUBLIC_KEY =
  process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "wDqZ6Ad-BA30b2e80";
