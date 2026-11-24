export type BookingDetails = {
  name: string;
  phone: string;
  email: string;
  notes: string;
  consent: boolean;
};

export type DetailsField = keyof BookingDetails;
export type DetailsErrors = Partial<Record<DetailsField, string>>;

/** Each rule returns an error message, or "" when valid. Messages say how to fix the problem. */
const rules: Partial<Record<DetailsField, (d: BookingDetails) => string>> = {
  name: (d) => (d.name.trim().length >= 2 ? "" : "Please enter your full name."),
  phone: (d) =>
    /^(\+?91)?[6-9]\d{9}$/.test(d.phone.replace(/[\s-]/g, "")) ? "" : "Enter a 10-digit Indian mobile number, e.g. 98765 43210.",
  email: (d) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email.trim()) ? "" : "Enter a valid email address, e.g. name@example.com."),
  consent: (d) => (d.consent ? "" : "Please confirm you understand this is a demo."),
};

export const requiredFields = Object.keys(rules) as DetailsField[];

export function validateField(field: DetailsField, details: BookingDetails) {
  return rules[field]?.(details) ?? "";
}

export function validateDetails(details: BookingDetails): DetailsErrors {
  const errors: DetailsErrors = {};
  for (const f of requiredFields) {
    const msg = validateField(f, details);
    if (msg) errors[f] = msg;
  }
  return errors;
}
