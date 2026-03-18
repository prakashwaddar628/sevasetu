/**
 * Masks a phone number for privacy.
 * Example: 9876543210 -> 98765XXXXX
 */
export const maskPhoneNumber = (phone) => {
  if (!phone) return "";
  const cleaned = phone.toString().trim();
  if (cleaned.length < 5) return cleaned;
  return cleaned.substring(0, 5) + "XXXXX";
};

/**
 * Sanitizes input to prevent basic XSS or malformed data.
 */
export const sanitizeInput = (text) => {
  if (typeof text !== 'string') return text;
  return text.replace(/<[^>]*>?/gm, '');
};
