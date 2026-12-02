// Appointment enquiry validation, shared by the browser form and the server API
// so both apply exactly the same rules. The server always re-validates.

export const APPOINTMENT_FIELDS = ["full_name", "phone", "email", "message"] as const;
export type AppointmentField = (typeof APPOINTMENT_FIELDS)[number];
export type AppointmentInput = Record<AppointmentField, string>;
export type AppointmentErrors = Partial<Record<AppointmentField, string>>;

export const LIMITS = {
  nameMin: 2,
  nameMax: 100,
  emailMax: 254,
  messageMax: 1000,
} as const;

// Letters (any script, incl. Telugu/Hindi), combining marks, spaces and . ' -
const NAME_RE = /^[\p{L}\p{M}][\p{L}\p{M} .'-]*$/u;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Control characters (rejected on purpose). Newline and tab are allowed in the message only.
// eslint-disable-next-line no-control-regex
const CONTROL_ANY = /[\u0000-\u001F\u007F]/;
// eslint-disable-next-line no-control-regex
const CONTROL_EXCEPT_NL_TAB = /[\u0000-\u0008\u000B-\u001F\u007F]/;

/**
 * Normalises a phone number to E.164.
 * - Indian mobile numbers: 10 digits starting 6–9, optionally prefixed with
 *   0, 91 or +91 (spaces, dashes, dots and brackets are ignored) → +91XXXXXXXXXX
 * - Other countries: must be entered with a leading + (8–15 digits).
 * Returns null when the number is not valid.
 */
export function normalizePhone(raw: string): string | null {
  const s = raw.trim().replace(/[\s().-]/g, "");
  if (s.startsWith("+")) {
    if (!/^\+\d+$/.test(s)) return null;
    if (s.startsWith("+91")) {
      const n = s.slice(3);
      return /^[6-9]\d{9}$/.test(n) ? `+91${n}` : null;
    }
    return /^\+[1-9]\d{7,14}$/.test(s) ? s : null;
  }
  if (!/^\d+$/.test(s)) return null;
  let n = s;
  if (n.length === 12 && n.startsWith("91")) n = n.slice(2);
  else if (n.length === 11 && n.startsWith("0")) n = n.slice(1);
  return /^[6-9]\d{9}$/.test(n) ? `+91${n}` : null;
}

export type ValidationResult =
  { valid: true; payload: AppointmentInput } | { valid: false; errors: AppointmentErrors };

export function validateAppointment(
  input: Partial<Record<AppointmentField, unknown>>,
): ValidationResult {
  const errors: AppointmentErrors = {};
  const str = (v: unknown) => (typeof v === "string" ? v : "");

  const name = str(input.full_name).trim().replace(/\s+/g, " ");
  if (!name) errors.full_name = "Please enter your name.";
  else if (name.length < LIMITS.nameMin || name.length > LIMITS.nameMax)
    errors.full_name = `Name must be ${LIMITS.nameMin}–${LIMITS.nameMax} characters.`;
  else if (CONTROL_ANY.test(name) || !NAME_RE.test(name))
    errors.full_name = "Name can contain letters, spaces, dots, apostrophes and hyphens only.";

  const phoneRaw = str(input.phone);
  const phone = phoneRaw.trim() ? normalizePhone(phoneRaw) : null;
  if (!phoneRaw.trim()) errors.phone = "Please enter your phone number.";
  else if (!phone)
    errors.phone =
      "Please enter a valid 10-digit mobile number (or an international number starting with +).";

  const email = str(input.email).trim().toLowerCase();
  if (email && (email.length > LIMITS.emailMax || CONTROL_ANY.test(email) || !EMAIL_RE.test(email)))
    errors.email = "Please enter a valid email address, or leave it empty.";

  const message = str(input.message).replace(/\r\n?/g, "\n").trim();
  if (message.length > LIMITS.messageMax)
    errors.message = `Message must be ${LIMITS.messageMax} characters or fewer.`;
  else if (CONTROL_EXCEPT_NL_TAB.test(message))
    errors.message = "Message contains unsupported characters.";

  if (Object.keys(errors).length) return { valid: false, errors };
  return { valid: true, payload: { full_name: name, phone: phone as string, email, message } };
}
