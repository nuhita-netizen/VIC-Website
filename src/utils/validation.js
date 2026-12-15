/**
 * Strict form validation rules for VIC Overseas enquiries:
 * - Email: must end with @gmail.com or @yahoo.com (case-insensitive)
 * - Phone: must be a valid 10-digit Indian mobile number (starts with 6, 7, 8, or 9)
 */

export const ALLOWED_EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@(gmail\.com|yahoo\.com)$/i
export const INDIAN_PHONE_REGEX = /^[6-9]\d{9}$/

export function sanitizeIndianPhoneInput(raw = '') {
  return String(raw).replace(/\D/g, '').slice(0, 10)
}

export function validateIndianPhone(raw = '') {
  const digits = String(raw).replace(/\D/g, '')
  // Reject non-10-digit numbers (and allow stripping +91 only if someone pasted 12 digits starting with 91)
  const normalized =
    digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits

  if (!INDIAN_PHONE_REGEX.test(normalized)) {
    return {
      valid: false,
      normalized,
      error: 'Please enter a valid 10-digit Indian mobile number (starting with 6, 7, 8, or 9).'
    }
  }
  return { valid: true, normalized, error: '' }
}

export function validateAllowedEmail(raw = '') {
  const trimmed = String(raw).trim()
  if (!trimmed) {
    return {
      valid: false,
      normalized: '',
      error: 'Please enter your Gmail (@gmail.com) or Yahoo (@yahoo.com) email address.'
    }
  }
  if (!ALLOWED_EMAIL_REGEX.test(trimmed)) {
    return {
      valid: false,
      normalized: trimmed,
      error: 'Only email addresses ending with @gmail.com or @yahoo.com are accepted.'
    }
  }
  return { valid: true, normalized: trimmed.toLowerCase(), error: '' }
}
